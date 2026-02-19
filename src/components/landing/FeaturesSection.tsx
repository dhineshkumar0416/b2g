import { motion } from "framer-motion";
import {
  Brain,
  Target,
  Briefcase,
  Heart,
  Accessibility,
  GraduationCap,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Skill Assessment",
    description: "Evaluate your skills with AI and discover your career potential with personalized recommendations.",
  },
  {
    icon: Target,
    title: "Smart Job Matching",
    description: "AI-powered algorithms match your profile to the most relevant job opportunities instantly.",
  },
  {
    icon: Briefcase,
    title: "Freelance Success Hub",
    description: "Get AI coaching on pricing, proposals, and platform strategies to grow your freelance career.",
  },
  {
    icon: Heart,
    title: "Women Returnship Program",
    description: "Tailored flexible jobs, reskilling paths, and AI career restart plans for women returning to work.",
  },
  {
    icon: Accessibility,
    title: "Disability-Inclusive Jobs",
    description: "Accessibility-first job filters, remote options, and inclusive employer badges for differently-abled individuals.",
  },
  {
    icon: GraduationCap,
    title: "Internship Gateway",
    description: "AI-matched internships with skill assessments, resume building, and application tracking.",
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Platform Features
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            AI-powered tools designed for inclusive economic participation and career growth.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              className="group p-6 rounded-xl bg-card border border-border card-elevated cursor-default"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center mb-4">
                <f.icon size={22} className="text-primary-foreground" />
              </div>
              <h3 className="font-display font-semibold text-lg text-foreground mb-2">{f.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{f.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
