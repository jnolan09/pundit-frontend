import {useEffect, useState} from 'react'
import {getModelPick, getVotes} from '../api'
import PredictionForm from './PredictionForm.jsx'
import {kickoffText} from '../format'

// Probability bar: home win, draw and away win
function SplitBar({home, draw, away, label, className = ''}) {
  return (
    <>
      <div className={`progress-stacked split-bar ${className}`} role="img"
           aria-label={`${label}: home win ${home}%, draw ${draw}%, away win ${away}%`}>
        <div className="progress" style={{width: `${home}%`}}><div className="progress-bar seg-home" /></div>
        <div className="progress" style={{width: `${draw}%`}}><div className="progress-bar seg-draw" /></div>
        <div className="progress" style={{width: `${away}%`}}><div className="progress-bar seg-away" /></div>
      </div>
      <div className="split-labels small">
        <span>Home {Math.round(home)}%</span><span>Draw {Math.round(draw)}%</span><span>Away {Math.round(away)}%</span>
      </div>
    </>
  )
}

function Status({match, myPick}) {
  if (match.finished) {
    return (
      <>
        <span className="badge text-bg-dark">Full time</span>
        {myPick && myPick.points != null && (
          <span className={`badge ms-1 ${myPick.points ? 'text-bg-success': 'text-bg-light border'}`}>
            +{myPick.points}{myPick.points === 1 ? 'point': 'points'}
          </span>
        )}
      </>
    )
  }
  return match.locked
    ? <span className="badge text-bg-secondary">Locked</span>:
      <span className="badge badge-open">Open</span>
}

// Reusable card for each fixture
export default function MatchCard({match, myPick, username, votesVersion, onCreate, onUpdate, onTeam}) {
  const [model, setModel] = useState(null)
  const [votes, setVotes] = useState(null)
  const {home_team: home, away_team: away} = match
  useEffect(() => {getModelPick(match.id).then(setModel).catch(() => setModel(null))}, [match.id])
  useEffect(() => {getVotes(match.id).then(setVotes).catch(() => setVotes(null))}, [match.id, votesVersion])
  // Club colours for the kit band and vote bar
  const colours = {'--home': home.colour, '--away': away.colour}

  return (
    <article className="card match-card h-100" style={colours}>
      <div className="kit-band">
        <button className="club club-home" onClick={() => onTeam(home.id)} title={`About ${home.name}`}>
          {home.short_name}
        </button>
        <div className={`scoreline ${match.finished ? 'is-final': ''}`}>
          {match.finished ? `${match.home_score}–${match.away_score}`: 'v'}
        </div>
        <button className="club club-away" onClick={() => onTeam(away.id)} title={`About ${away.name}`}>
          {away.short_name}
        </button>
      </div>
      <div className="card-body d-flex flex-column">
        <h2 className="h5 match-title mb-1">
          <button className="link-team" onClick={() => onTeam(home.id)}>{home.name}</button>
          <span className="text-secondary"> v </span>
          <button className="link-team" onClick={() => onTeam(away.id)}>{away.name}</button>
        </h2>
        <p className="small text-secondary mb-3">
          <time dateTime={match.kickoff}>{kickoffText(match.kickoff)}</time>{' '}
          <Status match={match} myPick={myPick} />
        </p>
        {model && (
          <div className="model-pick mb-3">
            <p className="mb-1">
              The Model says <strong className="model-score">{model.home_score}–{model.away_score}</strong>
            </p>
            <SplitBar home={model.home_win} draw={model.draw} away={model.away_win} label="The Model" className="is-model" />
          </div>
        )}
        <div className="mb-3">
          <p className="small mb-1 text-secondary">
            {votes && votes.total > 0
              ? `Fans: ${votes.total} ${votes.total === 1 ? 'prediction': 'predictions'}`:
                'No fan predictions yet'}
          </p>
          {votes && votes.total > 0 && (
            <SplitBar home={votes.home_win} draw={votes.draw} away={votes.away_win} label="Fans" />
          )}
        </div>
        <div className="mt-auto">
          <PredictionForm key={myPick ? `${myPick.id}-${myPick.home_score}-${myPick.away_score}`: 'new'}
                          match={match} myPick={myPick} username={username} onCreate={onCreate} 
                          onUpdate={onUpdate} />
        </div>
      </div>
    </article>
  )
}