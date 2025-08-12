import express from 'express';
import mysql from 'mysql2/promise';
import fetch from 'node-fetch';
import bcrypt from "bcrypt";
import session from 'express-session';

const app = express();
const IMDB_KEY = "de647443";

app.set('view engine', 'ejs');
app.use(express.static('public'));

//initializing sessions
app.set('trust proxy', 1) // trust first proxy
app.use(session({
  secret: 'keyboard cat',
  resave: false,
  saveUninitialized: true,
}))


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


app.use((req, res, next) => {
  res.locals.userId = req.session.userId;
  next(); // lets the request continue to the next middleware/route
});


app.get('/reviews/login', (req, res) => {
  res.render('reviews/login', {message: req.query.message});
});

app.get('/reviews/newuser', (req, res) => {
  res.render('reviews/newUser');
});


app.get('/reviews/logout', (req, res) => {
    req.session.destroy();
    // authenticated = false;       delete this!!
   res.redirect('/reviews/list')
});


// after login should see reviews screen....
app.post('/login', async (req, res) => {
    let username = req.body.username;
    let password = req.body.password;
  
    let passwordHash = "";

    console.log(password); 
    console.log("passwordHash:", password); 

    let sql = `SELECT * FROM user WHERE username = ?`;
    const [rows] = await conn.query(sql, [username]);
    if (rows.length > 0) { //it found at least one record
        passwordHash = rows[0].password;  //assign pwd on db
    }
    let match = await bcrypt.compare(password, passwordHash);

    if (match){
        req.session.fullName = rows[0].firstName + " " + rows[0].lastName;
        console.log("Correct!")
        req.session.userId = rows[0].userId;
        req.session.firstName = rows[0].firstName;
        req.session.lastName = rows[0].lastName;
        req.session.authenticated = true;
        res.redirect('/reviews/myreviews'); //create welcome view....back to the review page....*********
    } else {
        console.log("Incorrect password. Try again!");
        res.render("login");
    }
});


// create new user
app.post('/reviews/newuser', async (req, res) => {
    let insertSQL = `insert into user (firstName, lastName, username, password)
                     values (?, ?, ?, ?)`
 
    const plainPassword = req.body.password;
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(plainPassword, saltRounds);
    console.log("Hashed password:", hashedPassword);

    let params = [req.body.firstName, req.body.lastName, req.body.username, hashedPassword]

    const [insertData] = await conn.query(insertSQL, params);
    console.log(insertData)

    res.redirect(`/reviews/login?message=${encodeURIComponent('User Created!')}`);

});



//Need to use this for my-reviews, edit-reviews...add-reviews
function isAuthenticated(req, res, next) {
    if (req.session.authenticated) {
        next();
    } else {
        res.redirect("/reviews/login");
    }
}





// USER ------------------------------------------
//DONT NEED CAN BE DELETED
// app.get('/users/list', async (req, res) => {
//   let sql = `SELECT * FROM user`;
//   const [rows] = await conn.query(sql);
//   res.render("reviews/userList", { "users": rows });
// });


app.get('/reviews/usersadd', (req, res) => {

  res.render('reviews/addUser');
});



app.post('/reviews/usersadd', async (req, res) => {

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

//you'll see my reviews page after you login
app.get('/reviews/myreviews', isAuthenticated, async (req, res) => {
  let userId = req.session.userId;
  let sql = `SELECT * FROM movie_review NATURAL JOIN user`;
  let title = 'All Reviews';
  if (userId) {
    sql = `SELECT * FROM movie_review NATURAL JOIN user WHERE userId = ?`;
    title = 'My Reviews';
  }
  const [rows] = await conn.query(sql, [userId]);
  res.render("reviews/myreviews", { "reviews": rows, firstName: req.session.firstName, lastName: req.session.lastName});
});


app.get('/reviews/edit', isAuthenticated, async (req, res) => {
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
