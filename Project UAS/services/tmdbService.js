const axios = require("axios");
const BASE_URL = "https://api.themoviedb.org/3";

const fetchData = async (endpoint, extraParams = {}) => {
  try {
    const response = await axios.get(`${BASE_URL}${endpoint}`, {
      params: {
        api_key: process.env.TMDB_API_KEY,
        language: 'id-ID',
        ...extraParams
      },
    });
    return response.data.results;
  } catch (error) {
    console.error("Error pada fetchData:", error.message);
    throw error;
  }
};

module.exports = {
  getData: (path) => fetchData(path),
  search: (query) => fetchData("/search/movie", { query }),
};