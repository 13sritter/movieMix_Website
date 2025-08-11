const modal = new bootstrap.Modal('#modal');

document.querySelectorAll('.readReview').forEach(elem => {
  elem.addEventListener('click', showReviewModal);
});

document.querySelectorAll('.moreMovieInfo button').forEach(elem => {
  elem.addEventListener('click', showMovieInfoModal);
});

function showReviewModal() {
  
  const author = document.getElementById('author_' + this.id).innerHTML;
  const fullReview = document.getElementById('full_review_' + this.id).innerHTML;

  document.querySelector('#modalTitle').innerHTML = `Review by ${author}`;
  document.querySelector('#modalBody').innerHTML = fullReview;
  
  modal.show();
}

async function showMovieInfoModal() {
  const response = await fetch(`/api/movie/${this.id}`);
  const data = await response.json();

  console.log(data);
  // document.querySelector('#modalAuthor').innerHTML = 'Review by: ' + document.getElementById('author_' + this.id).innerHTML;
  // document.querySelector('#modalReview').innerHTML = document.getElementById('full_review_' + this.id).innerHTML;
    document.querySelector('#modalTitle').innerHTML = data.Title;

    document.querySelector('#modalBody').innerHTML = `
    <table>
       <tr><th>Year</th><td>${data.Year}</td></tr>
       <tr><th>Director</th><td>${data.Director}</td></tr>
       <tr><th>Actors</th><td>${data.Actors}</td></tr>
       <tr><th>BoxOffice</th><td>${data.BoxOffice}</td></tr>
       <tr><th>ID</th><td>${data.imdbID}</td></tr>
       <tr><th>Writer</th><td>${data.Writer}</td></tr>
       <tr><th>Runtime</th><td>${data.Runtime}</td></tr>
       <tr><th>Rated</th><td>${data.Rated}</td></tr>
       <tr><th>Genre</th><td>${data.Genre}</td></tr>
       <tr><th>Plot</th><td>${data.Plot}</td></tr>
    </table>`;
  

  modal.show();
}