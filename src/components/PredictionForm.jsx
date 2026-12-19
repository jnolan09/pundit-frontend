import { useState } from 'react'

const isScore = (value) => /^\d{1,2}$/.test(value) && Number(value) <= 20

export default function PredictionForm({ match, myPick, username, onCreate, onUpdate }) {
  // Starts from the saved prediction, MatchCard gives this form a new key whenever that prediction changes
  const [home, setHome] = useState(myPick ? String(myPick.home_score) : '')
  const [away, setAway] = useState(myPick ? String(myPick.away_score) : '')
  const [checked, setChecked] = useState(false)
  const [saving, setSaving] = useState(false)
  const locked = match.locked
  const problem = !isScore(home) || !isScore(away) ? 'Enter a whole number from 0 to 20 for each team.': null
  const submit = async (e) => {
    e.preventDefault()
    setChecked(true)
    if (problem || !username || locked) return
    setSaving(true)
    if (myPick) await onUpdate(myPick.id, Number(home), Number(away))
    else await onCreate(match.id, Number(home), Number(away))
    setSaving(false)
  }
  const label = locked ? 'Locked' : myPick ? 'Update' : 'Predict'

  return (
    <form className="prediction-form" noValidate onSubmit={submit}>
      <fieldset disabled={locked || saving} className="d-flex align-items-center gap-2">
        <legend className="visually-hidden">Your prediction for {match.home_team.name} v {match.away_team.name}</legend>
        <label className="visually-hidden" htmlFor={`home-${match.id}`}>{match.home_team.name} goals</label>
        <input id={`home-${match.id}`} type="number" inputMode="numeric" min="0" max="20"
               className={`form-control score-input ${checked && !isScore(home) ? 'is-invalid' : ''}`}
               value={home} onChange={(e) => setHome(e.target.value)} />
        <span aria-hidden="true">–</span>
        <label className="visually-hidden" htmlFor={`away-${match.id}`}>{match.away_team.name} goals</label>
        <input id={`away-${match.id}`} type="number" inputMode="numeric" min="0" max="20"
               className={`form-control score-input ${checked && !isScore(away) ? 'is-invalid' : ''}`}
               value={away} onChange={(e) => setAway(e.target.value)} />
        <button type="submit" className="btn btn-turf flex-grow-1" disabled={!username && !locked}>
          {saving ? 'Saving…' : label}
        </button>
      </fieldset>
      {checked && problem && <div className="invalid-feedback d-block">{problem}</div>}
      {!username && !locked && <div className="form-text">Enter your name at the top to predict.</div>}
      {myPick && !locked && <div className="form-text">Your pick is saved. You can change it until kick-off.</div>}
      {locked && <div className="form-text">{myPick ? `Your pick: ${myPick.home_score}–${myPick.away_score}`: 'Predictions closed at kick-off.'}</div>}
    </form>
  )
}
