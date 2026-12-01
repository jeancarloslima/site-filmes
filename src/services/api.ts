import axios from "axios";
const api = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${VITE_TMDB_TOKEN}`
    }
})