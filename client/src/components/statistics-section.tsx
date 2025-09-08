import { useIntersectionObserver } from "@/hooks/use-intersection-observer";
import { useCounterAnimation } from "@/hooks/use-counter-animation";

export default function StatisticsSection() {
  const { isVisible, elementRef } = useIntersectionObserver();
  
  const stats = [
    { label: "happy clients", value: 234, color: "text-primary" },
    { label: "awards", value: 34, color: "text-accent" },
    { label: "offices", value: 11, color: "text-primary" },
  ];

  return (
    <section className="py-20 bg-secondary/50" data-testid="statistics-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div 
            className={`transition-all duration-1000 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <img 
              src="https://images.unsplash.com/photo-1677442136019-21780ecad995?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="AI technology visualization with neural networks and data analytics" 
              className="rounded-2xl shadow-xl"
              data-testid="statistics-image"
            />
          </div>
          
          <div 
            ref={elementRef}
            className={`transition-all duration-1000 delay-300 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            }`}
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="text-accent">✦</span>
              <span className="text-accent font-semibold">Trusted Experience</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6" data-testid="statistics-title">
              Our success <span className="text-gradient">at a glance</span> 🤘🏽
            </h2>
            
            <p className="text-xl text-muted-foreground mb-12" data-testid="statistics-description">
              Helping startups establish a strong digital presence and grow their business. We pride ourselves on our ability to transform businesses through innovative technology and expert guidance.
            </p>
            
            <div className="grid grid-cols-3 gap-8">
              {stats.map((stat, index) => (
                <StatItem 
                  key={index}
                  stat={stat}
                  isVisible={isVisible}
                  index={index}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface StatItemProps {
  stat: { label: string; value: number; color: string };
  isVisible: boolean;
  index: number;
}

function StatItem({ stat, isVisible, index }: StatItemProps) {
  const animatedValue = useCounterAnimation({
    target: stat.value,
    duration: 2000,
    isVisible
  });

  return (
    <div className="text-center" data-testid={`stat-${index}`}>
      <div className={`text-4xl md:text-5xl font-bold ${stat.color}`} data-testid={`stat-value-${index}`}>
        {animatedValue}
      </div>
      <div className="text-muted-foreground mt-2" data-testid={`stat-label-${index}`}>
        {stat.label}
      </div>
    </div>
  );
}
