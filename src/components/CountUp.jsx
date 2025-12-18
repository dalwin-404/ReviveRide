import React, { useEffect, useMemo, useRef, useState } from 'react';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function parseValue(value) {
  const raw = String(value ?? '').trim();

  // Examples supported:
  // - 50K+   -> end: 50, suffix: "K+"
  // - 200K+  -> end: 200, suffix: "K+"
  // - 99.9%  -> end: 99.9, suffix: "%"
  // - 4.9/5  -> end: 4.9, suffix: "/5"
  // - 120    -> end: 120, suffix: ""

  const slashMatch = raw.match(/^(\d+(?:\.\d+)?)\s*(\/\s*\d+(?:\.\d+)?)$/);
  if (slashMatch) {
    const end = Number(slashMatch[1]);
    const suffix = slashMatch[2].replace(/\s+/g, '');
    const decimals = (slashMatch[1].split('.')[1] || '').length;
    return { end, suffix, decimals };
  }

  const kmPlusMatch = raw.match(/^(\d+(?:\.\d+)?)\s*([KMB])(\+?)$/i);
  if (kmPlusMatch) {
    const end = Number(kmPlusMatch[1]);
    const suffix = `${kmPlusMatch[2].toUpperCase()}${kmPlusMatch[3] || ''}`;
    const decimals = (kmPlusMatch[1].split('.')[1] || '').length;
    return { end, suffix, decimals };
  }

  const percentMatch = raw.match(/^(\d+(?:\.\d+)?)\s*(%)$/);
  if (percentMatch) {
    const end = Number(percentMatch[1]);
    const suffix = '%';
    const decimals = (percentMatch[1].split('.')[1] || '').length;
    return { end, suffix, decimals };
  }

  const plainMatch = raw.match(/^(\d+(?:\.\d+)?)$/);
  if (plainMatch) {
    const end = Number(plainMatch[1]);
    const decimals = (plainMatch[1].split('.')[1] || '').length;
    return { end, suffix: '', decimals };
  }

  // Fallback: if we can't parse, return as-is (no animation)
  return { end: NaN, suffix: raw, decimals: 0 };
}

function formatNumber(n, decimals) {
  if (!Number.isFinite(n)) return '';
  if (decimals > 0) return n.toFixed(decimals);
  return String(Math.round(n));
}

const CountUp = ({ value, duration = 1100, className = '' }) => {
  const ref = useRef(null);
  const [{ end, suffix, decimals }, setParsed] = useState(() => parseValue(value));
  const [display, setDisplay] = useState(() => (Number.isFinite(end) ? formatNumber(0, decimals) : String(value ?? '')));
  const startedRef = useRef(false);

  useEffect(() => {
    const parsed = parseValue(value);
    setParsed(parsed);
    if (!Number.isFinite(parsed.end)) {
      setDisplay(String(value ?? ''));
      return;
    }
    // Reset display when value changes
    setDisplay(formatNumber(0, parsed.decimals));
    startedRef.current = false;
  }, [value]);

  const finalText = useMemo(() => {
    if (!Number.isFinite(end)) return String(value ?? '');
    return `${display}${suffix}`;
  }, [display, end, suffix, value]);

  useEffect(() => {
    if (!Number.isFinite(end)) return;
    if (prefersReducedMotion()) {
      setDisplay(formatNumber(end, decimals));
      return;
    }

    const el = ref.current;
    if (!el) return;

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      const from = 0;
      const to = end;
      const startTime = performance.now();

      const tick = (now) => {
        const t = Math.min(1, (now - startTime) / duration);
        // easeOutCubic
        const eased = 1 - Math.pow(1 - t, 3);
        const current = from + (to - from) * eased;
        setDisplay(formatNumber(current, decimals));
        if (t < 1) requestAnimationFrame(tick);
      };

      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            start();
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [end, decimals, duration]);

  return (
    <span ref={ref} className={className}>
      {finalText}
    </span>
  );
};

export default CountUp;


