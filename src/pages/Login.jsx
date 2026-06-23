import { useState } from "react";
import { loginUser } from "../services/authService";
import { Link } from "react-router-dom";


function Login() {

    const [credentials, setCredentials] = useState({
        email: "",
        password: ""
    });

    const handleChange = (event) => {

        setCredentials({
            ...credentials,
            [event.target.name]: event.target.value
        })

    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await loginUser(credentials);

            localStorage.setItem(
                "token",
                response.data.token
            );

            alert("Login Success !");

        } catch (error) {
            console.log("Invalid Credentials !");
            
        }
    }

    return (
        <div>
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>

                <input 
                   name="email" 
                   placeholder="User Name"
                   onChange={handleChange}/>

                <input 
                    type="password" 
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}/>

                <button type="submit">
                    Login
                </button>
            </form>
            <p>
                Don't have an account?{" "}
                <Link to="/register">Register Here</Link>
            </p>
        </div>
    )
}

export default Login;