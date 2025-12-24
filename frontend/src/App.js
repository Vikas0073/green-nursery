import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Navbar from "./components/Navbar"; 
import Register from "./pages/Register";
import AddPlant from "./pages/AddPlant";
import Admin from "./pages/Admin";

function App() {
  return (
    <BrowserRouter>
         <Navbar /> 
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
    <Route path="/admin" element={<Admin />} />
<Route path="/add-plant" element={<AddPlant />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
