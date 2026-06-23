import axios from "axios";

const API_URL = "http://localhost:9093/api/v1/auth";

export const registerUser = (user) => {
    return await axios.post(
        `${API_URL}/register`,
        user
    );
};

export const loginUser = (credentials) => {
    return await axios.post(
        `${API_URL}/login`,
        credentials
    );
};

//Fetch example
const response = await fetch(
    "http://localhost:9093/api/v1/auth/login",
    {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(credentials)
    }
);

const data = await response.json();