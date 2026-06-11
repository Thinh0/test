"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import {login} from "@/services/auth";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");

  const [password, setPassword] = useState("");

  async function handleLogin() {
    // ask the backend for a jwt using the entered credentials
    const success = await login(username, password);

    if (!success) {
      alert("Invalid credentials");

      return;
    }

    // after login, send the user to the protected dashboard
    router.push("/dashboard");
  }

  return (
    <div style={{padding: "40px",}}>
      <h1>Login</h1>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) =>
          setUsername(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) =>
          setPassword(
            e.target.value
          )
        }
      />

      <br />
      <br />

      <button
        onClick={
          handleLogin
        }
      >
        Login
      </button>
    </div>
  );
}
