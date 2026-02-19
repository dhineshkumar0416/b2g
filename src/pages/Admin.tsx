import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";
import { Plus, CheckCircle, BarChart3, Briefcase } from "lucide-react";

const mockJobs = [
  { id: 1, title: "Senior React Developer", company: "TechCorp", status: "Active", applicants: 24 },
  { id: 2, title: "Data Analyst", company: "FinanceHub", status: "Active", applicants: 18 },
  { id: 3, title: "UX Designer Intern", company: "DesignStudio", status: "Pending", applicants: 12 },
];

const Admin = () => {
  const [tab, setTab] = useState<"jobs" | "analytics">("jobs");
  const [showAddJob, setShowAddJob] = useState(false);

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-xs">W</span>
          </div>
          <span className="font-display font-bold text-foreground">Admin Panel</span>
        </Link>
        <Link to="/dashboard"><Button variant="outline" size="sm">Dashboard</Button></Link>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          <Button variant={tab === "jobs" ? "default" : "outline"} onClick={() => setTab("jobs")} className="gap-2">
            <Briefcase size={16} /> Manage Jobs
          </Button>
          <Button variant={tab === "analytics" ? "default" : "outline"} onClick={() => setTab("analytics")} className="gap-2">
            <BarChart3 size={16} /> Analytics
          </Button>
        </div>

        {tab === "jobs" && (
          <div>
            <div className="flex justify-between items-center mb-4">
              <h2 className="font-display text-xl font-bold text-foreground">Job Listings</h2>
              <Button onClick={() => setShowAddJob(!showAddJob)} className="gap-2"><Plus size={16} /> Add Job</Button>
            </div>

            {showAddJob && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} className="bg-card rounded-xl border border-border p-6 mb-4 card-elevated space-y-3">
                <div className="grid sm:grid-cols-2 gap-3">
                  <div><Label>Job Title</Label><Input placeholder="e.g., Software Engineer" /></div>
                  <div><Label>Company</Label><Input placeholder="e.g., TechCorp" /></div>
                </div>
                <div><Label>Description</Label><Textarea placeholder="Job description..." /></div>
                <Button>Publish Job</Button>
              </motion.div>
            )}

            <div className="space-y-3">
              {mockJobs.map((job) => (
                <div key={job.id} className="bg-card rounded-xl border border-border p-4 flex items-center justify-between card-elevated">
                  <div>
                    <p className="font-semibold text-sm text-foreground">{job.title}</p>
                    <p className="text-xs text-muted-foreground">{job.company} · {job.applicants} applicants</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-1 rounded-full ${job.status === "Active" ? "bg-secondary/10 text-secondary" : "bg-warning/10 text-warning"}`}>
                      {job.status}
                    </span>
                    {job.status === "Pending" && <Button size="sm" variant="outline"><CheckCircle size={14} className="mr-1" /> Approve</Button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "analytics" && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "Total Users", value: "28,450" },
              { label: "Jobs Posted", value: "1,240" },
              { label: "Internships", value: "380" },
              { label: "AI Assessments", value: "15,600" },
            ].map((m) => (
              <div key={m.label} className="bg-card rounded-xl border border-border p-5 card-elevated text-center">
                <p className="font-display text-2xl font-bold gradient-text">{m.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{m.label}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Admin;
