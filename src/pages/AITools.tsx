import { useState } from "react";
import Navbar from "@/components/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Accessibility, Home, Star, Search, MapPin, Building2, CheckCircle, Filter } from "lucide-react";
import { motion } from "framer-motion";

const accessibilityJobs = [
  {
    title: "Customer Support Specialist (Remote)",
    company: "AccessTech Solutions",
    type: "Full-time · Remote",
    accessibility: ["Screen reader compatible", "Flexible hours", "Assistive tech provided"],
    description: "Handle customer inquiries via chat and email. Full remote with flexible scheduling. Company provides all assistive technology needed including screen readers, voice recognition software, and ergonomic equipment.",
  },
  {
    title: "Data Entry Analyst",
    company: "IncluWork Corp",
    type: "Part-time · Hybrid",
    accessibility: ["Wheelchair accessible office", "Adjustable workstation", "Sign language interpreter"],
    description: "Process and verify data records using accessible software tools. The office is fully wheelchair accessible with adjustable-height desks, wide corridors, and accessible restrooms. On-site sign language interpreter available.",
  },
  {
    title: "Content Writer",
    company: "DiverseMedia Inc",
    type: "Freelance · Remote",
    accessibility: ["Fully remote", "Flexible deadlines", "Voice-to-text tools"],
    description: "Write blog posts, articles, and marketing copy from anywhere. No fixed hours — work at your own pace. Company provides licenses for Dragon NaturallySpeaking and other voice-to-text tools.",
  },
];

const remoteJobs = [
  {
    title: "Frontend Developer",
    company: "RemoteFirst Tech",
    type: "Full-time · 100% Remote",
    benefits: ["No commute required", "Work from anywhere globally", "Async communication"],
    description: "Build responsive web applications using React and TypeScript. The entire team works asynchronously across time zones. Daily standups are optional and recorded. All tools and equipment are shipped to your home.",
  },
  {
    title: "Virtual Assistant",
    company: "FlexiWork Global",
    type: "Part-time · Remote",
    benefits: ["Choose your own hours", "No minimum hours", "Weekly payouts"],
    description: "Manage emails, schedule appointments, and handle administrative tasks remotely. You choose when you work — mornings, evenings, or weekends. Training provided. Perfect for those with mobility challenges or caregiving responsibilities.",
  },
  {
    title: "Online Tutor — Math & Science",
    company: "LearnAccess Academy",
    type: "Freelance · Remote",
    benefits: ["Teach from home", "Set your own rate", "Accessible teaching platform"],
    description: "Teach students online using our accessible video platform with built-in captioning, screen sharing, and whiteboard tools. Set your own schedule and hourly rate. Platform supports keyboard navigation and screen readers.",
  },
];

const inclusiveEmployers = [
  {
    name: "Microsoft",
    badge: "Platinum Inclusive Employer",
    practices: ["Disability hiring program", "Accessibility team", "Inclusive benefits", "Neurodiversity initiative"],
    description: "Microsoft has a dedicated Disability Hiring Program and an Accessibility team that ensures all products and workplaces are inclusive. They offer inclusive health benefits, mental health support, and have a neurodiversity hiring initiative that provides tailored onboarding.",
  },
  {
    name: "Accenture",
    badge: "Gold Inclusive Employer",
    practices: ["Persons with disabilities network", "Accessible offices", "Flexible work policy", "Mentorship programs"],
    description: "Accenture's 'Persons with Disabilities' employee resource group provides mentorship, networking, and advocacy. All offices meet or exceed accessibility standards. Their flexible work policy allows employees to work from home or adjust schedules as needed.",
  },
  {
    name: "SAP",
    badge: "Platinum Inclusive Employer",
    practices: ["Autism at Work program", "Barrier-free workplaces", "Assistive technology", "Inclusive leadership training"],
    description: "SAP's renowned 'Autism at Work' program has hired hundreds of individuals on the autism spectrum globally. They provide barrier-free workplaces, cutting-edge assistive technology, and all managers undergo inclusive leadership training.",
  },
  {
    name: "Google",
    badge: "Gold Inclusive Employer",
    practices: ["Disability Alliance ERG", "Accessible campus", "Accommodation process", "Inclusive design team"],
    description: "Google's Disability Alliance employee resource group advocates for accessibility across the company. Their campuses are fully accessible, and they have a streamlined accommodation request process. Google's Inclusive Design team ensures products work for everyone.",
  },
];

const AITools = () => {
  const [activeTab, setActiveTab] = useState<"accessibility" | "remote" | "inclusive">("accessibility");
  const [searchQuery, setSearchQuery] = useState("");

  const tabs = [
    { id: "accessibility" as const, icon: Accessibility, label: "Accessibility Job Filter" },
    { id: "remote" as const, icon: Home, label: "Remote Job Options" },
    { id: "inclusive" as const, icon: Star, label: "Inclusive Employers" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        <h1 className="font-display text-3xl font-bold text-foreground mb-2">Inclusive Employment Tools</h1>
        <p className="text-muted-foreground mb-8">Find accessible, remote, and inclusive job opportunities tailored to your needs.</p>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {tabs.map((t) => (
            <Button
              key={t.id}
              variant={activeTab === t.id ? "default" : "outline"}
              onClick={() => setActiveTab(t.id)}
              className="gap-2"
            >
              <t.icon size={16} /> {t.label}
            </Button>
          ))}
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-md">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search jobs, employers..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>

        {/* Accessibility Job Filter */}
        {activeTab === "accessibility" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-2">
                <Filter size={16} className="text-primary" /> What is the Accessibility Job Filter?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                This tool helps differently-abled individuals find jobs that match their accessibility needs. Each listing includes detailed information about workplace accommodations, assistive technology provided, and physical accessibility features. You can filter by remote work, wheelchair accessibility, screen reader compatibility, and more.
              </p>
            </div>

            {accessibilityJobs
              .filter((j) => !searchQuery || j.title.toLowerCase().includes(searchQuery.toLowerCase()) || j.company.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((job) => (
                <motion.div
                  key={job.title}
                  className="bg-card rounded-xl border border-border p-6 card-elevated"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-foreground">{job.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <Building2 size={14} /> {job.company} · {job.type}
                      </p>
                    </div>
                    <Button size="sm">Apply Now</Button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.accessibility.map((a) => (
                      <span key={a} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1">
                        <CheckCircle size={12} /> {a}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}

        {/* Remote Job Options */}
        {activeTab === "remote" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-2">
                <Home size={16} className="text-secondary" /> Why Remote Jobs?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Remote work eliminates commuting barriers and provides flexibility for individuals with mobility challenges, chronic conditions, or caregiving responsibilities. These listings are specifically curated for accessibility — each employer has been verified to provide the tools and support needed for productive remote work.
              </p>
            </div>

            {remoteJobs
              .filter((j) => !searchQuery || j.title.toLowerCase().includes(searchQuery.toLowerCase()) || j.company.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((job) => (
                <motion.div
                  key={job.title}
                  className="bg-card rounded-xl border border-border p-6 card-elevated"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-foreground">{job.title}</h3>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin size={14} /> {job.company} · {job.type}
                      </p>
                    </div>
                    <Button size="sm">Apply Now</Button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{job.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {job.benefits.map((b) => (
                      <span key={b} className="px-3 py-1 rounded-full bg-secondary/10 text-secondary text-xs font-medium flex items-center gap-1">
                        <CheckCircle size={12} /> {b}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}

        {/* Inclusive Employers */}
        {activeTab === "inclusive" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
            <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 mb-6">
              <h3 className="font-semibold text-foreground flex items-center gap-2 mb-2">
                <Star size={16} className="text-primary" /> What Makes an Inclusive Employer?
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Inclusive employers are companies that go beyond legal compliance to create truly welcoming workplaces. They have dedicated disability hiring programs, provide assistive technology, offer flexible accommodations, and foster a culture of belonging. Our badge system (Platinum, Gold) reflects the depth of their commitment based on verified criteria.
              </p>
            </div>

            {inclusiveEmployers
              .filter((e) => !searchQuery || e.name.toLowerCase().includes(searchQuery.toLowerCase()))
              .map((employer) => (
                <motion.div
                  key={employer.name}
                  className="bg-card rounded-xl border border-border p-6 card-elevated"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="flex items-start justify-between flex-wrap gap-2 mb-3">
                    <div>
                      <h3 className="font-display font-semibold text-foreground text-lg">{employer.name}</h3>
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mt-1 ${
                        employer.badge.includes("Platinum") ? "bg-primary/10 text-primary" : "bg-warning/10 text-warning"
                      }`}>
                        {employer.badge}
                      </span>
                    </div>
                    <Button variant="outline" size="sm">View Jobs</Button>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-3">{employer.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {employer.practices.map((p) => (
                      <span key={p} className="px-3 py-1 rounded-full bg-muted text-muted-foreground text-xs font-medium">
                        {p}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default AITools;
