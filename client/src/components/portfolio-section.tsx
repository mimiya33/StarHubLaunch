import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ExternalLink } from "lucide-react";

export default function PortfolioSection() {
  const [activeFilter, setActiveFilter] = useState('all');
  const { isVisible, elementRef } = useIntersectionObserver();

  const portfolioItems = [
    {
      id: 1,
      title: "Japay",
      category: "ecommerce",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Business analytics dashboard with growth metrics and KPIs"
    },
    {
      id: 2,
      title: "Nexa",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Mobile app interface design with modern UI components"
    },
    {
      id: 3,
      title: "Happy",
      category: "ai",
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "AI neural network visualization with connected nodes and data flow"
    },
    {
      id: 4,
      title: "DeepMind",
      category: "ai",
      image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "AI platform interface with machine learning algorithms and data processing"
    },
    {
      id: 5,
      title: "Commerce Pro",
      category: "ecommerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "E-commerce platform interface with product listings and shopping features"
    },
    {
      id: 6,
      title: "AppFlow",
      category: "mobile",
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400",
      alt: "Mobile app development team working on innovative solutions"
    }
  ];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'ecommerce', label: 'eCommerce' },
    { key: 'mobile', label: 'Mobile' },
    { key: 'ai', label: 'AI Platform' }
  ];

  const filteredItems = activeFilter === 'all' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeFilter);

  return (
    <section id="works" className="py-20 bg-secondary/50" data-testid="portfolio-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={elementRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-accent">✦</span>
            <span className="text-accent font-semibold">Recent Projects</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="portfolio-title">
            Selected Works <span className="text-gradient">🚀</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="portfolio-description">
            Explore our portfolio of mobile apps designed for user engagement and convenience and read about how we have helped businesses achieve their goals.
          </p>
        </div>
        
        {/* Portfolio Filter */}
        <div 
          className={`flex justify-center mb-12 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <div className="flex gap-4 p-2 bg-muted rounded-lg">
            {filters.map((filter) => (
              <button
                key={filter.key}
                onClick={() => setActiveFilter(filter.key)}
                className={`px-6 py-2 rounded-md font-medium transition-all ${
                  activeFilter === filter.key
                    ? 'bg-primary text-white'
                    : 'hover:bg-primary/20'
                }`}
                data-testid={`filter-${filter.key}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              className={`transition-all duration-1000 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${(index + 1) * 100}ms` }}
              data-testid={`portfolio-item-${item.id}`}
            >
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl bg-muted">
                  <img 
                    src={item.image}
                    alt={item.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <ExternalLink className="text-white text-2xl" />
                  </div>
                </div>
                <div className="mt-4">
                  <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                  <p className="text-accent text-sm font-medium capitalize">{item.category}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
