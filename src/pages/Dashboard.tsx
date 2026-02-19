import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  Brain,
  Briefcase,
  Code,
  Heart,
  Accessibility,
  GraduationCap,
  LogOut,
  BarChart3,
  TrendingUp,
  FileText,
  Users,
  Home,
  Star,
} from "lucide-react";

const roleDashboards: Record<string, { title: string; cards: { icon: any; title: string; desc: string; action?: string }[] }> = {
  "job-seeker": {
    title: "Job Seeker Dashboard",
    cards: [
      { icon: Brain, title: "AI Skill Assessment", desc: "Analyze your skills and get career recommendations", action: "/ai-tools" },
      { icon: Briefcase, title: "Recommended Jobs", desc: "12 new jobs match your profile today" },
      { icon: TrendingUp, title: "Skill Gap Analysis", desc: "3 skills recommended to boost your profile" },
      { icon: FileText, title: "Applications", desc: "You've applied to 5 positions this week" },
    ],
  },
  freelancer: {
    title: "Freelancer Dashboard",
    cards: [
      { icon: Code, title: "Create Service", desc: "List your skills and set your rates" },
      { icon: Brain, title: "AI Proposal Generator", desc: "Generate winning proposals with AI", action: "/ai-tools" },
      { icon: BarChart3, title: "Earnings Overview", desc: "$2,450 earned this month" },
      { icon: Users, title: "Client Match", desc: "8 potential clients looking for your skills" },
    ],
  },
  "women-returner": {
    title: "Women Returnship Dashboard",
    cards: [
      { icon: Heart, title: "Flexible Jobs", desc: "24 flexible and remote positions available" },
      { icon: Brain, title: "AI Career Restart Plan", desc: "Get a personalized restart strategy", action: "/ai-tools" },
      { icon: TrendingUp, title: "Reskilling Suggestions", desc: "Top 3 courses to refresh your skills" },
      { icon: Home, title: "Work From Home", desc: "18 remote-friendly opportunities" },
    ],
  },
  "differently-abled": {
    title: "Inclusive Employment Dashboard",
    cards: [
      { icon: Accessibility, title: "Accessibility Job Filter", desc: "Jobs from inclusive employers" },
      { icon: Home, title: "Remote Job Options", desc: "15 fully remote positions available" },
      { icon: Star, title: "Inclusive Employers", desc: "Verified inclusive employers badge" },
      { icon: Brain, title: "AI Skill Assessment", desc: "Discover your strengths with AI", action: "/ai-tools" },
    ],
  },
  student: {
    title: "Internship Dashboard",
    cards: [
      { icon: GraduationCap, title: "Available Internships", desc: "32 internships match your profile" },
      { icon: TrendingUp, title: "Skill Match", desc: "78% match with top internships" },
      { icon: FileText, title: "Resume Builder", desc: "AI-powered resume builder" },
      { icon: Brain, title: "AI Skill Assessment", desc: "Evaluate your readiness", action: "/ai-tools" },
    ],
  },
  employer: {
    title: "Employer Dashboard",
    cards: [
      { icon: Briefcase, title: "Post a Job", desc: "Create a new job listing" },
      { icon: Users, title: "Candidates", desc: "45 qualified candidates available" },
      { icon: BarChart3, title: "Hiring Analytics", desc: "View your hiring pipeline metrics" },
      { icon: Star, title: "Inclusive Badge", desc: "Get certified as an inclusive employer" },
    ],
  },
};

const Dashboard = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("job-seeker");
  const [name, setName] = useState("User");

  useEffect(() => {
    const loggedIn = localStorage.getItem("wb_logged_in");
    if (!loggedIn) {
      navigate("/login");
      return;
    }
    setRole(localStorage.getItem("wb_role") || "job-seeker");
    setName(localStorage.getItem("wb_name") || "User");
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("wb_logged_in");
    navigate("/");
  };

  const dashboard = roleDashboards[role] || roleDashboards["job-seeker"];

  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="border-b border-border bg-card px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">A</span>
          </div>
          <span className="font-display font-bold text-foreground">Ariseon AI</span>
        </Link>
        <div className="flex items-center gap-3">
          <Link to="/impact"><Button variant="outline" size="sm">Impact</Button></Link>
          <Link to="/ai-tools"><Button variant="outline" size="sm">AI Tools</Button></Link>
          {role === "employer" && <Link to="/admin"><Button variant="outline" size="sm">Admin</Button></Link>}
          <Button variant="ghost" size="sm" onClick={handleLogout}><LogOut size={16} /></Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="font-display text-2xl font-bold text-foreground">Welcome back, {name}!</h1>
          <p className="text-muted-foreground text-sm mt-1">{dashboard.title}</p>
        </div>

        {/* Profile completion */}
        <div className="bg-card rounded-xl border border-border p-5 mb-6 card-elevated">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">Profile Completion</span>
            <span className="text-sm font-semibold text-primary">65%</span>
          </div>
          <Progress value={65} className="h-2" />
        </div>

        {/* Role-specific cards */}
        <div className="grid sm:grid-cols-2 gap-4">
          {dashboard.cards.map((card) => (
            <div
              key={card.title}
              className="bg-card rounded-xl border border-border p-5 card-elevated cursor-pointer"
              onClick={() => card.action && navigate(card.action)}
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg gradient-bg flex items-center justify-center shrink-0">
                  <card.icon size={18} className="text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground text-sm">{card.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{card.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
