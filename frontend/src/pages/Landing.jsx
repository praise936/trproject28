import { useNavigate } from "react-router-dom"

function Landing() {
    const navigate = useNavigate()
    return(
        <>
            <div>
                <h1>welcome to BLOGGERS website</h1>
                <div>
                    
                    <h1><button onClick={() => navigate('/login')}>login now</button></h1>
                </div>
                <div>
                    <h3>dont have account</h3>
                    <button onClick={()=>navigate('/register')}>Register</button>
                </div>
            </div>
        </>
    )
}
export default Landing