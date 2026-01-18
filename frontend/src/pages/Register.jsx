import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import publicApi from "../services/apij";
import '../styles/Register.css'

function Register(){
    const navigate = useNavigate()
    const [credentials, setcredentials] = useState({
        username:"",
        password:"",
        password2:"",
        
    })
    const [loading, setloading] = useState(false)
    const [error, seterror] = useState("")
    const handleChange = (e)=>{
        const { name, value } = e.target
        setcredentials(prev=>({
            ...prev,
            [name]:value
        }))

    }
   
    const sendData = async (e)=>{
        e.preventDefault()
        setloading(true)
        try {
            const data = await publicApi.post("auth/register/", credentials)
            navigate('/login')
            
        } catch (error) {
            seterror("registration failed")
        }
        
        
    }
    return(
        <>
            <div className="error">
                {error && <h1> {error}</h1>}
            </div>
            <div>
                <h1>REGISTER NOW</h1>
            </div>
            <div>
                <form onSubmit={sendData}>
                    <input 
                    type="text"
                    placeholder="Enter your username"
                    disabled={loading}
                    required
                    name="username"
                    onChange={handleChange}
                    value={credentials.username} />
                    <input 
                    type="text"
                    placeholder="Enter your password"
                    disabled={loading}
                    required
                    name="password"
                    onChange={handleChange}
                    value={credentials.password} />
                    <input 
                    type="text"
                    placeholder="confirm your password"
                    disabled={loading}
                    required
                    name="password2"
                    onChange={handleChange}
                    value={credentials.password2} />
                    <button
                    type="submit"
                    disabled={loading}>REGISTER</button>
                </form>
            </div>
        </>
    )
} 
export default Register

