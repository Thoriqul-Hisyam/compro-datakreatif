import Image from "next/image";

export default function About() {
  const features = [
    {
      title: "Expert Team",
      description: "Highly skilled professionals with years of industry experience",
    },
    {
      title: "Quality Assurance",
      description: "Rigorous testing and quality control for every project",
    },
    {
      title: "24/7 Support",
      description: "Round-the-clock technical support and maintenance",
    },
    {
      title: "Scalable Solutions",
      description: "Future-proof systems that grow with your business",
    },
  ];

  return (
    <section id="about" className="py-24 bg-surface-dim relative overflow-hidden">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -left-24 w-96 h-96 bg-primary/10 rounded-full mix-blend-multiply filter blur-3xl opacity-70"></div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
              <span className="text-sm font-semibold tracking-wide text-primary-dark uppercase">About Us</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Innovating the Digital Frontier
            </h2>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed font-light">
              DataKreatif was founded on a simple principle: technology should be as inspiring as it is functional. Our team combines rigorous engineering with a designer's eye to solve complex problems.
            </p>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed font-light">
              We don't just build software; we build legacies. By integrating advanced analytics with intuitive interfaces, we empower brands to thrive in an increasingly data-centric world.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center space-x-2">
                    <svg
                      className="w-5 h-5 text-primary"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <h3 className="font-bold text-foreground">{feature.title}</h3>
                  </div>
                  <p className="text-sm text-foreground/60 font-light">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Visual Element */}
          <div className="relative h-[650px] w-full hidden lg:block">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-[90%] h-[100%] rounded-[2.5rem] overflow-hidden shadow-2xl shadow-primary/20 border-4 border-surface z-10">
              <Image 
                src="/about_team.png" 
                alt="Our Team at Work" 
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            {/* Floating Element - 100% Satisfaction (Smaller) */}
            <div className="absolute bottom-10 right-10 bg-gradient-to-br from-primary to-primary-dark p-6 rounded-[2rem] shadow-xl shadow-primary/30 border border-white/10 z-20 transform hover:-translate-y-2 transition-transform duration-300 max-w-[240px]">
              <div className="absolute inset-0 opacity-10 rounded-[2rem] overflow-hidden">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
              </div>
              <div className="relative z-10 flex items-center space-x-4">
                <div className="text-white">
                  <div className="text-3xl font-bold mb-1">100%</div>
                  <div className="text-surface/90 font-medium tracking-wide uppercase text-[10px] leading-tight">Client Satisfaction Rate</div>
                </div>
                <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Floating Element - Our Experts */}
            <div className="absolute top-20 -left-6 bg-surface/90 backdrop-blur-xl p-4 rounded-2xl shadow-xl shadow-black/5 border border-border/50 z-30 transform hover:-translate-y-2 transition-transform duration-300">
              <div className="flex items-center space-x-3">
                <div className="flex -space-x-3">
                  <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold border-2 border-surface">D</div>
                  <div className="w-10 h-10 rounded-full bg-primary-dark flex items-center justify-center text-white font-bold border-2 border-surface">K</div>
                  <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-gray-600 font-bold border-2 border-surface text-xs">+50</div>
                </div>
                <div className="ml-2 pr-2">
                  <p className="text-xs font-bold text-foreground">Our Experts</p>
                  <p className="text-[10px] text-foreground/60">Ready to build</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
