const TMDB_API_KEY = "31418eece64c71d15a92bfdef046972a";

const TMDB_BASE_URL = "https://api.themoviedb.org/3";

const TMDB_IMAGE_URL = "https://image.tmdb.org/t/p/w500";
const TMDB_BACKDROP_URL = "https://image.tmdb.org/t/p/original";

async function testTMDB() {
    try {
        const response = await fetch(
            `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_API_KEY}&language=en-US&page=1`
        );

        const data = await response.json();

        console.log("TMDB DATA:", data);
        console.log("MOVIES:", data.results);
    } catch (error) {
        console.error("TMDB ERROR:", error);
    }
}

testTMDB();
