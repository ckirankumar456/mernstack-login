import "./App.css";
import { Routes, Route } from "react-router-dom";
import Register from "./Components/Register";
import Login from "./Components/Login";
import Welcom from "./Components/Welcom";
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="welcom" element={<Welcom />} />
      </Routes>
    </div>
  );
}

export default App;
