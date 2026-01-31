const tmdbService = require("../services/tmdbService"); // WAJIB ADA BARIS INI

const genreList = {
    28: "Action", 12: "Adventure", 16: "Animation", 35: "Comedy", 80: "Crime",
    99: "Documentary", 18: "Drama", 10751: "Family", 14: "Fantasy", 36: "History",
    27: "Horror", 10402: "Music", 9648: "Mystery", 10749: "Romance", 878: "Sci-Fi",
    10770: "TV Movie", 53: "Thriller", 10752: "War", 37: "Western"
};

exports.displayMovies = async (req, res) => {
    const category = req.path === '/' ? '/movie/popular' : req.path;
    try {
        const movies = await tmdbService.getData(category);
        
        // Tambahkan logika untuk memetakan genre_ids ke nama genre
        const moviesWithGenres = movies.map(movie => ({
            ...movie,
            genreNames: movie.genre_ids ? movie.genre_ids.map(id => genreList[id]).filter(g => g).slice(0, 2) : []
        }));

        res.render("popular", { movies: moviesWithGenres });
    } catch (error) {
        console.log(error);
        res.status(500).send("Gagal memuat data: " + error.message);
    }
};

exports.search = async (req, res) => {
  const query = req.query.q;
  try {
    const movies = await tmdbService.search(query);
    res.render("popular", { movies: movies });
  } catch (error) {
    res.status(500).send("Gagal mencari film");
  }
};