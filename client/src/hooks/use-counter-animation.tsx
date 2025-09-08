import { useEffect, useState } from 'react';

interface UseCounterAnimationProps {
  target: number;
  duration?: number;
  isVisible: boolean;
}

export function useCounterAnimation({ 
  target, 
  duration = 2000, 
  isVisible 
}: UseCounterAnimationProps) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    const startTime = Date.now();
    const startValue = 0;
    
    const animate = () => {
      const now = Date.now();
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const value = Math.floor(startValue + (target - startValue) * easeOutQuart);
      
      setCurrent(value);
      
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    
    animate();
  }, [target, duration, isVisible]);

  return current;
}
