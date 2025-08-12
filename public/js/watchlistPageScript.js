//Author: Shane Ritter
window.onload = async function(){

  let url = '/api/getWatchlistInfo';
  let response = await fetch(url);
  let data = await response.json();

  //console.log(data);

  //Look for an easier way to submit forms
  if(data.length == 5){
    let movieWatchlist4Title = document.querySelector("#movieWatchlist4Title");
    let movieWatchlist4Author = document.querySelector("#movieWatchlist4Author");
    let form4 = document.getElementById("form4");
    let form4Delete = document.getElementById("form4Delete");

    movieWatchlist4Title.innerHTML = data[4].title;
    movieWatchlist4Author.innerHTML =  "By: " + data[4].author;
    form4.action = `/watchlistExists/${data[4].watchlistId}`;
    form4Delete.action = `/watchlistDelete/${data[4].watchlistId}`;
  }
  if(data.length >= 4){
    let movieWatchlist3Title = document.querySelector("#movieWatchlist3Title");
    let movieWatchlist3Author = document.querySelector("#movieWatchlist3Author");
    let form3 = document.getElementById("form3");
    let form3Delete = document.getElementById("form3Delete");

    movieWatchlist3Title.innerHTML = data[3].title;
    movieWatchlist3Author.innerHTML = "By: " + data[3].author;
    form3.action = `/watchlistExists/${data[3].watchlistId}`;
    form3Delete.action = `/watchlistDelete/${data[3].watchlistId}`;
  }
  if(data.length >= 3){
    let movieWatchlist2Title = document.querySelector("#movieWatchlist2Title");
    let movieWatchlist2Author = document.querySelector("#movieWatchlist2Author");
    let form2 = document.getElementById("form2");
    let form2Delete = document.getElementById("form2Delete");

    movieWatchlist2Title.innerHTML = data[2].title;
    movieWatchlist2Author.innerHTML = "By: " + data[2].author;
    form2.action = `/watchlistExists/${data[2].watchlistId}`;
    form2Delete.action = `/watchlistDelete/${data[2].watchlistId}`;
  }
  if(data.length >= 2){
    let movieWatchlist1Title = document.querySelector("#movieWatchlist1Title");
    let movieWatchlist1Author = document.querySelector("#movieWatchlist1Author");
    let form1 = document.getElementById("form1");
    let form1Delete = document.getElementById("form1Delete");

    movieWatchlist1Title.innerHTML = data[1].title;
    movieWatchlist1Author.innerHTML = "By: " + data[1].author;
    form1.action = `/watchlistExists/${data[1].watchlistId}`;
    form1Delete.action = `/watchlistDelete/${data[1].watchlistId}`;
  }
  if(data.length >= 1){
    let movieWatchlist0Title = document.querySelector("#movieWatchlist0Title");
    let movieWatchlist0Author = document.querySelector("#movieWatchlist0Author");
    let form0 = document.getElementById("form0");
    let form0Delete = document.getElementById("form0Delete");

    movieWatchlist0Title.innerHTML = data[0].title;
    movieWatchlist0Author.innerHTML = "By: " + data[0].author;
    form0.action = `/watchlistExists/${data[0].watchlistId}`;
    form0Delete.action = `/watchlistDelete/${data[0].watchlistId}`;
  }
}

document.querySelector("#createListButton").addEventListener("click", checkNumLists);
document.querySelector("#form0").addEventListener("click" , submitForm0);
document.querySelector("#form1").addEventListener("click" , submitForm1);
document.querySelector("#form2").addEventListener("click" , submitForm2);
document.querySelector("#form3").addEventListener("click" , submitForm3);
document.querySelector("#form4").addEventListener("click" , submitForm4);
document.querySelector("#form0Delete").addEventListener("click" , deleteForm0);
document.querySelector("#form1Delete").addEventListener("click" , deleteForm1);
document.querySelector("#form2Delete").addEventListener("click" , deleteForm2);
document.querySelector("#form3Delete").addEventListener("click" , deleteForm3);
document.querySelector("#form4Delete").addEventListener("click" , deleteForm4);

async function checkNumLists(){
  let url = '/api/getWatchlistInfo';
  let response = await fetch(url);
  let data = await response.json();
  let watchlistCreate = document.getElementById("watchlistCreate");
  if(data.length < 5){
    watchlistCreate.action = `/watchlistCreate`;
    watchlistCreate.submit();
  } else {
    alert("All watchlists slots are full! Please delete one to create a new watchlist!");
  }
}

function submitForm0(){
  let form0 = document.getElementById("form0");
  form0.submit();
}

function submitForm1(){
  let form0 = document.getElementById("form1");
  form0.submit();
}

function submitForm2(){
  let form0 = document.getElementById("form2");
  form0.submit();
}

function submitForm3(){
  let form0 = document.getElementById("form3");
  form0.submit();
}

function submitForm4(){
  let form0 = document.getElementById("form4");
  form0.submit();
}

function deleteForm0(){
  let form0 = document.getElementById("form0Delete");
  form0.submit();
}

function deleteForm1(){
  let form0 = document.getElementById("form1Delete");
  form0.submit();
}

function deleteForm2(){
  let form0 = document.getElementById("form2Delete");
  form0.submit();
}

function deleteForm3(){
  let form0 = document.getElementById("form3Delete");
  form0.submit();
}

function deleteForm4(){
  let form0 = document.getElementById("form4Delete");
  form0.submit();
}

//For the Nav Bar to go to different web pages
const searchForm = document.getElementById("searchForm");
document.querySelector("#searchFormButton").addEventListener("click", function(){

  searchForm.submit();

});

const watchlistForm = document.getElementById("watchlistForm");
document.querySelector("#watchlistFormButton").addEventListener("click", function(){

  watchlistForm.submit();

});

const reviewtForm = document.getElementById("reviewForm");
document.querySelector("#reviewFormButton").addEventListener("click", function(){

  reviewForm.submit();

});

const sourcesForm = document.getElementById("sourcesForm");
document.querySelector("#sourcesFormButton").addEventListener("click", function(){

  sourcesForm.submit();

});