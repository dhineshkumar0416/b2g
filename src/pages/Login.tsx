import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock login — store role from localStorage or default
    const storedRole = localStorage.getItem("wb_role") || "job-seeker";
    localStorage.setItem("wb_logged_in", "true");
    localStorage.setItem("wb_email", email);
    if (!localStorage.getItem("wb_role")) {
      localStorage.setItem("wb_role", storedRole);
    }
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg-subtle px-4">
      <div className="w-full max-w-md bg-card rounded-xl border border-border p-8 card-elevated">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">A</span>
          </div>
          <span className="font-display font-bold text-lg text-foreground">Ariseon AI</span>
        </Link>

        <h1 className="font-display text-2xl font-bold text-center text-foreground mb-2">Welcome Back</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Sign in to your account</p>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <Button type="submit" className="w-full">Sign In</Button>
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          Don't have an account?{" "}
          <Link to="/register" className="text-primary font-medium hover:underline">Register</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
