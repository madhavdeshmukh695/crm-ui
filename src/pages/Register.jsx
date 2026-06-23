import { useState } from "react";
import { registerUser } from "../services/authService";
import { Link } from 'react-router-dom'

function Register() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: ""
    });

    const handleChange = (e) => {
       setFormData({
        ...formData,
        [e.target.name]: e.target.value
       }) ;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await registerUser(formData);
            console.log("response is :"+ response);
            
            alert(response.data.message);
        } catch (error) {
            console.log("Registration Failed!");
            
        }
    };

    return (
        <div>
            <h2>Register</h2>
            <form onSubmit={handleSubmit}>
                <input 
                    name="firstName"
                    placeholder="First Name"
                    onChange={handleChange}
                />

                <input 
                    name= "lastName"
                    placeholder="Last Name"
                    onChange={handleChange}
                 />

                 <input 
                    name = "Email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input 
                    type="password"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button type="submit"> Register </button>
            </form>
            <p>
                Already User ?{" "}
                <Link to="/login"> Login Here </Link>
            </p>
        </div>
    );
}
export default Register;