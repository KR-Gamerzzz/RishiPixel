/* =====================================================
   RISHIFLIX — MAIN JAVASCRIPT
   ===================================================== */

document.addEventListener("DOMContentLoaded", () => {

    /* =================================================
       NAVBAR
       ================================================= */

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", () => {

        if (!navbar) return;

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(7, 7, 7, 0.96)";

        } else {

            navbar.style.background =
                "linear-gradient(to bottom, rgba(0,0,0,0.95), rgba(0,0,0,0))";

        }

    });


    /* =================================================
       CURRENT PAGE
       ================================================= */

    const currentPage =
        window.location.pathname.split("/").pop();

    const navLinks =
        document.querySelectorAll(".navbar nav a");

    navLinks.forEach(link => {

        const linkPage =
            link.getAttribute("href");

        if (linkPage === currentPage) {

            link.style.color = "white";

        }

    });


    /* =================================================
       SEARCH BUTTON — NAVBAR
       ================================================= */

    const searchButton =
        document.querySelector(".search-btn");

    if (searchButton) {

        searchButton.addEventListener("click", () => {

            window.location.href = "movies.html";

        });

    }


    /* =================================================
       MOVIES PAGE
       ================================================= */

    const movieContainer =
        document.getElementById("allMovies");


    if (movieContainer && typeof movies !== "undefined") {

        initializeMoviesPage();

    }


    /* =================================================
       WATCH PAGE
       ================================================= */

    initializeWatchPage();


    /* =================================================
       IMAGE ERROR HANDLING
       ================================================= */

    const images =
        document.querySelectorAll("img");

    images.forEach(image => {

        image.addEventListener("error", () => {

            image.style.display = "none";

        });

    });

});


/* =====================================================
   MOVIES PAGE
   ===================================================== */

function initializeMoviesPage() {

    const searchInput =
        document.getElementById("movieSearch");

    const searchButton =
        document.getElementById("searchMovieBtn");

    const filterButtons =
        document.querySelectorAll(".filter");

    const movieCount =
        document.getElementById("movieCount");

    let selectedGenre = "All";


    /* ================= DISPLAY MOVIES ================= */

    function displayMovies(movieList) {

        const container =
            document.getElementById("allMovies");

        if (!container) return;

        container.innerHTML = "";


        if (movieList.length === 0) {

            container.innerHTML = `
                <div class="no-movies">
                    <h2>No movies found</h2>
                    <p>Try another title or genre.</p>
                </div>
            `;

            if (movieCount) {
                movieCount.textContent = "0 Movies";
            }

            return;
        }


        movieList.forEach(movie => {

            const card =
                document.createElement("article");

            card.className = "movie-card";

            card.dataset.id = movie.id;


            card.innerHTML = `

                <div class="poster">

                    <img
                        src="${movie.poster}"
                        alt="${movie.title}"
                        loading="lazy"
                    >

                    <div class="poster-placeholder">
                        MOVIE
                    </div>

                    <div class="play-overlay">
                        ▶
                    </div>

                </div>

                <h3>
                    ${movie.title}
                </h3>

                <p>
                    ${movie.year} • ${movie.genres[0]}
                </p>

            `;


            /* MOVIE CLICK */

            card.addEventListener("click", () => {

                window.location.href =
                    "movie.html?id=" + movie.id;

            });


            container.appendChild(card);

        });


        if (movieCount) {

            movieCount.textContent =
                `${movieList.length} Movies`;

        }

    }


    /* ================= FILTER ================= */

    function filterMovies() {

        const searchTerm =
            searchInput
                ? searchInput.value
                    .trim()
                    .toLowerCase()
                : "";


        const filtered =
            movies.filter(movie => {

                const matchesSearch =
                    movie.title
                        .toLowerCase()
                        .includes(searchTerm);


                const matchesGenre =
                    selectedGenre === "All" ||
                    movie.genres.some(
                        genre =>
                            genre.toLowerCase() ===
                            selectedGenre.toLowerCase()
                    );


                return matchesSearch &&
                       matchesGenre;

            });


        displayMovies(filtered);

    }


    /* ================= SEARCH ================= */

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            filterMovies
        );

    }


    if (searchButton) {

        searchButton.addEventListener(
            "click",
            filterMovies
        );

    }


    /* ================= GENRE BUTTONS ================= */

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => {

                btn.classList.remove("active");

            });


            button.classList.add("active");


            selectedGenre =
                button.textContent.trim();


            filterMovies();

        });

    });


    /* ================= URL GENRE ================= */

    const params =
        new URLSearchParams(window.location.search);

    const urlGenre =
        params.get("genre");


    if (urlGenre) {

        selectedGenre =
            urlGenre.replace("-", " ");


        filterButtons.forEach(button => {

            if (
                button.textContent
                    .trim()
                    .toLowerCase() ===
                selectedGenre.toLowerCase()
            ) {

                button.classList.remove("active");

                button.classList.add("active");

            }

        });

    }


    /* INITIAL LOAD */

    filterMovies();

}


/* =====================================================
   MOVIE DETAILS PAGE
   ===================================================== */

function getMovieFromURL() {

    if (typeof movies === "undefined") {
        return null;
    }


    const params =
        new URLSearchParams(window.location.search);

    const id =
        Number(params.get("id"));


    return movies.find(
        movie => movie.id === id
    );

}


function watchMovie() {

    const movie =
        getMovieFromURL();


    if (!movie) {

        window.location.href =
            "movies.html";

        return;

    }


    window.location.href =
        "watch.html?id=" + movie.id;

}


function addToList() {

    alert(
        "Movie added to My List ❤️"
    );

}


/* =====================================================
   WATCH PAGE
   ===================================================== */

function initializeWatchPage() {

    const moviePlayer =
        document.getElementById("moviePlayer");

    const bigPlayButton =
        document.getElementById("bigPlayButton");


    if (!moviePlayer) return;


    /* ================= PLAY BUTTON ================= */

    if (bigPlayButton) {

        bigPlayButton.addEventListener(
            "click",
            () => {

                moviePlayer.play();

            }
        );

    }


    moviePlayer.addEventListener(
        "play",
        () => {

            const player =
                document.querySelector(
                    ".video-player"
                );

            if (player) {

                player.classList.add(
                    "playing"
                );

            }

        }
    );


    moviePlayer.addEventListener(
        "pause",
        () => {

            const player =
                document.querySelector(
                    ".video-player"
                );

            if (player) {

                player.classList.remove(
                    "playing"
                );

            }

        }
    );


    /* ================= FULLSCREEN ================= */

    const fullscreenButton =
        document.getElementById(
            "fullscreenButton"
        );


    if (fullscreenButton) {

        fullscreenButton.addEventListener(
            "click",
            () => {

                if (
                    moviePlayer.requestFullscreen
                ) {

                    moviePlayer.requestFullscreen();

                }

            }
        );

    }


    /* ================= LIKE ================= */

    const likeButton =
        document.getElementById("likeButton");


    if (likeButton) {

        likeButton.addEventListener(
            "click",
            () => {

                likeButton.textContent =
                    "♥ Liked";

                likeButton.style.color =
                    "#e50914";

            }
        );

    }


    /* ================= SHARE ================= */

    const shareButton =
        document.getElementById("shareButton");


    if (shareButton) {

        shareButton.addEventListener(
            "click",
            async () => {

                try {

                    await navigator.share({

                        title:
                            "Watch on Rishiflix",

                        text:
                            "Check out this movie on Rishiflix!",

                        url:
                            window.location.href

                    });

                } catch {

                    try {

                        await navigator.clipboard
                            .writeText(
                                window.location.href
                            );

                        shareButton.textContent =
                            "✓ Link Copied";

                    } catch {

                        shareButton.textContent =
                            "✓ Shared";

                    }

                }

            }
        );

    }

}
/* =====================================================
   DYNAMIC MOVIE DETAILS
   ===================================================== */

function initializeMovieDetails() {

    if (typeof movies === "undefined") return;

    const movie = getMovieFromURL();

    if (!movie) {

        window.location.href = "movies.html";

        return;

    }


    /* ================= TITLE ================= */

    const title =
        document.querySelector(".movie-content h1");

    if (title) {
        title.textContent = movie.title;
    }


    /* ================= DESCRIPTION ================= */

    const description =
        document.querySelector(".movie-description");

    if (description) {
        description.textContent =
            movie.description;
    }


    /* ================= META ================= */

    const meta =
        document.querySelector(".movie-meta");

    if (meta) {

        meta.innerHTML = `
            <span class="rating">
                ⭐ ${movie.rating}
            </span>

            <span>
                ${movie.year}
            </span>

            <span>
                ${movie.duration}
            </span>

            <span>
                ${movie.age}
            </span>
        `;

    }


    /* ================= GENRES ================= */

    const genres =
        document.querySelector(".movie-genres");

    if (genres) {

        genres.innerHTML =
            movie.genres
                .map(
                    genre =>
                        `<span>${genre}</span>`
                )
                .join("");

    }


    /* ================= POSTER ================= */

    const poster =
        document.querySelector(".movie-poster");

    if (poster && movie.poster) {

        poster.innerHTML = `
            <img
                src="${movie.poster}"
                alt="${movie.title} poster"
            >
        `;

    }


    /* ================= BACKDROP ================= */

    const backdrop =
        document.querySelector(".movie-backdrop");

    if (backdrop && movie.backdrop) {

        backdrop.innerHTML = `
            <img
                src="${movie.backdrop}"
                alt=""
            >
        `;

    }


    /* ================= PAGE TITLE ================= */

    document.title =
        `${movie.title} | Rishiflix`;

}


/* =====================================================
   START MOVIE DETAILS
   ===================================================== */

if (
    document.querySelector(".movie-details")
) {

    initializeMovieDetails();

}
/* =====================================================
   DYNAMIC WATCH PAGE
   ===================================================== */

function initializeDynamicWatchPage() {

    if (typeof movies === "undefined") return;

    const movie = getMovieFromURL();

    if (!movie) {
        window.location.href = "movies.html";
        return;
    }


    /* TITLE */

    const title =
        document.querySelector(".watch-title-row h1");

    if (title) {
        title.textContent = movie.title;
    }


    /* META */

    const meta =
        document.querySelector(".watch-meta");

    if (meta) {

        meta.innerHTML = `
            <span class="rating">⭐ ${movie.rating}</span>
            <span>${movie.year}</span>
            <span>${movie.duration}</span>
            <span>${movie.age}</span>
            <span>HD</span>
        `;

    }


    /* GENRES */

    const genres =
        document.querySelector(".watch-genres");

    if (genres) {

        genres.innerHTML =
            movie.genres
                .map(
                    genre => `<span>${genre}</span>`
                )
                .join("");

    }


    /* DESCRIPTION */

    const description =
        document.querySelector(".watch-description");

    if (description) {

        description.textContent =
            movie.description;

    }


    /* VIDEO */

    const video =
        document.getElementById("moviePlayer");

    if (video && movie.video) {

        video.src = movie.video;

        video.load();

    }


    /* PAGE TITLE */

    document.title =
        `Watching ${movie.title} | Rishiflix`;

}


/* START */

if (
    document.querySelector(".watch-page")
) {

    initializeDynamicWatchPage();

}