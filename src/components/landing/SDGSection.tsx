import { motion } from "framer-motion";

const SDGSection = () => {
  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary mb-4">
            United Nations SDG 8
          </span>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            Driving Decent Work & Economic Growth
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform directly contributes to sustainable economic growth through inclusive employment and innovation.
            We connect job seekers, freelancers, women returners, and differently-abled individuals with meaningful work opportunities.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            { emoji: "🎯", title: "AI-Powered Skill Matching", desc: "We use AI to bridge the gap between skills and opportunities, ensuring fair access for everyone." },
            { emoji: "♿", title: "Inclusive Employment", desc: "Accessibility-first job filters and inclusive employer badges promote equal opportunity hiring." },
            { emoji: "💪", title: "Women Empowerment", desc: "Flexible jobs, reskilling paths, and career restart plans support women returning to the workforce." },
            { emoji: "🌍", title: "Global Economic Growth", desc: "Freelancing support and internship gateways contribute to sustainable economic participation worldwide." },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              className="p-6 rounded-xl bg-background card-elevated border border-border"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="text-2xl mb-3 block">{item.emoji}</span>
              <h3 className="font-display font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SDGSection;
