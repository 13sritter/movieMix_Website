const IMDB_KEY = 'de647443';

document.getElementById("movieSearchForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const query = document.getElementById("searchQuery").value.trim();
    if (!query) return;

    const response = await fetch(`https://www.omdbapi.com/?apikey=${IMDB_KEY}&s=${encodeURIComponent(query)}`);
    const data = await response.json();

    const resultsDiv = document.getElementById("searchResults");
    resultsDiv.innerHTML = "";

    if (data.Response === "True") {
    data.Search.forEach(movie => {
        const div = document.createElement("div");
        div.style.marginBottom = "10px";

        div.classList.add("searchResultItem");
div.dataset.imdbid = movie.imdbID;

div.innerHTML = `
    <table>
        <tr>
            <td>
                <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" height="150" width="100" alt="Poster">
            </td>
            <td style="padding-left: 20px; vertical-align: middle;">
                <strong>${movie.Title}</strong><br>
                <span>(Released ${movie.Year})</span>
            </td>
        </tr>
    </table>
`;

div.addEventListener("click", () => selectMovie(movie.imdbID));

        resultsDiv.appendChild(div);
        });
      } else {
        resultsDiv.innerHTML = "<p>No results found.</p>";
      }
    });

async function selectMovie(imdbID) {
    const res = await fetch(`/api/movie/${imdbID}`);
    const movie = await res.json();

    document.getElementById("movieTitle").value = movie.Title;
    document.getElementById("movieYear").value = movie.Year;
    document.getElementById("movieId").value = movie.imdbID;
    document.getElementById("movieImage").value = movie.Poster;

    document.getElementById("selectedMovieTitle").textContent = `${movie.Title} (${movie.Year})`;
    document.getElementById("selectedMoviePoster").src = movie.Poster;

    document.getElementById("movieReviewForm").style.display = "block";
   
    document.getElementById("searchResults").style.display = 'none';
}

document.getElementById("backToSearch").addEventListener("click",backToSearch);

function backToSearch(){
    document.getElementById("movieReviewForm").style.display = "none";
    document.getElementById("searchResults").style.display = 'block';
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

const reviewForm = document.getElementById("reviewForm");
document.querySelector("#reviewFormButton").addEventListener("click", function(){

  reviewForm.submit();

});

const sourcesForm = document.getElementById("sourcesForm");
document.querySelector("#sourcesFormButton").addEventListener("click", function(){

  sourcesForm.submit();

});