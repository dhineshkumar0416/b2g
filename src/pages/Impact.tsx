import Navbar from "@/components/Navbar";
import { motion } from "framer-motion";

const Impact = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto px-4 pt-24 pb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="font-display text-3xl font-bold text-foreground mb-2">Impact & Mission</h1>
          <p className="text-muted-foreground mb-8">How Ariseon AI aligns with UN SDG 8 — Decent Work & Economic Growth.</p>
        </motion.div>

        {/* SDG 8 Alignment */}
        <motion.div
          className="bg-card rounded-xl border border-border p-8 card-elevated mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="font-display text-xl font-bold text-foreground mb-4">🌍 SDG 8 Alignment</h2>
          <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
            <p><strong className="text-foreground">Target 8.2:</strong> Achieve higher levels of economic productivity through technological upgrading and innovation — our AI skill assessment and job matching directly supports this.</p>
            <p><strong className="text-foreground">Target 8.5:</strong> Achieve full and productive employment and decent work for all — our inclusive hiring features support women, youth, and persons with disabilities.</p>
            <p><strong className="text-foreground">Target 8.6:</strong> Reduce the proportion of youth not in employment, education, or training — our internship gateway addresses this directly.</p>
            <p><strong className="text-foreground">Target 8.8:</strong> Protect labour rights and promote safe working environments — our freelance hub ensures fair pricing and ethical work conditions.</p>
          </div>
        </motion.div>

        {/* What We Do */}
        <motion.div
          className="bg-card rounded-xl border border-border p-8 card-elevated"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="font-display text-xl font-bold text-foreground mb-4">🚀 Our Approach</h2>
          <div className="grid sm:grid-cols-2 gap-6 text-sm text-muted-foreground leading-relaxed">
            <div>
              <h3 className="font-semibold text-foreground mb-2">AI-Powered Matching</h3>
              <p>We use artificial intelligence to analyze skills, experience, and preferences to connect people with the right opportunities — whether that's a full-time job, freelance gig, or internship.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Inclusive by Design</h3>
              <p>Our platform is built with accessibility-first principles. We provide dedicated job filters for differently-abled individuals, remote work options, and partner with inclusive employers.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Women Empowerment</h3>
              <p>We support women returning to work with flexible job listings, AI-powered career restart plans, and reskilling recommendations tailored to current market demands.</p>
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-2">Youth & Internships</h3>
              <p>Students and young professionals get access to AI-matched internships, resume building tools, and skill assessments to kickstart their careers.</p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Impact;
