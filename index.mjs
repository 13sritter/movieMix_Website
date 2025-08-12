import express from 'express';
import mysql from 'mysql2/promise';

const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));

//setting up database connection pool
const pool = mysql.createPool({
    host: "sritter13.site",
    user: "sritters_webuser",
    password: "CSUMB-cst336",
    database: "sritters_moviemix_watchlist",
    connectionLimit: 10, 
    waitForConnections: true
});
const conn = await pool.getConnection();


app.get('/', (req, res) => {
   res.render('index');
});

app.get('/sources' , (req, res) => {
   res.render('sources');
})

app.get('/search' , async (req, res) => {
    const url = `https://api.themoviedb.org/3/search/movie?&include_adult=false&language=en-US&page=1`;
    const options = {
    method: 'GET',
    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   let response = await fetch(url , options);
   let data = await response.json();

   res.render("search" , {"searchResults": data});
});

app.post('/search' , async(req, res) => {
    let searchInput = req.body.searchInput;
    const url = `https://api.themoviedb.org/3/search/movie?query=${searchInput}&include_adult=false&language=en-US&page=1`;
    const options = {
    method: 'GET',
    headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   let response = await fetch(url , options);
   let data = await response.json();

   res.render("search" , {"searchResults": data});
});

app.get('/searchResultsSelect' , async (req, res) => {
   const urlDetails = `https://api.themoviedb.org/3/movie/movie_id?language=en-US`;
   const optionsDetails = {
   method: 'GET',
   headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   const urlCredits = `https://api.themoviedb.org/3/movie/movie_id/credits?language=en-US`;
   const optionsCredits = {
   method: 'GET',
   headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   let responseDetails = await fetch(urlDetails, optionsDetails);
   let dataDetails = await responseDetails.json();

   let responseCredits = await fetch(urlCredits, optionsCredits);
   let dataCredits = await responseCredits.json();

   let sql = `SELECT *
         FROM movie_watchlist`;

   const [rows] = await conn.query(sql);

   res.render("searchResultsSelect", {"searchResultsDetails": dataDetails , "searchResultsCredits": dataCredits , "watchlistInfo": rows});
});

app.post('/searchResultsSelect' , async (req, res) => {
   const test = req.body.getMovieIdVariable;
   const urlDetails = `https://api.themoviedb.org/3/movie/${test}?language=en-US`;
   const optionsDetails = {
   method: 'GET',
   headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   const urlCredits = `https://api.themoviedb.org/3/movie/${test}/credits?language=en-US`;
   const optionsCredits = {
   method: 'GET',
   headers: {
    accept: 'application/json',
    Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw'
  }};

   let responseDetails = await fetch(urlDetails, optionsDetails);
   let dataDetails = await responseDetails.json();

   let responseCredits = await fetch(urlCredits, optionsCredits);
   let dataCredits = await responseCredits.json();

   let sql = `SELECT *
      FROM movie_watchlist`;

   const [rows] = await conn.query(sql);

   res.render("searchResultsSelect", {"searchResultsDetails": dataDetails , "searchResultsCredits": dataCredits , "watchlistInfo": rows});
});

app.get('/api/nytInfo/:movieTitle' , async (req, res) => {
   let movieTitle = req.params.movieTitle;

   const apiKey = "UVKMaDs4xFQG2RgTA6kJZqXNfw2Hw7kW";
   const endpoint = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=${movieTitle}+movie&fq=section.name:Movies&api-key=${apiKey}`;

   let responseNYT = await fetch(endpoint);
   let dataNYT = await responseNYT.json();

   res.json({ reviewNYT: dataNYT });
});

app.post('/api/addMovieToWatchlist' , async (req, res) => {
   let watchlistId = req.body.watchlistId;
   let movieId = req.body.searchResultsMovieId;
   let movieTitle = req.body.searchResultsTitle;
   let movieDate = req.body.searchResultsDate;
   let moviePosterUrl = req.body.searchResultsUrl;

   let sql = `INSERT INTO watchlist_contents
         (watchlistId, movieId, movieTitle, movieDate, moviePosterUrl)
         VALUES (?, ?, ?, ?, ?)`;

   let params = [watchlistId, movieId, movieTitle, movieDate, moviePosterUrl];
   const [rows] = await conn.query(sql , params);
   res.redirect("/searchResultsSelect");
})

//Allows me to get necessary info for functions in .js file
app.get('/api/credits/:movieId', async (req, res) => {
  const movieId = req.params.movieId;
  const urlCredits = `https://api.themoviedb.org/3/movie/${movieId}/credits?language=en-US`;
  const optionsCredits = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      Authorization: `Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJkZWYxMGZmM2QyNTdkOTRkZThiZTRjNjQyYTZjOTc2ZSIsIm5iZiI6MTc1NDE4Mjk0MS44MDYwMDAyLCJzdWIiOiI2ODhlYjUxZGY3NDEwNDU1NmEyNjFhM2MiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.Mjv-Sx8xvvJZWdj2LxCak2EmzoHmsp1JRK4R6LQwlQw`
    }
  };
   const response = await fetch(urlCredits, optionsCredits);
   const data = await response.json();
   res.json(data);
});

app.get('/api/getWatchlistInfo' , async (req, res) => {
   let sql = `SELECT *
         FROM movie_watchlist`;
   const [rows] = await conn.query(sql);
   res.send(rows);
});

app.get('/api/getWatchlistIdInfo/:watchlistId' , async (req, res) => {
   let watchlistId = req.params.watchlistId;
   let sql = `SELECT *
         FROM movie_watchlist
         WHERE watchlistId = ?`;
   const [rows] = await conn.query(sql , [watchlistId]);
   res.send(rows);
});

app.get('/watchlist' , async (req, res) => {
   let sql = `SELECT watchlistId , author , title
         FROM movie_watchlist`;
   const [rows] = await conn.query(sql);
   res.render("watchlist" , {"movieWatchlist": rows});
});

app.get('/watchlistCreate' , (req, res) => {
   res.render("watchlistCreate");
});

app.post('/watchlistCreate' , async (req, res) => {
   let author = req.body.authorWatchlist;
   let title = req.body.titleWatchlist;
   let checkboxPassword = req.body.passwordProtected;
   let password;
   if(checkboxPassword == "YES"){
      password = req.body.passwordWatchlist;
   }

   let sql = `INSERT INTO movie_watchlist
         (author , password , title)
         VALUES (? , ? , ?)`
   let params = [author , password , title];
   const [rows] = await conn.query(sql , params);
   res.redirect("/watchlist")
})

app.get('/watchlistExists/:watchlistId' , async (req, res) => {
   let watchlistId = req.params.watchlistId;
   let sql = `SELECT *
         FROM movie_watchlist
         WHERE watchlistId = ?`
   let sql2 = `SELECT *
         FROM watchlist_contents
         WHERE watchlistId = ?`
   const [rows] = await conn.query(sql, [watchlistId]);
   const [rows2] = await conn.query(sql2, [watchlistId]);
   res.render("watchlistExists" , {"watchlistId": rows , "watchlistContents": rows2});
});

app.get('/watchlistDelete/:watchlistId' , async (req, res) => {
   let watchlistId = req.params.watchlistId;
   let sql2 = `DELETE
         FROM movie_watchlist
         WHERE watchlistId = ?`
   let sql = `SELECT watchlistId , author , title
         FROM movie_watchlist`;
   const [rows] = await conn.query(sql);
   const [rows2] = await conn.query(sql2, [watchlistId]);
   res.redirect("/watchlist");
});

app.get('/watchlistMovieDelete/:watchlistId/:movieId' , async (req, res) => {
   let watchlistId = req.params.watchlistId;
   let movieId = req.params.movieId;
   let sql = `DELETE
         FROM watchlist_contents
         WHERE movieId = ?`;
   const [rows] = await conn.query(sql , [movieId]);
   res.redirect(`/watchlistExists/${watchlistId}`);
});

app.listen(3000, () => {
   console.log('Local Server Started');
});
