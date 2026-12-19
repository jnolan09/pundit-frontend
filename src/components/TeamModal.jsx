import { useEffect, useState } from 'react'
import { getTeam } from '../api'

// Bootstrap modal, opened and closed by React state
export default function TeamModal({ teamId, onClose }) {
  const [team, setTeam] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    getTeam(teamId).then(setTeam).catch(() => setError("Couldn't load this club."))
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [teamId, onClose])

  return (
    <>
      <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="team-title"
           onClick={(e) => e.target === e.currentTarget && onClose()}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content team-modal">
            <div className="team-modal-band"
                 style={team ? { borderBottom: `6px solid ${team.colour}`} : undefined}>
              <h2 id="team-title" className="h3 mb-0">{team ? team.name : 'Loading…'}</h2>
              <button type="button" className="btn-close btn-close-white" aria-label="Close" onClick={onClose} />
            </div>
            <div className="modal-body">
              {error && <div className="alert alert-danger mb-0">{error}</div>}
              {team && (
                <dl className="row mb-0">
                  <dt className="col-5">Stadium</dt><dd className="col-7">{team.stadium}</dd>
                  <dt className="col-5">City</dt><dd className="col-7">{team.city}</dd>
                  <dt className="col-5">Capacity</dt><dd className="col-7">{team.capacity.toLocaleString()}</dd>
                  <dt className="col-5">Pitch</dt><dd className="col-7">{team.surface}</dd>
                  <dt className="col-5">Colour</dt>
                  <dd className="col-7 mb-0"><span className="swatch" style={{background: team.colour}} /></dd>
                </dl>
              )}
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-dark" onClick={onClose}>Close</button>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" />
    </>
  )
}
