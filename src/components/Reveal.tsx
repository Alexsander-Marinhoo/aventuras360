import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from 'react';

let observer: IntersectionObserver | null = null;
const callbacks = new WeakMap<Element, () => void>();

function observe(el: Element, cb: () => void) {
  if (!observer) {
    // No mobile (< 768px), dispara assim que o elemento encosta na borda inferior da tela (+32px)
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          callbacks.get(entry.target)?.();
          observer!.unobserve(entry.target);
          callbacks.delete(entry.target);
        }
      },
      isMobile
        ? { rootMargin: '0px 0px 32px 0px', threshold: 0.01 }
        : { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );
  }
  callbacks.set(el, cb);
  observer.observe(el);
  return () => {
    observer?.unobserve(el);
    callbacks.delete(el);
  };
}

type Props = {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
  id?: string;
};

/** Anima a entrada do conteúdo ao rolar a página (CSS puro + 1 IntersectionObserver compartilhado). */
export function Reveal({ as: Tag = 'div', delay = 0, className = '', children, id }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!ref.current) return;
    return observe(ref.current, () => setVisible(true));
  }, []);

  return (
    <Tag
      ref={ref}
      id={id}
      data-reveal=""
      className={`${className}${visible ? ' is-visible' : ''}`}
      style={delay ? ({ '--d': `${delay}ms` } as CSSProperties) : undefined}
    >
      {children}
    </Tag>
  );
}
