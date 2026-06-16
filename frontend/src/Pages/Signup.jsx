import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async () => {
    if (!user.name || !user.email || !user.password) {
      alert("Please fill all fields");
      return;
    }
    try {
      const response = await fetch("http://127.0.0.1:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const data = await response.json();

      console.log(data);

      if (data.message === "Signup Successful") {
        alert("Signup Successful");

        navigate("/");
      } else if (data.message === "Account already exists") {
        alert("Account already exists. Please Login.");
        navigate("/", {
          state: {
            email: user.email,
          },
        });
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.log(error);

      alert("Server Error");
    }
  };

  return (
    <div>
      <h1>Signup</h1>

      <input
        type="text"
        name="name"
        value={user.name}
        placeholder="Name"
        onChange={handleChange}
      />

      <input
        type="email"
        name="email"
        value={user.email}
        placeholder="Email"
        onChange={handleChange}
      />

      <input
        type="password"
        name="password"
        value={user.password}
        placeholder="Password"
        onChange={handleChange}
      />

      <button onClick={handleSignup}>Signup</button>
    </div>
  );
}

export default Signup;
