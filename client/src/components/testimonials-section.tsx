import { useState, useEffect } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";

export default function TestimonialsSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { isVisible, elementRef } = useIntersectionObserver();

  const testimonials = [
    {
      id: 1,
      name: "Nick Sanchez",
      role: "@partner",
      content: "The team at StartHub took our vision and turned it into a reality. Our efficiency and productivity have never been better. Working with StartHub has been a game-changer for our company.",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Nick Sanchez"
    },
    {
      id: 2,
      name: "Albert Flores",
      role: "@freelancer",
      content: "StartHub's NLP technology has significantly improved our customer service interactions. We're seeing higher satisfaction rates across the board.",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Albert Flores"
    },
    {
      id: 3,
      name: "Savannah N.",
      role: "@designer", 
      content: "We were impressed with the ethical AI practices and compliance standards upheld by StartHub. They truly care about responsible AI use.",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Savannah N."
    },
    {
      id: 4,
      name: "Floyd Miles",
      role: "@designer",
      content: "The AI integration and deployment services provided by StartHub were seamless and efficient. Our team is now fully equipped to leverage AI.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Floyd Miles"
    },
    {
      id: 5,
      name: "Darrell S.",
      role: "@smallbusiness",
      content: "Thanks to StartHub's predictive analytics, we're making smarter, data-driven decisions that are positively impacting our bottom line.",
      image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Darrell S."
    },
    {
      id: 6,
      name: "Ronald R.",
      role: "@developer",
      content: "StartHub's AI solutions have revolutionized our business operations. Their expertise and support are unmatched in the industry.",
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&h=100",
      alt: "Professional headshot of Ronald R."
    }
  ];

  const slidesToShow = 3;
  const maxSlide = testimonials.length - slidesToShow;

  const nextSlide = () => {
    setCurrentSlide(prev => prev >= maxSlide ? 0 : prev + 1);
  };

  const prevSlide = () => {
    setCurrentSlide(prev => prev <= 0 ? maxSlide : prev - 1);
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="testimonials" className="py-20" data-testid="testimonials-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div 
          ref={elementRef}
          className={`text-center mb-16 transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="testimonials-title">
            Wall of Love <span className="text-gradient">😊</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="testimonials-description">
            Discover the success stories from our clients who have benefited from our cutting-edge AI solutions. Hear how our AI solutions have transformed businesses.
          </p>
        </div>
        
        <div className="relative">
          {/* Testimonials Carousel */}
          <div className="overflow-hidden">
            <div 
              className="flex transition-transform duration-500 ease-in-out"
              style={{ 
                transform: `translateX(-${currentSlide * (100 / slidesToShow)}%)`,
                width: `${(testimonials.length / slidesToShow) * 100}%`
              }}
            >
              {testimonials.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="w-full px-4 flex-shrink-0"
                  style={{ width: `${100 / testimonials.length}%` }}
                  data-testid={`testimonial-${testimonial.id}`}
                >
                  <div className="bg-card border border-border rounded-xl p-8 h-full">
                    <div className="flex items-center mb-4">
                      <div className="flex text-accent">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-current" />
                        ))}
                      </div>
                    </div>
                    <blockquote className="text-muted-foreground mb-6 leading-relaxed" data-testid={`testimonial-content-${testimonial.id}`}>
                      "{testimonial.content}"
                    </blockquote>
                    <div className="flex items-center">
                      <img 
                        src={testimonial.image}
                        alt={testimonial.alt}
                        className="w-12 h-12 rounded-full object-cover mr-4"
                        data-testid={`testimonial-image-${testimonial.id}`}
                      />
                      <div>
                        <div className="font-semibold" data-testid={`testimonial-name-${testimonial.id}`}>
                          {testimonial.name}
                        </div>
                        <div className="text-sm text-muted-foreground" data-testid={`testimonial-role-${testimonial.id}`}>
                          {testimonial.role}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Carousel Navigation */}
          <button 
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
            data-testid="button-testimonials-prev"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button 
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white hover:bg-primary/80 transition-colors"
            data-testid="button-testimonials-next"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
