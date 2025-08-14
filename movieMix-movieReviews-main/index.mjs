import express from 'express';
import mysql from 'mysql2/promise';
import fetch from 'node-fetch';
import bcrypt from "bcrypt";
import session from 'express-session';

const app = express();
const IMDB_KEY = "de647443";

app.set("view engine", "ejs");
app.use(express.static("public"));

//initializing sessions
app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
}))

//for Express to get values using POST method
app.use(express.urlencoded({ extended: true }));

const reviewsPool = mysql.createPool({
  host: "vy-vivian-le.tech",
  user: "vyvivian_user_moviemix",
  password: "Cst-336",
  database: "vyvivian_moviemix",
  connectionLimit: 10,
  waitForConnections: true
});
const reviewsConn = await reviewsPool.getConnection();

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



app.use('/reviews', (req, res, next) => {
  res.locals.userId = req.session.userId;
  res.locals.path = req.path;
  next(); // lets the request continue to the next middleware/route
});


// USER ------------------------------------------

app.get('/reviews/login', (req, res) => {
  res.render('reviews/login', {successMessage: req.query.successMessage});
});

app.get('/reviews/newuser', (req, res) => {
  res.render('reviews/newUser');
});


app.get('/reviews/logout', (req, res) => {
  req.session.destroy();
  res.redirect('/reviews')
});


// after login should see reviews screen....
app.post('/reviews/login', async (req, res) => {
    let username = req.body.username;
    let password = req.body.password;
  
    let passwordHash = "";

    let sql = `SELECT * FROM user WHERE username = ?`;
    const [rows] = await reviewsConn.query(sql, [username]);
    if (rows.length > 0) { //it found at least one record
        passwordHash = rows[0].password;  //assign pwd on db
    }
    let match = await bcrypt.compare(password, passwordHash);

    if (match){
        req.session.fullName = rows[0].firstName + " " + rows[0].lastName;
        req.session.userId = rows[0].userId;
        req.session.firstName = rows[0].firstName;
        req.session.lastName = rows[0].lastName;
        req.session.authenticated = true;
        res.redirect('/reviews/myreviews'); //create welcome view....back to the review page....*********
    } else {
        res.render("reviews/login", {message: "Incorrect password. Try again!"});
    }
});


// create new user
app.post('/reviews/newuser', async (req, res) => {
    let insertSQL = `insert into user (firstName, lastName, username, password)
                     values (?, ?, ?, ?)`
 
    const plainPassword = req.body.password;
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);

    let params = [req.body.firstName, req.body.lastName, req.body.username, hashedPassword]

    const [insertData] = await reviewsConn.query(insertSQL, params);
    console.log(insertData)

    res.redirect(`/reviews/login?successMessage=${encodeURIComponent('User Created!')}`);

});


//Need to use this for my-reviews, edit-reviews...add-reviews
function isAuthenticated(req, res, next) {
    if (req.session.authenticated) {
        next();
    } else {
        res.redirect("/reviews/login");
    }
}

app.get('/reviews/usersadd', (req, res) => {
  res.render('reviews/addUser');
});

app.post('/reviews/usersadd', async (req, res) => {

  let sql = `INSERT INTO user (firstName, lastName)
                VALUES (?, ?)`;
  await reviewsConn.query(sql, [
    req.body.firstName,
    req.body.lastName
  ]);
  res.redirect("/users/list")
});

// REVIEWS ------------------------------------------


app.get('/reviews/add', (req, res) => {
  res.render('reviews/addReview');
});

/*app.post('/reviews/add', async (req, res) => {

  let sql = `INSERT INTO movie_review (movieTitle, 
    movieYear, movieId, movieImage, 
    userId, rating, reviewText)
                VALUES (?, ?, ?, ?, ?, ?, ?)`;
  await reviewsConn.query(sql, [
    req.body.movieTitle,
    req.body.movieYear,
    req.body.movieId,
    req.body.movieImage,
    req.body.userId,
    req.body.rating,
    req.body.reviewText,
  ]);
    res.redirect('/reviews');
});*/

  app.post('/reviews/add', isAuthenticated, async (req, res) => {
  const userId = req.session.userId;

  let sql = `INSERT INTO movie_review (
    movieTitle, movieYear, movieId, movieImage, 
    userId, rating, reviewText
  ) VALUES (?, ?, ?, ?, ?, ?, ?)`;

  await reviewsConn.query(sql, [
    req.body.movieTitle,
    req.body.movieYear,
    req.body.movieId,
    req.body.movieImage,
    userId,
    req.body.rating,
    req.body.reviewText,
  ]);

  res.redirect('/reviews');
});

app.get('/reviews', async (req, res) => {
  let sql = `SELECT *,
            DATE_FORMAT(dateWatched, '%Y-%m-%d') dateWatchedISO 
            FROM movie_review NATURAL JOIN user`;
  const [rows] = await reviewsConn.query(sql);
  res.render("reviews/index", { "reviews": rows  });
});

//you'll see my reviews page after you login
app.get('/reviews/myreviews', isAuthenticated, async (req, res) => {
  let userId = req.session.userId;
  let sql = `SELECT *,
            DATE_FORMAT(dateWatched, '%Y-%m-%d') dateWatchedISO 
            FROM movie_review NATURAL JOIN user WHERE userId = ?`;
  const [rows] = await reviewsConn.query(sql, [userId]);
  res.render("reviews/myreviews", { "reviews": rows, firstName: req.session.firstName, lastName: req.session.lastName});
});


app.get('/reviews/edit', isAuthenticated, async (req, res) => {
  let sql = `SELECT *,
            DATE_FORMAT(dateWatched, '%Y-%m-%d') dateWatchedISO
            FROM movie_review 
            NATURAL JOIN user where reviewId = ?`;
  const [rows] = await reviewsConn.query(sql, [req.query.reviewId]);

  const imdbId = rows[0].movieId;

  let url = `http://www.omdbapi.com/?apikey=${IMDB_KEY}&i=${imdbId}`;
  let response = await fetch(url);
  let data = await response.json();

  res.render("reviews/editReview", { "review": rows[0], "movie": data });
});

app.post('/reviews/edit', async (req, res) => {
  let sql = `UPDATE movie_review 
    SET rating = ?, dateWatched = ?, reviewText = ? WHERE reviewId = ?`;

  await reviewsConn.query(sql, [
    req.body.rating,
    req.body.dateWatched,
    req.body.reviewText,
    req.body.reviewId
  ]);
  res.redirect('/reviews/myReviews');
});

app.get('/reviews/delete', async (req, res) => {
  let sql = `DELETE FROM movie_review WHERE reviewId = ?`;
  await reviewsConn.query(sql, [
    req.query.reviewId,
  ]);
  res.redirect('/reviews/myReviews');
});

app.get('/api/movie/:imdbId', async (req, res) => {
  const imdbId = req.params.imdbId;

  let url = `http://www.omdbapi.com/?apikey=${IMDB_KEY}&i=${imdbId}`;
  let response = await fetch(url);
  let data = await response.json();
  res.send(data);
});

app.listen(3000, () => {
   console.log('Local Server Started');
});
