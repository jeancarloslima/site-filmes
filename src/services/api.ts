import axios from "axios";

const api = axios.create({
    baseURL: "https://api.themoviedb.org/3",
    headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${import.meta.env.TMDB_BEARER_TOKEN}`
    }
})