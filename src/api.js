// API calls to the PundIt backend using axios (W09 FastAPI and React tutorial)
import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000',
  timeout: 10000,
})

// Matches and teams
export const getMatches = (params = {}) => api.get('/matches', { params }).then((r) => r.data)
export const getModelPick = (matchId) => api.get(`/matches/${matchId}/model`).then((r) => r.data)
export const getVotes = (matchId) => api.get(`/matches/${matchId}/votes`).then((r) => r.data)
export const getTeam = (teamId) => api.get(`/teams/${teamId}`).then((r) => r.data)

// Prediction CRUD
export const getPredictions = (username) => api.get('/predictions', { params: { username } }).then((r) => r.data)
export const createPrediction = (prediction) => api.post('/predictions', prediction).then((r) => r.data)
export const updatePrediction = (id, scores) => api.put(`/predictions/${id}`, scores).then((r) => r.data)
export const deletePrediction = (id) => api.delete(`/predictions/${id}`)

// Leaderboard
export const getLeaderboard = () => api.get('/leaderboard').then((r) => r.data)

// Format API errors for Bootstrap alerts
export function errorMessage(error) {
  if (!error.response) {
    return "Can't reach the PundIt server. Check that the backend is running and VITE_API_URL is right."
  }
  const { status, data } = error.response
  if (status === 422 && Array.isArray(data.detail)) {
    // Get the field name and message from FastAPI validation errors
    return data.detail
      .map((d) => {
        const field = String(d.loc[d.loc.length - 1]).replace('_', ' ')
        return `${field}: ${d.msg.replace('Input should be', 'must be')}`
      })
      .join('. ')
  }
  return typeof data.detail === 'string' ? data.detail : `Request failed (${status})`
}
