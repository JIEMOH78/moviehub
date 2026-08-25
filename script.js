const movies = [

    {
        title: "Interstellar",
        year: 2014,
        genre: "Фантастика, Драма",
        rating: 8.7,
        description: "Команда исследователей отправляется через червоточину в поисках нового дома для человечества.",
        image: "https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"
    },

    {
        title: "Oppenheimer",
        year: 2023,
        genre: "Драма, История",
        rating: 8.6,
        description: "История учёного Роберта Оппенгеймера и создания первой атомной бомбы.",
        image: "https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg"
    }

];


const moviesContainer = document.querySelector(".movies");
const searchInput = document.getElementById("search-input");


function showMovies(movieList) {

    moviesContainer.innerHTML = "";

    movieList.forEach(function(movie) {

        const card = document.createElement("div");

        card.classList.add("movie-card");

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">

            <h3>${movie.title}</h3>

            <p>${movie.year} • ${movie.genre}</p>

            <p>⭐ ${movie.rating}/10</p>

            <p>${movie.description}</p>

            <button class="details-button">
                Подробнее
            </button>
        `;

        moviesContainer.appendChild(card);


        const detailsButton = card.querySelector(".details-button");

        detailsButton.addEventListener("click", function() {

            openMovieModal(movie);

        });

    });

}

showMovies(movies);


searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase().trim();

    const filteredMovies = movies.filter(function(movie) {

        return (
            movie.title.toLowerCase().includes(searchText) ||
            movie.genre.toLowerCase().includes(searchText) ||
            movie.description.toLowerCase().includes(searchText) ||
            movie.year.toString().includes(searchText)
        );

    });

    showMovies(filteredMovies);

});

function openMovieModal(movie) {

    const modal = document.getElementById("movie-modal");

    const modalImage = document.getElementById("modal-image");
    const modalTitle = document.getElementById("modal-title");
    const modalInfo = document.getElementById("modal-info");
    const modalRating = document.getElementById("modal-rating");
    const modalDescription = document.getElementById("modal-description");

    modalImage.src = movie.image;
    modalImage.alt = movie.title;

    modalTitle.textContent = movie.title;

    modalInfo.textContent =
        movie.year + " • " + movie.genre;

    modalRating.textContent =
        "⭐ " + movie.rating + "/10";

    modalDescription.textContent =
        movie.description;

    modal.style.display = "flex";

}

const closeModal = document.getElementById("close-modal");
const modal = document.getElementById("movie-modal");

closeModal.addEventListener("click", function() {

    modal.style.display = "none";

});