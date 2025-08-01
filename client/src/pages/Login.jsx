import React, { useState } from "react";
import client from "../api/client";

const Login = ({ onLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e) => {
    e.preventDefault();
    const res = await client.post("/auth/login", { email, password });
    localStorage.setItem("token", res.data.token);
    onLogin(res.data.user);
  };

  return (
    <form onSubmit={submit} className="max-w-sm p-4 border rounded">
      <h2 className="text-xl mb-2">Login</h2>
      <div>
        <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} required className="block w-full mb-2 p-2 border" />
      </div>
      <div>
        <input placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="block w-full mb-2 p-2 border" />
      </div>
      <button className="bg-blue-600 text-white px-4 py-2 rounded">Login</button>
    </form>
  );
};

export default Login;
