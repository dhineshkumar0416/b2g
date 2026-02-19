import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const roles = [
  { id: "job-seeker", label: "Job Seeker", emoji: "💼" },
  { id: "freelancer", label: "Freelancer", emoji: "💻" },
  { id: "student", label: "Student / Intern", emoji: "🎓" },
  { id: "employer", label: "Employer", emoji: "🏢" },
  { id: "women-returner", label: "Women Returner", emoji: "💪" },
  { id: "differently-abled", label: "Differently-Abled", emoji: "♿" },
];

const Register = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [selectedRole, setSelectedRole] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedRole) return;
    localStorage.setItem("wb_logged_in", "true");
    localStorage.setItem("wb_email", email);
    localStorage.setItem("wb_name", name);
    localStorage.setItem("wb_role", selectedRole);
    navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex items-center justify-center gradient-bg-subtle px-4 py-12">
      <div className="w-full max-w-lg bg-card rounded-xl border border-border p-8 card-elevated">
        <Link to="/" className="flex items-center gap-2 justify-center mb-8">
          <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">A</span>
          </div>
          <span className="font-display font-bold text-lg text-foreground">Ariseon AI</span>
        </Link>

        <h1 className="font-display text-2xl font-bold text-center text-foreground mb-2">Create Account</h1>
        <p className="text-sm text-muted-foreground text-center mb-6">Join the inclusive employment revolution</p>

        <form onSubmit={handleRegister} className="space-y-4">
          <div>
            <Label htmlFor="name">Full Name</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} required placeholder="Your Name" />
          </div>
          <div>
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="you@example.com" />
          </div>
          <div>
            <Label htmlFor="password">Password</Label>
            <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required placeholder="••••••••" />
          </div>

          <div>
            <Label>Select Your Role</Label>
            <div className="grid grid-cols-2 gap-2 mt-2">
              {roles.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setSelectedRole(r.id)}
                  className={`p-3 rounded-lg border text-sm text-left transition-all ${
                    selectedRole === r.id
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50"
                  }`}
                >
                  <span className="mr-2">{r.emoji}</span>
                  {r.label}
                </button>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={!selectedRole}>
            Create Account
          </Button>
        </form>

        <p className="text-sm text-muted-foreground text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-primary font-medium hover:underline">Sign In</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
