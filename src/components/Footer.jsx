// Partial: shown at the bottom of every view
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'
export default function Footer() {
  return (
    <footer className="site-footer py-4 mt-5">
      <div className="container d-flex flex-wrap justify-content-between gap-2 small">
        <span>PundIt: predict the scores, beat the maths.</span>
        <span>
          Scoring: 3 points for the exact score, 1 for the right result.{' '}
          <a href={`${API_URL}/docs`} target="_blank" rel="noreferrer">API docs</a>
        </span>
      </div>
    </footer>
  )
}