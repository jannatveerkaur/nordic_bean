import { useState } from 'react';
import { Check } from 'lucide-react';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <footer className="border-t border-border bg-muted/50 py-16">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="mx-auto max-w-md text-center">
          <h3 className="mb-2 font-heading text-xl font-semibold">Stay in the Loop</h3>
          <p className="mb-8 font-body text-sm text-muted-foreground">
            New roasts, brewing tips, and exclusive offers — straight to your inbox.
          </p>

          {submitted ? (
            <div className="flex items-center justify-center gap-2 animate-fade-in">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="hsl(var(--sage))" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="animate-check-draw" style={{ strokeDasharray: 24 }}>
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span className="font-body text-sm text-muted-foreground">Thank you for subscribing!</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="flex-1 rounded border border-border bg-background px-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-foreground"
              />
              <button
                type="submit"
                className="rounded bg-foreground px-6 py-2.5 font-body text-xs font-medium uppercase tracking-widest text-background transition-opacity hover:opacity-90"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <span className="font-heading text-sm font-semibold tracking-wide text-foreground">Nordic Bean</span>
          <span className="font-body text-xs text-muted-foreground">© 2026 Nordic Bean. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
