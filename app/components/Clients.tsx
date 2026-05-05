export default function Clients() {
  const clients = Array.from({ length: 8 });

  return (
    <section className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full mix-blend-screen filter blur-[100px] opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-semibold tracking-wide text-primary-dark uppercase">Our Partners</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Trusted by Industry Leaders
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto font-light leading-relaxed">
            We collaborate with forward-thinking organizations, delivering enterprise-grade software solutions that drive growth and innovation.
          </p>
        </div>
      </div>

      {/* Infinite Marquee Strip */}
      <div className="relative flex overflow-x-hidden w-full group mb-24">
        {/* Fading Edges */}
        <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-surface-dim to-transparent z-10"></div>
        <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-surface-dim to-transparent z-10"></div>

        <div className="flex animate-marquee group-hover:[animation-play-state:paused]">
          {[...clients, ...clients].map((_, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-48 md:w-64 mx-4 flex flex-col items-center justify-center p-6 bg-surface/50 backdrop-blur-sm rounded-3xl border border-border/40 hover:border-primary/40 hover:bg-surface/80 transition-all duration-300 group/card cursor-pointer"
            >
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center group-hover/card:bg-primary/20 transition-all duration-300 mb-4">
                <svg
                  className="w-8 h-8 text-primary-dark/60 group-hover/card:text-primary transition-colors duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <div className="text-base font-semibold text-foreground/50 group-hover/card:text-foreground transition-colors tracking-wide">
                Corporate {index % 8 + 1}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Trust Indicators */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-bold text-foreground mb-3">100<span className="text-primary">%</span></h3>
              <p className="text-foreground/80 font-medium text-lg mb-2">Code Quality Standard</p>
              <p className="text-foreground/50 text-sm font-light">Rigorous testing and peer reviews ensure enterprise-grade reliability.</p>
            </div>
          </div>
          
          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-bold text-foreground mb-3">50<span className="text-primary">+</span></h3>
              <p className="text-foreground/80 font-medium text-lg mb-2">Enterprise Clients</p>
              <p className="text-foreground/50 text-sm font-light">Trusted by leading organizations to deliver critical infrastructure.</p>
            </div>
          </div>

          <div className="bg-surface rounded-3xl p-8 border border-border hover:border-primary/30 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5 group relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full transition-transform duration-500 group-hover:scale-150"></div>
            <div className="relative z-10">
              <h3 className="text-5xl font-bold text-foreground mb-3">24<span className="text-primary">/7</span></h3>
              <p className="text-foreground/80 font-medium text-lg mb-2">Dedicated Support</p>
              <p className="text-foreground/50 text-sm font-light">Our engineering team is always ready to maintain your operations.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
