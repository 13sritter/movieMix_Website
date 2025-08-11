//Author: Shane Ritter
//Checks and verifys password if applicable
window.onload = async function() {
    let watchlistId = document.querySelector("#watchlistId").value;

    let url = `/api/getWatchlistIdInfo/${watchlistId}`;
    let response = await fetch(url);
    let data = await response.json();

    let attempts = 2;
    let correctPassword = false;

    if(data[0].password != null){

        while(attempts >= 1 && correctPassword == false){
            let promptPassword = prompt("This watchlist is password protected! Please insert the password to this watchlist to continue! Attempts remaining: " + attempts);
            if(promptPassword == null){
                attempts = 0;
            }
            if(promptPassword == data[0].password){
                correctPassword = true;
            }
            attempts -= 1;
        }

        if (attempts <= 0 && correctPassword == false){
            let formWrong = document.querySelector("#passwordWrong");
            formWrong.action = `/watchlist`;
            formWrong.submit();
        }
    }

    if(data[0].password == null || correctPassword == true){
        let blurEffect = document.getElementById("blurEffect");
        blurEffect.style.filter = 'none';
    }
}

//display list of delete buttons
document.querySelectorAll(".deleteWatchlistMovieButton").forEach(button => {
    button.addEventListener("click", function() {

        const form = this.closest(".deleteWatchlistMovieForm");
        const movieId = form.querySelector(".movieId").value;
        const watchlistId = document.querySelector("#watchlistId").value;

        form.action = `/watchlistMovieDelete/${watchlistId}/${movieId}`;
        form.submit(); // Manually submit the form after setting action
    });
});
