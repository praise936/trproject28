import Login from "./pages/Login";
import Register from "./pages/Register";
import Landing from "./pages/landing";
import Profile from "./pages/profile";

import { BrowserRouter as Router,Routes,Route } from "react-router-dom";

function App() {
  return(
    <>
      <Router>
        <Routes>
          <Route path='' element={<Landing />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>

      </Router>
    </>

  )
  
  
  
}
export default App