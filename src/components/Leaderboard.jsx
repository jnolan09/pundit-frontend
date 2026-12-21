const MODEL = 'The Model'

function Verdict({rows, username}) {
  const me = rows.find((r) => !r.is_model && r.name.toLowerCase() === username.trim().toLowerCase())
  const model = rows.find((r) => r.is_model)
  if (!model) return null
  if (!me || me.played === 0) {
    return <p className="verdict">The Model has {model.points} {model.points === 1 ? 'point': 'points'}. Predict some matches to take it on.</p>
  }
  const gap = me.points - model.points
  if (gap > 0) return <p className="verdict is-ahead">You're {gap} {gap === 1 ? 'point': 'points'} ahead of the Model.</p>
  if (gap < 0) return <p className="verdict is-behind">The Model is {-gap} {gap === -1 ? 'point': 'points'} ahead of you.</p>
  return <p className="verdict">You and the Model are level.</p>
}

// Summary card showing a players position in the table
function StandingCard({label, row, total, isModel}) {
  return (
    <div className="col-12 col-sm-6 col-lg-4">
      <div className={`standing-card ${isModel ? 'is-model': ''}`}>
        <div className="small text-secondary">{label}</div>
        <div className="standing-rank">{row ? `${row.rank} of ${total}`: 'Not ranked yet'}</div>
        <div className="small">{row ? `${row.points} points from ${row.played} played`:
        'Predict a match to join the table'}</div>
      </div>
    </div>
  )
}

export default function Leaderboard({rows, username}) {
  const me = rows.find((r) => !r.is_model && username && r.name.toLowerCase() === username.trim().toLowerCase())
  const model = rows.find((r) => r.is_model)
  return (
    <section aria-labelledby="board-title">
      <h1 id="board-title" className="display-title mb-1">Leaderboard</h1>
      <p className="text-secondary mb-3">
        Everyone against {MODEL}, which only scores on matches that people predicted.
      </p>
      <Verdict rows={rows} username={username} />
      {/* User and Model standings */}
      <div className="row g-3 mb-3">
        <StandingCard label="You" row={me} total={rows.length} />
        <StandingCard label="The Model" row={model} total={rows.length} isModel />
      </div>
      {model && <p className="small mb-3"><a href="#model-row">Jump to the Model row</a></p>}
      <div className="table-responsive">
        <table className="table align-middle leaderboard-table">
          <thead>
            <tr>
              <th scope="col" className="text-center">#</th>
              <th scope="col">Player</th>
              <th scope="col" className="text-center">Played</th>
              <th scope="col" className="text-center">Exact</th>
              <th scope="col" className="text-center">Right result</th>
              <th scope="col" className="text-center">Points</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isMe = !row.is_model && username && row.name.toLowerCase() === username.trim().toLowerCase()
              return (
                <tr key={row.name} id={row.is_model ? 'model-row': undefined}
                    className={row.is_model ? 'row-model': isMe ? 'row-me': ''}>
                  <td className="text-center rank">{row.rank}</td>
                  <td>
                    {row.name}
                    {row.is_model && <span className="badge badge-model ms-2">Poisson</span>}
                    {isMe && <span className="badge text-bg-dark ms-2">You</span>}
                  </td>
                  <td className="text-center">{row.played}</td>
                  <td className="text-center">{row.exact}</td>
                  <td className="text-center">{row.right_result}</td>
                  <td className="text-center points">{row.points}</td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}