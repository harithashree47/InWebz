import { useInView } from '../../hooks/useInView';

const VARIANT_CLASSES = {
  'fade-up': {
    hidden: 'opacity-0 translate-y-8',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-down': {
    hidden: 'opacity-0 -translate-y-6',
    visible: 'opacity-100 translate-y-0',
  },
  'fade-right': {
    hidden: 'opacity-0 -translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'fade-left': {
    hidden: 'opacity-0 translate-x-8',
    visible: 'opacity-100 translate-x-0',
  },
  'zoom-in': {
    hidden: 'opacity-0 translate-y-6 scale-95',
    visible: 'opacity-100 translate-y-0 scale-100',
  },
};

/**
 * AOS-style scroll-reveal wrapper.
 * Supports variants: 'fade-up' | 'fade-right' | 'fade-left' | 'zoom-in'.
 */
export default function FadeIn({
  children,
  className = '',
  delay = 0,
  delayMs,
  variant = 'fade-up',
  triggerOnce = true,
}) {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce });
  const styles = VARIANT_CLASSES[variant] || VARIANT_CLASSES['fade-up'];
  const computedDelay = delayMs !== undefined ? `${delayMs}ms` : delay ? `${delay * 100}ms` : undefined;

  return (
    <div
      ref={ref}
      style={computedDelay ? { transitionDelay: computedDelay } : undefined}
      className={`transition-all duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        inView ? styles.visible : styles.hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}
