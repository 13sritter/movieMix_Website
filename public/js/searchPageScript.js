//Author: Shane Ritter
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
 
function saveMovieId(movieId){
  //alert("Movie Id: " + movieId);
  sessionStorage.setItem('movieId' , movieId); 
}

function saveMovieTitle(movieTitle){
  sessionStorage.setItem('movieTitle' , movieTitle)
}

//To help make the entire table row clickable
document.addEventListener('DOMContentLoaded' , function(){
  const rows = document.querySelectorAll('#searchResultsFormLinks');
  rows.forEach(row => {
    row.addEventListener('click' , function() {
      const href = this.dataset.href;
      if(href){
        window.location.href = href;
      }
    });
  });
});


