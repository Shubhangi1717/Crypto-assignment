const axios = require('axios');

const API_BASE = 'https://api.coingecko.com/api/v3';

exports.getCoinList = async (req, res) => {
  try {
    const { page = 1, per_page = 50 } = req.query;
    const response = await axios.get(`${API_BASE}/coins/markets`, {
      params: {
        vs_currency: 'usd',
        order: 'market_cap_desc',
        per_page,
        page,
        price_change_percentage: '24h',
        sparkline: false
      }
    });

    const filtered = response.data.map(coin => ({
      id: coin.id,
      name: coin.name,
      symbol: coin.symbol.toUpperCase(),
      current_price: coin.current_price,
      high_24h: coin.high_24h,
      low_24h: coin.low_24h,
      price_change_percentage_24h: coin.price_change_percentage_24h?.toFixed(2)
    }));

    res.json(filtered);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch coins' });
  }
};

exports.getCoinDetail = async (req, res) => {
  try {
    const { id } = req.params;
    const response = await axios.get(`${API_BASE}/coins/${id}`, {
      params: {
        localization: false,
        tickers: false,
        market_data: true,
        community_data: false,
        developer_data: false,
        sparkline: false
      }
    });

    const d = response.data;
    const m = d.market_data;

    res.json({
      name: d.name,
      symbol: d.symbol.toUpperCase(),
      description: d.description.en.replace(/<[^>]*>/g, ''), 
      current_price: m.current_price.usd,
      high_24h: m.high_24h.usd,
      low_24h: m.low_24h.usd,
      price_change_24h: m.price_change_percentage_24h?.toFixed(2),
      price_change_7d: m.price_change_percentage_7d?.toFixed(2),
      price_change_14d: m.price_change_percentage_14d?.toFixed(2),
      price_change_30d: m.price_change_percentage_30d?.toFixed(2),
      price_change_60d: m.price_change_percentage_60d?.toFixed(2),
      price_change_200d: m.price_change_percentage_200d?.toFixed(2),
      price_change_1y: m.price_change_percentage_1y?.toFixed(2),
    });
  } catch (err) {
    res.status(500).json({ error: 'Coin not found' });
  }
};