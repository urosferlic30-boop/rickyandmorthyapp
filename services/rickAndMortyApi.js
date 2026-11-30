const BASE_URL = 'https://rickandmortyapi.com/api/character';

export async function fetchCharacters({ name = '', status = '' } = {}) {
  const params = new URLSearchParams();
  if (name.trim()) {
    params.append('name', name.trim());
  }
  if (status && status !== 'ALL') {
    params.append('status', status.toLowerCase());
  }

  const queryString = params.toString();
  const url = queryString ? `${BASE_URL}?${queryString}` : BASE_URL;

  const response = await fetch(url);

  if (response.status === 404) {
    return [];
  }

  if (!response.ok) {
    throw new Error(`Napaka strežnika API (koda ${response.status}).`);
  }

  const data = await response.json();
  return Array.isArray(data.results) ? data.results : [];
}
