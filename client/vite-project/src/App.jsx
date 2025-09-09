import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Login from "./components/Login";
import Rider from "./components/Rider";
import Owner from "./components/Owner";
import Signup from "./components/Signup";
import Payment from "./components/Payment";
import Navbar from "./components/Navbar";

function App() {
  // const user_id = localStorage.getItem("id");
  // const user_role = localStorage.getItem("role");
  // const isLoggedIn = localStorage.getItem("isLoggedIn");
  return (
    <div>
      <Router classname="w-screen h-screen">
        {localStorage.getItem("isLoggedIn") && <Navbar />}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/rider" element={<Rider />} />
          <Route path="/owner" element={<Owner />} />

          {/* {localStorage.getItem("isLoggedIn") && (
          <>
            {localStorage.getItem("role") === "rider" && (
            )}
            {localStorage.getItem("role") === "owner" && (
            )}
          </>
        )} */}

          <Route path="/" element={<Home/>} />
        </Routes>
      </Router>
    </div>
  );
}

export default App;
