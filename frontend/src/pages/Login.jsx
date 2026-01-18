import { useNavigate } from "react-router-dom";
import publicApi from "../services/apij";
import { useState } from "react";
import '../styles/login.css'

function Login() {
    const navigate = useNavigate();
    const [credentials, setCredentials] = useState({
        username: "",
        password: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const { data } = await publicApi.post("auth/login/", credentials);

            localStorage.setItem("access_token", data.access);
            localStorage.setItem("refresh_token", data.refresh);

            navigate("/profile");
        } catch (err) {
            setError("Login failed. Check username or password.");
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCredentials((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    return (
        <>
            <h1>login to view posts</h1>

            <form className="loginform" onSubmit={handleSubmit}>

                <div className="div1">
                    <input
                        className="username"
                        type="text"
                        name="username"
                        
                        value={credentials.username}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <label >username</label>

                </div>
                <div className="div2">
                    <input
                        type="text"
                        name="password"
                        
                        value={credentials.password}
                        onChange={handleChange}
                        disabled={loading}
                        required
                    />
                    <label >password</label>

                </div>
                
                <button className="bt" type="submit" disabled={loading}>
                    Login
                </button>
                {error && <p>{error}</p>}
            </form>

        
        </>
        
    );
}

export default Login;
