import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import ServicesSection from "@/components/services-section";
import StatisticsSection from "@/components/statistics-section";
import PortfolioSection from "@/components/portfolio-section";
import TestimonialsSection from "@/components/testimonials-section";
import Footer from "@/components/footer";
import ContactModal from "@/components/contact-modal";
import { useState } from "react";

export default function Home() {
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Top notification bar */}
      <div className="bg-accent text-white text-center py-2 text-sm font-medium">
        New &nbsp;&nbsp;&nbsp; Free support, Free updates, Free plugins.
      </div>
      
      <div className="container mx-auto p-4 md:p-8">
        <div className="main-container min-h-screen relative">
          <Navigation onContactClick={() => setIsContactModalOpen(true)} />
          <HeroSection onContactClick={() => setIsContactModalOpen(true)} />
          
          {/* Trusted Companies */}
          <section className="py-16 bg-gradient-to-br from-yellow-100 to-orange-100" data-testid="trusted-companies">
            <div className="max-w-7xl mx-auto px-8">
              <div className="text-center mb-12">
                <p className="text-muted-foreground text-lg">Trusted by these amazing companies</p>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
                {['Nike', 'Marvel', 'Lyft', 'VW'].map((company) => (
                  <div key={company} className="flex justify-center">
                    <div className="p-4">
                      <span className="text-2xl font-bold text-gray-600">{company}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <ServicesSection />
          <StatisticsSection />
          
          {/* Process Section */}
          <section className="py-20" data-testid="process-section">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <span className="text-accent">✦</span>
                  <span className="text-accent font-semibold">Our Process</span>
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
                  Step-by-step <span className="text-gradient">approach</span>
                </h2>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Our process ensures a structured, transparent, and collaborative approach, allowing us to deliver high-quality solutions that meet your business objectives.
                </p>
              </div>
              
              <div className="grid md:grid-cols-3 gap-8">
                {[
                  {
                    step: 1,
                    title: "Consultation",
                    description: "We begin with a comprehensive consultation to understand your business, and objectives.",
                  },
                  {
                    step: 2,
                    title: "Strategy and Planning", 
                    description: "Based on our initial discovery, we develop a tailored AI strategy and implementation plan.",
                  },
                  {
                    step: 3,
                    title: "Integration",
                    description: "We seamlessly integrate the AI models into your existing systems and workflows.",
                  }
                ].map((item) => (
                  <div key={item.step} className="text-center">
                    <div className={`w-16 h-16 ${item.step === 2 ? 'bg-accent' : 'bg-primary'} rounded-full flex items-center justify-center mx-auto mb-6`}>
                      <span className="text-2xl font-bold text-white">{item.step}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{item.title}</h3>
                    <p className="text-muted-foreground">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <PortfolioSection />
          <TestimonialsSection />
          
          {/* CTA Section */}
          <section className="py-20 gradient-bg text-white" data-testid="cta-section">
            <div className="max-w-7xl mx-auto px-8 text-center">
              <div className="flex items-center justify-center gap-2 mb-4">
                <span>✦</span>
                <span className="font-semibold">Transform Your Business</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Ready to get started?
              </h2>
              <p className="text-xl mb-8 max-w-2xl mx-auto opacity-90">
                Discover how our tailored solutions can drive growth and innovation for your business.
              </p>
              <button 
                onClick={() => setIsContactModalOpen(true)}
                className="bg-white text-primary px-8 py-4 rounded-lg font-semibold text-lg transition-all hover:bg-gray-100 shadow-lg"
                data-testid="button-cta-contact"
              >
                Send a Message
              </button>
            </div>
          </section>

          <Footer />
        </div>
      </div>
      
      {/* Bottom Navigation */}
      <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50">
        <div className="flex items-center space-x-8 text-sm">
          <button 
            onClick={() => scrollToSection('home')} 
            className="hover:text-gray-300 transition-colors"
          >
            Home
          </button>
          <button className="hover:text-gray-300 transition-colors">
            Features
          </button>
          <button className="hover:text-gray-300 transition-colors">
            Works
          </button>
          <button className="hover:text-gray-300 transition-colors">
            Testimonials
          </button>
          <button 
            onClick={() => setIsContactModalOpen(true)}
            className="hover:text-gray-300 transition-colors"
          >
            Contact
          </button>
        </div>
      </div>
      
      <ContactModal 
        isOpen={isContactModalOpen} 
        onClose={() => setIsContactModalOpen(false)} 
      />
    </div>
  );
}
