import {useCallback, useEffect, useMemo, useState} from 'react'
import * as api from './api'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import MatchCard from './components/MatchCard.jsx'
import MyPredictions from './components/MyPredictions.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import TeamModal from './components/TeamModal.jsx'

export default function App() {
  const [tab, setTab] = useState('fixtures')
  const [username, setUsername] = useState(() => localStorage.getItem('pundit-username') || '')
  const [allMatches, setAllMatches] = useState([])
  const [gameweek, setGameweek] = useState(null)
  const [matches, setMatches] = useState([])
  const [predictions, setPredictions] = useState([])
  const [leaderboard, setLeaderboard] = useState([])
  const [alert, setAlert] = useState(null)
  const [teamId, setTeamId] = useState(null)
  const [votesVersion, setVotesVersion] = useState(0)
  const showError = (error) => setAlert({type: 'danger', text: api.errorMessage(error)})
  const showSuccess = (text) => setAlert({type: 'success', text})

  // Fetch data from the API
  const fetchAllMatches = useCallback(async () => {
    const data = await api.getMatches()
    setAllMatches(data)
    return data
  }, [])

  const fetchMatches = useCallback(async (week) => {
    if (week != null) setMatches(await api.getMatches({gameweek: week}))
  }, [])

  const fetchPredictions = useCallback(async () => {
    setPredictions(username ? await api.getPredictions(username): [])
  }, [username])

  const fetchLeaderboard = useCallback(async () => setLeaderboard(await api.getLeaderboard()), [])

  // Load the next open gameweek on startup
  useEffect(() => {
    fetchAllMatches()
      .then((data) => {
        const next = data.find((m) => !m.locked) || data[data.length - 1]
        if (next) setGameweek(next.gameweek)
      })
      .catch(showError)
  }, [fetchAllMatches])
  useEffect(() => {fetchMatches(gameweek).catch(showError)}, [gameweek, fetchMatches])
  useEffect(() => {fetchPredictions().catch(showError)}, [fetchPredictions])
  useEffect(() => {
    if (tab === 'leaderboard') fetchLeaderboard().catch(showError)
    if (tab === 'predictions') Promise.all([fetchAllMatches(), fetchPredictions()]).catch(showError)
  }, [tab, fetchLeaderboard, fetchAllMatches, fetchPredictions])

  const changeUsername = (name) => {
    setUsername(name)
    localStorage.setItem('pundit-username', name)
  }

  // Create, update and delete predictions
  const createItem = async (matchId, homeScore, awayScore) => {
    try {
      await api.createPrediction({username, match_id: matchId, home_score: homeScore, away_score: awayScore})
      showSuccess(`Prediction saved: ${homeScore}-${awayScore}.`)
      await fetchPredictions()
      setVotesVersion((v) => v + 1)
    } catch (error) {
      showError(error)
    }
  }

  const updateItem = async (predictionId, homeScore, awayScore) => {
    try {
      await api.updatePrediction(predictionId, {home_score: homeScore, away_score: awayScore})
      showSuccess(`Prediction updated to ${homeScore}-${awayScore}.`)
      await fetchPredictions()
      setVotesVersion((v) => v + 1)
      return true
    } catch (error) {
      showError(error)
      return false
    }
  }

  const deleteItem = async (predictionId) => {
    try {
      await api.deletePrediction(predictionId)
      showSuccess('Prediction deleted.')
      await fetchPredictions()
      setVotesVersion((v) => v + 1)
    } catch (error) {
      showError(error)
    }
  }

  const gameweeks = useMemo(() => [...new Set(allMatches.map((m) => m.gameweek))].sort((a, b) => a - b), [allMatches])
  const matchesById = useMemo(() => Object.fromEntries(allMatches.map((m) => [m.id, m])), [allMatches])
  const myPickFor = useMemo(() => Object.fromEntries(predictions.map((p) => [p.match_id, p])), [predictions])
  return (
    <div className="app d-flex flex-column min-vh-100">
      <Navbar tab={tab} onTab={setTab} username={username} onUsername={changeUsername} />
      <main className="container flex-grow-1 py-4">
        {alert && (
          <div className={`alert alert-${alert.type} alert-dismissible`} role="alert">
            {alert.text}
            <button type="button" className="btn-close" aria-label="Close" onClick={() => setAlert(null)} />
          </div>
        )}
        {tab === 'fixtures' && (
          <section aria-labelledby="fixtures-title">
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-3 mb-4">
              <div>
                <h1 id="fixtures-title" className="display-title mb-1">Gameweek {gameweek ?? ''}</h1>
                <p className="text-secondary mb-0">Predict the score before kick-off. The Model has already made its picks.</p>
              </div>
              <select className="form-select gw-select" value={gameweek ?? ''} aria-label="Gameweek"
                      onChange={(e) => setGameweek(Number(e.target.value))}>
                {gameweeks.map((gw) => <option key={gw} value={gw}>GW {gw}</option>)}
              </select>
            </div>
            <div className="row g-4">
              {matches.map((match) => (
                <div className="col-12 col-md-6 col-xl-4" key={match.id}>
                  <MatchCard match={match} myPick={myPickFor[match.id]} username={username}
                             votesVersion={votesVersion} onCreate={createItem} onUpdate={updateItem}
                             onTeam={setTeamId} />
                </div>
              ))}
            </div>
          </section>
        )}
        {tab === 'predictions' && (
          <MyPredictions username={username} predictions={predictions} matchesById={matchesById}
                         onUpdate={updateItem} onDelete={deleteItem} onTab={setTab} />
        )}
        {tab === 'leaderboard' && <Leaderboard rows={leaderboard} username={username} />}
      </main>
      <Footer />
      {teamId && <TeamModal teamId={teamId} onClose={() => setTeamId(null)} />}
    </div>
  )
}