const API_BASE = 'http://localhost:8000';

export async function createEntry(text) {
  const response = await fetch(`${API_BASE}/entries/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ text }),
  });
  return response.json();
}

export async function getTodayEntries() {
  const response = await fetch(`${API_BASE}/entries/today`);
  return response.json();
}

export async function getCanvas(date) {
  const response = await fetch(`${API_BASE}/canvas/${date}`);
  return response.json();
}

export async function getAvailableDates() {
  const response = await fetch(`${API_BASE}/canvas/`);
  return response.json();
}
