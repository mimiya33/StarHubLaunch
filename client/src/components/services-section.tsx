import { useState } from "react";
import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { ChevronDown, ArrowRight } from "lucide-react";

export default function ServicesSection() {
  const [openAccordion, setOpenAccordion] = useState<number | null>(null);
  const { isVisible, elementRef } = useIntersectionObserver();

  const services = [
    {
      id: 1,
      title: "Developing AI-driven Applications",
      description: "Whether you're curious about our services, our process, or how we can help your business succeed, you'll find the information you need right here."
    },
    {
      id: 2,
      title: "Strategic AI Advisory", 
      description: "Whether you're curious about our services, our process, or how we can help your business succeed, you'll find the information you need right here."
    },
    {
      id: 3,
      title: "Creating Bespoke AI Solutions",
      description: "Whether you're curious about our services, our process, or how we can help your business succeed, you'll find the information you need right here."
    }
  ];

  const toggleAccordion = (id: number) => {
    setOpenAccordion(openAccordion === id ? null : id);
  };

  return (
    <section id="features" className="py-20 px-8" data-testid="services-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6" data-testid="services-title">
              Ideas driven by passion.
            </h2>
            <p className="text-xl text-muted-foreground mb-8" data-testid="services-description">
              Whether you are looking to create a new website from scratch or revamp your existing one, our team will help you to achieve your goals.
            </p>
            <button className="text-accent hover:text-accent/80 font-semibold text-lg inline-flex items-center group" data-testid="button-services-learn">
              Learn more 
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
          
          <div className="space-y-4">
            {services.map((service) => (
              <div key={service.id} className="accordion-item" data-testid={`accordion-item-${service.id}`}>
                <button 
                  onClick={() => toggleAccordion(service.id)}
                  className="w-full text-left p-6 bg-white rounded-xl border border-gray-200 hover:border-gray-300 transition-all shadow-sm"
                  data-testid={`button-accordion-${service.id}`}
                >
                  <div className="flex justify-between items-center">
                    <h3 className="text-xl font-semibold text-foreground">{service.title}</h3>
                    <ChevronDown 
                      className={`w-5 h-5 transition-transform text-muted-foreground ${
                        openAccordion === service.id ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>
                {openAccordion === service.id && (
                  <div className="p-6 bg-gray-50 rounded-xl mt-2 animate-fade-in" data-testid={`accordion-content-${service.id}`}>
                    <p className="text-muted-foreground">{service.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
