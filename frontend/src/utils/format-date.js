// Kutu (YYYY-AA-GG) -> API (GG-AA-YYYY)
export function toApiDate(dateString) {
  if (!dateString) return '';
  if (dateString.includes('-')) {
    const parts = dateString.split('-');
    if (parts.length === 3 && parts[0].length === 4) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }
  return dateString;
}

// API (GG-AA-YYYY) -> Kutu (YYYY-AA-GG)
export function toInputDate(dateString) {
  if (!dateString) return '';
  if (dateString.includes('-')) {
    const parts = dateString.split('-');
    if (parts.length === 3 && parts[2].length === 4) {
      return `${parts[2]}-${parts[1]}-${parts[0]}`;
    }
  }
  return dateString;
}

// Geriye dönük uyumluluk için eski formatDate
export function formatDate(dateString) {
  return toApiDate(dateString);
}