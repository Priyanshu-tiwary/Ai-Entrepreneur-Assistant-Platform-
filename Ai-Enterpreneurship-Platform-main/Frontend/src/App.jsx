import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./Pages/HomePage"
import LoginPage from "./Pages/LoginPage";

function App() {

  return (
    <Router>
      <Routes>
          <Route path="/" element={<HomePage />}/>
      </Routes>
    </Router>
  )
}

export default App
