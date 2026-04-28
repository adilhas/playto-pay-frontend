import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../services/auth";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Login = () => {
  const [username, setUsername] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("access");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleLogin = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await loginUser(username, password);

      localStorage.setItem("access", data.access);

      navigate("/dashboard");
    } catch (err: unknown) {
      console.log(err);
      setError("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-gray-100 to-gray-200">
      {/* Glass Card */}
      <Card className="w-full max-w-sm bg-linear-to-br from-indigo-300 via-blue-500 to-purple-500 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl">
        <CardContent className="space-y-5 p-8 text-white">
          {/* Title */}
          <div className="text-center">
            <h2 className="text-2xl font-bold tracking-tight">Welcome Back</h2>
            <p className="text-sm text-white/70">Login to your dashboard</p>
          </div>

          {/* Inputs */}
          <div className="space-y-3">
            <Input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
            />

            <Input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="bg-white/20 border-white/30 text-white placeholder:text-white/60"
            />
          </div>

          {/* Error */}
          {error && <p className="text-sm text-red-300 text-center">{error}</p>}

          {/* Button */}
          <Button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-white text-indigo-600 hover:bg-gray-100 font-semibold"
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;
