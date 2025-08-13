const IMDB_KEY = 'de647443';

document.getElementById("searchForm").addEventListener("submit", async (e) => {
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

        /*div.innerHTML = `
            <strong>${movie.Title}</strong> (${movie.Year})<br>
            <img src="${movie.Poster !== "N/A" ? movie.Poster : ""}" height="200" width="200"><br>
            <button type="button" data-imdbid="${movie.imdbID}">Select</button>
            <hr>`;

        div.querySelector("button").addEventListener("click", () => selectMovie(movie.imdbID));*/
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

    document.getElementById("reviewForm").style.display = "block";
    //document.getElementById("searchResults").scrollIntoView({ behavior: "smooth" });
    document.getElementById("searchResults").style.display = 'none';
}

document.getElementById("backToSearch").addEventListener("click",backToSearch);

function backToSearch(){
    document.getElementById("reviewForm").style.display = "none";
    document.getElementById("searchResults").style.display = 'block';
}