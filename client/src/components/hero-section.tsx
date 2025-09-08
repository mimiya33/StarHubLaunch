interface HeroSectionProps {
  onContactClick: () => void;
}

export default function HeroSection({ onContactClick }: HeroSectionProps) {
  return (
    <section 
      id="home" 
      className="relative px-8 py-16"
      data-testid="hero-section"
    >
      {/* Award Badge */}
      <div className="absolute top-4 left-8 bg-accent text-white rounded-full px-4 py-1 text-sm font-medium z-10">
        <span>New</span>
      </div>
      <div className="text-sm text-muted-foreground mb-4 ml-20">
        We are proud recipients of the CSS Design Awards.
      </div>
      
      <div className="grid lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        <div className="space-y-8">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight" data-testid="hero-title">
            Marketing for <br />digital age.
          </h1>
          
          <p className="text-xl text-muted-foreground leading-relaxed max-w-lg" data-testid="hero-description">
            We create unique, tailor-made website designs that perfectly reflect your brand identity and engage your target audience.
          </p>
          
          <div className="flex gap-4 items-center">
            <button 
              onClick={onContactClick}
              className="bg-primary hover:bg-primary/90 text-white px-8 py-4 rounded-lg font-semibold transition-all"
              data-testid="button-hero-contact"
            >
              Send a Message
            </button>
            <button className="border border-border hover:border-primary text-foreground px-8 py-4 rounded-lg font-semibold transition-all" data-testid="button-hero-discover">
              Discover StartHub
            </button>
          </div>
        </div>
        
        {/* Hero Illustration */}
        <div className="relative">
          <img 
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
            alt="Person working on laptop with modern digital tools" 
            className="w-full max-w-lg mx-auto"
            data-testid="hero-image"
          />
        </div>
      </div>
    </section>
  );
}
