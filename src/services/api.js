import axios from "axios";

// Create an instance of axios with a base URL
// This way, we don't have type the full URL every time we make a request

const api = axios.create({
    baseURL : 'http://localhost:8080/api' // Our Spring Boot b.e. URL



})

export default api;