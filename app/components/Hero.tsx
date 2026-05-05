import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-background pt-20"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-background to-background"></div>
      
      {/* Decorative Blobs */}
      <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob"></div>
      <div className="absolute top-48 -left-24 w-72 h-72 bg-primary-dark/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 py-20 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8 text-center lg:text-left">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm">
              <span className="text-sm font-semibold tracking-wide text-primary-dark uppercase">
                #1 Best Software House
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground">
              <span className="block">Building Software.</span>
              <span className="block mt-2 bg-gradient-to-r from-primary-dark to-primary bg-clip-text text-transparent">
                Empowering Business.
              </span>
            </h1>

            {/* Description */}
            <p className="max-w-2xl mx-auto lg:mx-0 text-lg md:text-xl text-foreground/70 leading-relaxed font-light">
              We design and build high-quality software, modern web applications, and robust IT infrastructure. DataKreatif is your trusted partner for end-to-end technology solutions.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <a
                href="#services"
                className="group inline-flex items-center justify-center px-8 py-4 text-base font-medium text-white bg-primary hover:bg-primary-dark rounded-full transition-all duration-300 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/40 hover:-translate-y-1"
              >
                Explore Our Solutions
                <svg
                  className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-base font-medium text-foreground bg-surface hover:bg-surface-dim rounded-full transition-all duration-300 border border-border shadow-sm hover:shadow hover:-translate-y-1"
              >
                Start Your Journey
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-12 border-t border-border/40 mt-8">
              <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">10+</div>
                <div className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Years Exp.</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">100+</div>
                <div className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Projects</div>
              </div>
              <div className="space-y-1">
                <div className="text-3xl font-bold text-foreground">50+</div>
                <div className="text-xs font-medium text-foreground/60 uppercase tracking-wider">Clients</div>
              </div>
            </div>
          </div>

          {/* Right Content - Images */}
          <div className="relative hidden lg:block h-[600px] w-full">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-[90%] h-[85%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/10 border border-surface">
              <Image 
                src="/hero_abstract.png" 
                alt="Abstract Data Visualization" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Overlapping Floating Element */}
            <div className="absolute bottom-10 left-0 bg-surface/80 backdrop-blur-xl p-6 rounded-3xl shadow-xl shadow-black/5 border border-white/40 max-w-[280px] transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-primary-dark" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Clean Code</p>
                  <p className="text-xs text-foreground/60">Modern Tech Stack</p>
                </div>
              </div>
              <div className="h-2 w-full bg-surface-dim rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[90%] rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
