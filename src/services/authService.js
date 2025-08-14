import api from "./api";

// Function to handle user registration
const register = (userData) => {

    // userData will be an object like { username, email, password }
    return api.post('/auth/register', userData);
}

const login = (credentials) =>{

    // credentials will be an object like { username, password }
    return api.post('/auth/login', credentials)
}

export const authService = {
    register,
    login
};