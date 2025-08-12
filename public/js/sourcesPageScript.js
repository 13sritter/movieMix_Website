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