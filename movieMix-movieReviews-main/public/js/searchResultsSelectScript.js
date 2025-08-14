//Author: Shane Ritter
let post = 0;
let repeatButtonCast = true;
let repeatButtonCrew = true;

window.onload = async function() {
  
  if (!sessionStorage.getItem('alreadySubmitted')) {
    let searchResultsFormNYT = document.getElementById('searchResultsFormNYTPara');
    searchResultsFormNYT.style.visibility = "hidden";

    let test = sessionStorage.getItem('movieId');
    let test2 = sessionStorage.getItem('movieTitle');
    //alert("Value of test: " + test);

    let getMovieId = document.getElementById('getMovieIdVariable');
    getMovieId.value = test;
    //alert("Value of getMovieId: " + getMovieId.value);

    let getMovieTitle = document.getElementById('getMovieTitleVariable');
    getMovieTitle.value = test2;

    post = post + 1;
    document.forms["temp"].submit();
  }

  //To prevent resubmitting when app.post is called
  if(post == 1){

    //Genre and Production company code will go here

    searchResultsFormNYT.style.visibility = "visible";

    sessionStorage.setItem('alreadySubmitted', 'true'); // Prevent re-submission
  }
};

//Reset sessionStorage variable when back button is pressed
function reset(){
  sessionStorage.removeItem('alreadySubmitted');
}

//Hide "Credits" button when clicked
function hideButton(){
  document.getElementById("creditsButton").style.display = "none";
}

//Display list of cast from movie
async function castList(){
  if(repeatButtonCast == true){

   let movieId = sessionStorage.getItem('movieId');
   let response = await fetch(`/api/credits/${movieId}`);
   let dataCredits = await response.json();

   let castLength = document.querySelector("#castList");
   let smallerNum;

   if (dataCredits.cast.length > 10){
    smallerNum = 10;
   } else{
    smallerNum = dataCredits.cast.length;
   }

   castLength.innerHTML = "<b>Actors and Actresses:</b> <br>";

   for (i=0; (i < smallerNum); i++){
      castLength.innerHTML +=  (dataCredits.cast[i].name + " - " + dataCredits.cast[i].character + "<br>");
   }
   if (dataCredits.cast.length > 10){
      castLength.innerHTML += "And Many More...";
   }

   repeatButtonCast = false;
  }
}

//Display list of crew from movie
async function crewList(){
  if(repeatButtonCrew == true){

   let movieId = sessionStorage.getItem('movieId');
   let response = await fetch(`/api/credits/${movieId}`);
   let dataCredits = await response.json();

   let crewLength = document.querySelector("#crewList");
   let smallerNum;

   if (dataCredits.crew.length > 10){
    smallerNum = 10;
   } else{
    smallerNum = dataCredits.crew.length;
   }

   crewLength.innerHTML = "<b>Crew List:</b> <br>";

   for (i=0; (i < smallerNum); i++){
      crewLength.innerHTML +=  (dataCredits.crew[i].name + " - " + dataCredits.crew[i].job + "<br>");
   }
   if (dataCredits.crew.length > 10){
    crewLength.innerHTML += "And Many More...";
   }

   repeatButtonCrew = false;
  }
}

//Obtain and display info from NYT API
async function nytInfo(){
  let movieTitle = document.querySelector("#movieTitleNYT").value;

  let url = `/api/nytInfo/${movieTitle}`
  let response = await fetch(url);
  let data = await response.json();

  let nytTitle0 = document.getElementById("nytTitle0");
  nytTitle0.innerHTML = "<b>Title: </b>" + data.reviewNYT.response.docs[0].headline.main;

  let nytTitle1 = document.getElementById("nytTitle1");
  nytTitle1.innerHTML = "<b>Title: </b>" +  data.reviewNYT.response.docs[1].headline.main;

  let nytTitle2 = document.getElementById("nytTitle2");
  nytTitle2.innerHTML = "<b>Title: </b>" +  data.reviewNYT.response.docs[2].headline.main;

  let nytAbstract0 = document.getElementById("nytAbstract0");
  nytAbstract0.innerHTML = "<b>Abstract: </b>" + data.reviewNYT.response.docs[0].abstract;

  let nytAbstract1 = document.getElementById("nytAbstract1");
  nytAbstract1.innerHTML = "<b>Abstract: </b>" +  data.reviewNYT.response.docs[1].abstract;

  let nytAbstract2 = document.getElementById("nytAbstract2");
  nytAbstract2.innerHTML = "<b>Abstract: </b>" +  data.reviewNYT.response.docs[2].abstract;

  let nytUrl0 = document.getElementById("nytUrl0");
  nytUrl0.href = data.reviewNYT.response.docs[0].web_url;
  nytUrl0.innerHTML = "<b>URL: </b>" + data.reviewNYT.response.docs[0].web_url + "<br><br>";

  let nytUrl1 = document.getElementById("nytUrl1");
  nytUrl1.href = data.reviewNYT.response.docs[1].web_url;
  nytUrl1.innerHTML ="<b>URL: </b>" +  data.reviewNYT.response.docs[1].web_url + "<br><br>";

  let nytUrl2 = document.getElementById("nytUrl2");
  nytUrl2.href = data.reviewNYT.response.docs[2].web_url;
  nytUrl2.innerHTML ="<b>URL: </b>" +  data.reviewNYT.response.docs[2].web_url + "<br><br>";
}

//Reset search page when user adds a movie to the watchlist
async function addMovieToWatchlist(){

  document.getElementById('addMovieToWatchlistForm').addEventListener('submit', function(event) {
    let selectValue = document.getElementById('addMovieToWatchlistSelect').value;

    if (selectValue === 'default') {
      event.preventDefault(); // Prevent form submission
      alert('Form submission prevented. Choose a valid "select option".');
    } else {
      alert("Movie added to watchlist")
    }
  });
  post = 0;
  reset();
} 
