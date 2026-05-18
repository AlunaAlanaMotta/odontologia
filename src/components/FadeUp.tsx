"use client";

import {
  type CSSProperties,
  type ElementType,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";

type FadeUpProps = {
  as?: ElementType;
  children: ReactNode;
  className: string;
  visibleClassName: string;
  delay?: number;
  id?: string;
  ariaLabel?: string;
};

export function FadeUp({
  as: Component = "div",
  children,
  className,
  visibleClassName,
  delay = 0,
  id,
  ariaLabel,
}: FadeUpProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.18 },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const style = { "--reveal-delay": `${delay}ms` } as CSSProperties;

  return (
    <Component
      ref={ref}
      id={id}
      aria-label={ariaLabel}
      className={`${className} ${isVisible ? visibleClassName : ""}`}
      style={style}
    >
      {children}
    </Component>
  );
}
