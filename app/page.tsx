"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { authenticate } from "./services/api";
import { Card } from "./components/Card";
import { Input } from "./components/Input";
import { Button } from "./components/Button";

export default function LoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");
    const success = await authenticate(username, password);
    if (success) {
      router.push("/Upload");
    } else {
      setError("Invalid credentials");
    }
  };

  return (
    <div className="centered">
      <Card>
        <h1>Nayax DEX Login</h1>

        {error && <div className="error">{error}</div>}

        <Input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <Input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <Button onClick={handleLogin}>Login</Button>
      </Card>
    </div>
  );
}
