import express from 'express';
import mysql from 'mysql2/promise';
import fetch from 'node-fetch';

const app = express();
const IMDB_KEY = "de647443";

app.set('view engine', 'ejs');
app.use(express.static('public'));

//for Express to get values using POST method
app.use(express.urlencoded({ extended: true }));

const pool = mysql.createPool({
  host: "vy-vivian-le.tech",
  user: "vyvivian_user_moviemix",
  password: "Cst-336",
  database: "vyvivian_moviemix",
  connectionLimit: 10,
  waitForConnections: true
});
const conn = await pool.getConnection();

app.get('/', (req, res) => {
  res.render('index');
});

// USER ------------------------------------------

app.get('/users/list', async (req, res) => {
  let sql = `SELECT * FROM user`;
  const [rows] = await conn.query(sql);
  res.render("reviews/userList", { "users": rows });
});

app.get('/users/add', (req, res) => {

  res.render('reviews/addUser');
});

app.post('/users/add', async (req, res) => {

  let sql = `INSERT INTO user (firstName, lastName)
                VALUES (?, ?)`;
  await conn.query(sql, [
    req.body.firstName,
    req.body.lastName
  ]);
  res.redirect("/users/list")
});

// REVIEWS ------------------------------------------


app.get('/reviews', (req, res) => {
  res.render('reviews/index');
});

app.get('/reviews/add', (req, res) => {
  res.render('reviews/addReview');
});

app.post('/reviews/add', async (req, res) => {

  let sql = `INSERT INTO movie_review (movieTitle, 
    movieYear, movieId, movieImage, 
    userId, rating, reviewText)
                VALUES (?, ?, ?, ?, ?, ?, ?)`;
  await conn.query(sql, [
    req.body.movieTitle,
    req.body.movieYear,
    req.body.movieId,
    req.body.movieImage,
    req.body.userId,
    req.body.rating,
    req.body.reviewText,
  ]);

  res.redirect('/reviews/list');
});

app.get('/reviews/list', async (req, res) => {
  let userId = req.query.userId;
  let sql = `SELECT * FROM movie_review NATURAL JOIN user`;
  let title = 'All Reviews';
  if (userId) {
    sql = `SELECT * FROM movie_review NATURAL JOIN user WHERE userId = ?`;
    title = 'My Reviews';
  }


  const [rows] = await conn.query(sql, [userId]);
  res.render("reviews/reviewList", { "reviews": rows, currentUserId: 1, title });
});

app.get('/reviews/edit', async (req, res) => {
  let sql = `SELECT * FROM movie_review NATURAL JOIN user where reviewId = ?`;
  const [rows] = await conn.query(sql, [req.query.reviewId]);

  const imdbId = rows[0].movieId;

  let url = `http://www.omdbapi.com/?apikey=${IMDB_KEY}&i=${imdbId}`;
  let response = await fetch(url);
  let data = await response.json();

  res.render("reviews/editReview", { "review": rows[0], "movie": data });
});

app.post('/reviews/edit', async (req, res) => {
  let sql = `UPDATE movie_review 
    SET rating = ?, reviewText = ? WHERE reviewId = ?`;
  await conn.query(sql, [
    req.body.rating,
    req.body.reviewText,
    req.body.reviewId
  ]);
  res.redirect('/reviews/list');
});

app.get('/reviews/delete', async (req, res) => {
  let sql = `DELETE FROM movie_review WHERE reviewId = ?)`;
  await conn.query(sql, [
    req.query.reviewId,
  ]);
  res.redirect('/reviews/list');
});

app.get('/api/movie/:imdbId', async (req, res) => {
  const imdbId = req.params.imdbId;

  let url = `http://www.omdbapi.com/?apikey=${IMDB_KEY}&i=${imdbId}`;
  let response = await fetch(url);
  let data = await response.json();
  res.send(data);
});

app.listen(3000, () => {
  console.log("Express server running")
})
