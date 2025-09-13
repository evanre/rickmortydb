import type { MetricType } from 'web-vitals';

const reportWebVitals = async (onPerfEntry?: (metric: MetricType) => void): Promise<void> => {
  if (typeof onPerfEntry !== 'function') return;

  try {
    const { onCLS, onINP, onFCP, onLCP, onTTFB } = await import('web-vitals');
    onCLS(onPerfEntry);
    onINP(onPerfEntry, { reportAllChanges: true });
    onFCP(onPerfEntry);
    onLCP(onPerfEntry);
    onTTFB(onPerfEntry);
  } catch (err) {
    if (import.meta.env.DEV) console.warn('web-vitals dynamic import failed', err);
  }
};

export default reportWebVitals;
