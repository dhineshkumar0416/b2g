import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Priya Sharma",
    role: "Women Returner",
    text: "Ariseon AI helped me restart my career after a 5-year break. The AI career plan was spot-on and the inclusive employer badges gave me confidence.",
  },
  {
    name: "Ahmed Hassan",
    role: "Freelancer",
    text: "The freelance coaching AI suggested the perfect pricing strategy and helped me write better proposals. A game changer for independent workers.",
  },
  {
    name: "Sarah Chen",
    role: "Intern → Full-time",
    text: "Found my dream internship through AI matching. The skill assessment helped me understand my strengths and where to improve.",
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            What People Say
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Hear from people who've used our platform to advance their careers.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              className="p-6 rounded-xl bg-background border border-border card-elevated"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <p className="text-sm text-foreground mb-4 leading-relaxed">"{t.text}"</p>
              <div>
                <p className="font-semibold text-sm text-foreground">{t.name}</p>
                <p className="text-xs text-muted-foreground">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
