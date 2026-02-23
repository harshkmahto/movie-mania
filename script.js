const movieContainer = document.querySelector(".movies");
const topbtn = document.querySelector(".top");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector("#searchBtn");
const spinner = document.getElementById("spinner");
const filterBtn = document.getElementById("filterBtn");
const filterMenu = document.getElementById("filterMenu");
const filterItems = document.querySelectorAll(".filter-menu p");
const mostRatingBtn = document.querySelector("#rated");

let currentPage = 1;
let currentCategory = "popular";
let isLoading = false;

/* =========================
   SCROLL TO TOP BUTTON
========================= */

window.addEventListener("scroll", () => {
    if (window.scrollY > 200) {
        topbtn.classList.add("active");
    } else {
        topbtn.classList.remove ("active");
    }

    // Infinite Scroll
    if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 200) {
        currentPage++;
        fetchMovies();
    }
});

topbtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

/* =========================
   MAIN FETCH FUNCTION
========================= */

const fetchMovies = async () => {

    if (isLoading) return;

    isLoading = true;
    spinner.style.display = "block";

    let url = "";

    if (currentCategory === "popular") {
        url = `https://api.themoviedb.org/3/movie/popular?page=${currentPage}`;
    } 
    else if (currentCategory === "top_rated") {
    url = `https://api.themoviedb.org/3/movie/top_rated?page=${currentPage}`;
    }
    else if (currentCategory === "bollywood") {
        url = `https://api.themoviedb.org/3/search/movie?query=bollywood&page=${currentPage}`;
    } 
    else if (currentCategory === "hollywood") {
        url = `https://api.themoviedb.org/3/search/movie?query=hollywood&page=${currentPage}`;
    } 
    else if (currentCategory === "anime") {
        url = `https://api.themoviedb.org/3/search/movie?query=anime&page=${currentPage}`;
    } 
    else {
        url = `https://api.themoviedb.org/3/search/movie?query=${currentCategory}&page=${currentPage}`;
    }

    try {
        const response = await fetch(url, {
            headers: {
                "Authorization": "Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyYjBmZjM2MTE1Y2Y5ZTM2ODJmY2Y0YzdkNjI4MmNjNiIsIm5iZiI6MTc3MTc5NzYyNy42NzcsInN1YiI6IjY5OWI3YzdiYjFlNjM1NWY4MmIyOTA2MyIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.Kj9KMDomJ-J5m3JfdJyo3TO2tUGLmmD5dSjUVKi3kjw",
                "accept": "application/json"
            }
        });

        const data = await response.json();

        displayMovies(data.results);

    } catch (error) {
        console.log(error);
    }

    spinner.style.display = "none";
    isLoading = false;
};

/* =========================
   DISPLAY MOVIES
========================= */

const displayMovies = (movies) => {

    if (!movies) return;

    movies.forEach(movie => {

        const div = document.createElement("div");
        div.classList.add("movie");

        div.innerHTML = `
            <img src="https://image.tmdb.org/t/p/w300${movie.poster_path}">
            <h3>${movie.title}</h3>
            <div class="rat">
                <p>⭐ ${movie.vote_average}</p>
                <p>🌍 ${movie.original_language}</p>
            </div>
            <p>📅 ${movie.release_date}</p>
        `;

        movieContainer.appendChild(div);
    });
};

/* =========================
   SEARCH
========================= */

searchBtn.addEventListener("click", () => {
    const query = searchInput.value.trim();

    if (query !== "") {
        currentCategory = query;
        currentPage = 1;
        movieContainer.innerHTML = "";
        fetchMovies();
    }
});

searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        searchBtn.click();
    }
});

/* =========================
   FILTER MENU
========================= */

filterBtn.addEventListener("click", () => {
    filterMenu.style.display =
        filterMenu.style.display === "flex" ? "none" : "flex";
});

mostRatingBtn.addEventListener("click", () => {
    currentCategory = "top_rated";
    currentPage = 1;
    movieContainer.innerHTML = "";
    fetchMovies();
});

filterItems.forEach(item => {

    item.addEventListener("click", () => {

        const type = item.getAttribute("data-type");

        currentCategory = type;
        currentPage = 1;
        movieContainer.innerHTML = "";

        fetchMovies();

        filterMenu.style.display = "none";
    });
});

/* =========================
   INITIAL LOAD
========================= */

fetchMovies();