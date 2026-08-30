import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import HealthProfile from "./pages/HealthProfile";
import FoodDiary from "./pages/FoodDiary";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/health-profile" element={<HealthProfile />} />
        <Route path="/food-diary" element={<FoodDiary />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;