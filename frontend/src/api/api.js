const API_BASE = 'http://localhost:5000/api/coins';

export const fetchCoins = (page = 1) =>
  fetch(`${API_BASE}/markets?page=${page}&per_page=50`)
    .then(res => res.json());

export const fetchCoinDetail = (id) =>
  fetch(`${API_BASE}/${id}`)
    .then(res => res.json());