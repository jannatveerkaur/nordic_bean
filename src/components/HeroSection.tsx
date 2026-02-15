import heroBg from '@/assets/hero-bg.jpg';

const HeroSection = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <img
        src={heroBg}
        alt="Coffee on linen"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-foreground/30" />
      <div className="relative z-10 px-6 text-center">
        <p className="mb-4 animate-fade-in font-body text-xs font-medium uppercase tracking-[0.3em] text-background/80">
          Roasted in Scandinavia
        </p>
        <h1 className="mb-6 animate-fade-in font-heading text-5xl font-semibold leading-tight text-background md:text-7xl" style={{ animationDelay: '150ms' }}>
          Coffee, Simplified.
        </h1>
        <a
          href="#shop"
          className="inline-block animate-fade-in rounded border border-background/50 px-8 py-3 font-body text-xs font-medium uppercase tracking-widest text-background transition-all hover:bg-background hover:text-foreground"
          style={{ animationDelay: '300ms' }}
        >
          Shop Now
        </a>
      </div>
    </section>
  );
};

export default HeroSection;
