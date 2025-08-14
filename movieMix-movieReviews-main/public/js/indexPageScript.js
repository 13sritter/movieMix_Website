//Author: Shane Ritter
//Rotating Images
const images = ["/img/indexPage/jpPoster.webp", "/img/indexPage/sinnersPoster.webp", "/img/indexPage/thingPoster.webp"];
let currentIndex = 0;
const imgElement = document.getElementById("switchingImage");

function switchImage() {
// Fade-out
imgElement.classList.add("fade");

// Change image and fade-in
setTimeout(() => {
    currentIndex = (currentIndex + 1) % images.length;
    imgElement.src = images[currentIndex];
    imgElement.classList.remove("fade");
}, 600); // Match the duration in CSS
}

//Switch Image Every 4 Seconds
setInterval(switchImage, 4000);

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
