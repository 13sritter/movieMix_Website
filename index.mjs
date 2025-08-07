import express from 'express';
const app = express();
app.set("view engine", "ejs");
app.use(express.static("public"));

//for Express to get values using POST method
app.use(express.urlencoded({extended:true}));


app.get('/', (req, res) => {
   res.render('index');
});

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

   const apiKey = "UVKMaDs4xFQG2RgTA6kJZqXNfw2Hw7kW";
   const endpoint = `https://api.nytimes.com/svc/search/v2/articlesearch.json?api-key=${apiKey}`

   let responseDetails = await fetch(urlDetails, optionsDetails);
   let dataDetails = await responseDetails.json();

   let responseCredits = await fetch(urlCredits, optionsCredits);
   let dataCredits = await responseCredits.json();

   let response = await fetch(endpoint);
   let data = await response.json();


   res.render("searchResultsSelect", {"searchResultsDetails": dataDetails , "searchResultsCredits": dataCredits , "reviewNYT": data});
});

app.post('/searchResultsSelect' , async (req, res) => {
   const test = req.body.getMovieIdVariable;
   const test2 = req.body.getMovieTitleVariable;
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

   const apiKey = "UVKMaDs4xFQG2RgTA6kJZqXNfw2Hw7kW";
   const endpoint = `https://api.nytimes.com/svc/search/v2/articlesearch.json?q=${test2}+movie&fq=section.name:Movies&api-key=${apiKey}`

   let responseDetails = await fetch(urlDetails, optionsDetails);
   let dataDetails = await responseDetails.json();

   let responseCredits = await fetch(urlCredits, optionsCredits);
   let dataCredits = await responseCredits.json();

   let responseNYT = await fetch(endpoint);
   let dataNYT = await responseNYT.json();

   res.render("searchResultsSelect", {"searchResultsDetails": dataDetails , "searchResultsCredits": dataCredits , "reviewNYT": dataNYT});
});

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
   console.log(data);
   res.json(data);
});

app.get('/watchlist' , (req, res) => {
   res.render("watchlist");
});

app.get('/temp' , (req, res) => {
   res.render("temp");
});

app.listen(3000, () => {
   console.log('Local Server Started');
});
