import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const [username, setUserName] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const HandlerSubmit = (e) => {
    e.preventDefault();
    fetch("http://localhost:8900/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    })
      .then((res) => res.json())
      .then((user) => {
        setMessage(user.message);
        if (user.token) {
          localStorage.setItem("token", user.token);
        }
      });
    navigate("/login");
  };
  return (
    <>
      <h2>Register Page</h2>
      <form onSubmit={HandlerSubmit}>
        <input
          type="text"
          placeholder="Enter User Name"
          required
          value={username}
          onChange={(e) => setUserName(e.target.value)}
        />
        <br />
        <input
          type="password"
          placeholder="Enter Password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <br />
        <button type="submit">Register</button>
      </form>
      <p>{message}</p>
    </>
  );
}

export default Register;
