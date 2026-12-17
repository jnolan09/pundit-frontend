// Kick-off times arrive in UTC, the browser shows them in the viewers own time zone
export const kickoffText = (iso) =>
  new Date(iso).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' })