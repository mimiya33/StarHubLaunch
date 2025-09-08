import { useIntersectionObserver } from "@/hooks/use-intersection-observer";

interface HeroSectionProps {
  onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  const { isVisible, elementRef } = useIntersectionObserver();

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
      data-testid="hero-section"
    >
      {/* Floating Shapes */}
      <div className="absolute w-full h-full overflow-hidden z-0">
        <div className="absolute w-20 h-20 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full top-1/4 left-1/10 animate-float" />
        <div className="absolute w-32 h-32 bg-gradient-to-r from-accent/20 to-primary/20 rounded-full top-3/5 right-1/10 animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute w-16 h-16 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full bottom-1/4 left-1/5 animate-float" style={{ animationDelay: '4s' }} />
      </div>
      
      {/* Award Badge */}
      <div className="absolute top-24 left-4 md:left-8 glass-effect rounded-full px-4 py-2 text-sm z-10">
        <span className="text-accent">New</span>
        <span className="text-gray-300 ml-2">We are proud recipients of the CSS Design Awards.</span>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div 
          ref={elementRef}
          className={`transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold mb-6 leading-tight" data-testid="hero-title">
            Marketing for <span className="text-gradient">digital age</span>.
            <br />
            <span className="text-accent">influencers</span>.
            <span className="text-primary">social media</span>.
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed" data-testid="hero-description">
            We create unique, tailor-made website designs that perfectly reflect your brand identity and engage your target audience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button 
              onClick={onContactClick}
              className="bg-accent hover:bg-accent/90 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105 shadow-lg"
              data-testid="button-hero-contact"
            >
              Send a Message
            </button>
            <button className="border border-border hover:border-primary text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all transform hover:scale-105" data-testid="button-hero-discover">
              Discover StartHub
            </button>
          </div>
        </div>
        
        {/* Hero Image */}
        <div 
          className={`mt-16 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <img 
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1600&h=900" 
            alt="Digital agency team collaborating on innovative projects" 
            className="rounded-2xl shadow-2xl w-full max-w-4xl mx-auto animate-float"
            data-testid="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
