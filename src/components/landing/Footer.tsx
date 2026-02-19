import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 rounded-md gradient-bg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-xs">A</span>
              </div>
              <span className="font-display font-bold text-background">Ariseon AI</span>
            </div>
            <p className="text-sm text-background/60">
              AI-powered inclusive employment platform aligned with UN SDG 8.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Platform</h4>
            <div className="flex flex-col gap-2">
              <Link to="/register" className="text-sm text-background/60 hover:text-background transition-colors">Find Jobs</Link>
              <Link to="/register" className="text-sm text-background/60 hover:text-background transition-colors">Freelancing</Link>
              <Link to="/register" className="text-sm text-background/60 hover:text-background transition-colors">Internships</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Company</h4>
            <div className="flex flex-col gap-2">
              <Link to="/" className="text-sm text-background/60 hover:text-background transition-colors">About</Link>
              <Link to="/" className="text-sm text-background/60 hover:text-background transition-colors">Contact</Link>
              <Link to="/" className="text-sm text-background/60 hover:text-background transition-colors">Privacy Policy</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold text-background mb-3 text-sm">Impact</h4>
            <div className="flex flex-col gap-2">
              <Link to="/impact" className="text-sm text-background/60 hover:text-background transition-colors">SDG Impact</Link>
              <Link to="/impact" className="text-sm text-background/60 hover:text-background transition-colors">Analytics</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-background/10 pt-6 text-center">
          <p className="text-xs text-background/40">© 2026 Ariseon AI. Empowering inclusive economic growth.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
