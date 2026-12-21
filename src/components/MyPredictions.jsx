import {useState} from 'react'
import {kickoffText} from '../format'

// Table of user predictions with edit and delete (tutorial startEdit/cancelEdit pattern)
export default function MyPredictions({username, predictions, matchesById, onUpdate, onDelete, onTab}) {
  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState({home: '', away: ''})
  const startEdit = (p) => {
    setEditingId(p.id)
    setDraft({home: String(p.home_score), away: String(p.away_score)})
  }
  const cancelEdit = () => setEditingId(null)
  const saveEdit = async (p) => {
    const ok = await onUpdate(p.id, Number(draft.home), Number(draft.away))
    if (ok) setEditingId(null)
  }
  const confirmDelete = (p, match) => {
    const name = match ? `${match.home_team.name} v ${match.away_team.name}`: `match ${p.match_id}`
    if (window.confirm(`Delete your prediction for ${name}?`)) onDelete(p.id)
  }
  const total = predictions.reduce((sum, p) => sum + (p.points ?? 0), 0)
  if (!username) {
    return <p className="lead">Enter your name at the top to see your predictions.</p>
  }
  return (
    <section aria-labelledby="mine-title">
      <h1 id="mine-title" className="display-title mb-1">My predictions</h1>
      <p className="text-secondary mb-4">
        {predictions.length
          ? `${predictions.length} ${predictions.length === 1 ? 'prediction': 'predictions'}, ${total} ${total === 1 ? 'point': 'points'} so far.`:
            ''}
      </p>
      {predictions.length === 0 ? (
        <div className="empty-state">
          <p className="mb-2">No predictions yet for {username}.</p>
          <button className="btn btn-turf" onClick={() => onTab('fixtures')}>Pick some scores</button>
        </div>
      ): (
        <div className="table-responsive">
          <table className="table table-hover align-middle predictions-table">
            <thead>
              <tr>
                <th scope="col">Match</th>
                <th scope="col">Kick-off</th>
                <th scope="col" className="text-center">Your pick</th>
                <th scope="col" className="text-center">Result</th>
                <th scope="col" className="text-center">Points</th>
                <th scope="col" className="text-end">Actions</th>
              </tr>
            </thead>
            <tbody>
              {predictions.map((p) => {
                const match = matchesById[p.match_id]
                const locked = match ? match.locked: true
                const editing = editingId === p.id
                return (
                  <tr key={p.id}>
                    <td>
                      {match ? (
                        <span className="d-inline-flex align-items-center gap-2">
                          <span className="dot" style={{background: match.home_team.colour}} />
                          {match.home_team.name} v {match.away_team.name}
                          <span className="dot" style={{background: match.away_team.colour}} />
                        </span>
                      ): `Match ${p.match_id}`}
                    </td>
                    <td className="text-nowrap small">{match ? kickoffText(match.kickoff): ''}</td>
                    <td className="text-center text-nowrap">
                      {editing ? (
                        <span className="d-inline-flex align-items-center gap-1">
                          <input type="number" min="0" max="20" className="form-control form-control-sm score-input"
                                 aria-label="Home goals" value={draft.home}
                                 onChange={(e) => setDraft({...draft, home: e.target.value})} />
                          –
                          <input type="number" min="0" max="20" className="form-control form-control-sm score-input"
                                 aria-label="Away goals" value={draft.away}
                                 onChange={(e) => setDraft({...draft, away: e.target.value})} />
                        </span>
                      ): <span className="score-cell">{p.home_score}–{p.away_score}</span>}
                    </td>
                    <td className="text-center score-cell">
                      {match && match.finished ? `${match.home_score}–${match.away_score}`: <span className="text-secondary">–</span>}
                    </td>
                    <td className="text-center">
                      {p.points != null
                        ? <span className={`badge ${p.points ? 'text-bg-success': 'text-bg-light border'}`}>
                            {p.points}</span>:
                          <span className="text-secondary">–</span>}
                    </td>
                    <td className="text-end text-nowrap">
                      {editing ? (
                        <>
                          <button className="btn btn-sm btn-turf me-1" onClick={() => saveEdit(p)}>Save</button>
                          <button className="btn btn-sm btn-outline-secondary" onClick={cancelEdit}>Cancel</button>
                        </>
                      ): (
                        <>
                          <button className="btn btn-sm btn-outline-dark me-1" disabled={locked}
                                  onClick={() => startEdit(p)}>Edit</button>
                          <button className="btn btn-sm btn-outline-danger" disabled={locked}
                                  onClick={() => confirmDelete(p, match)}>Delete</button>
                        </>
                      )}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}