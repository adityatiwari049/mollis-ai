import React, { useState, useEffect, useCallback } from 'react';

const CYCLE_MS = 4500;

export default function ServicesShowcase({ services }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [progress, setProgress] = useState(0);

  const goTo = useCallback((index) => {
    setActive(index % services.length);
    setProgress(0);
  }, [services.length]);

  useEffect(() => {
    if (paused) return;

    const tick = 50;
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + (tick / CYCLE_MS) * 100;
        if (next >= 100) {
          setActive((a) => (a + 1) % services.length);
          return 0;
        }
        return next;
      });
    }, tick);

    return () => clearInterval(interval);
  }, [paused, services.length, active]);

  const current = services[active];

  return (
    <div
      className="services-showcase"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => { setPaused(false); setProgress(0); }}
    >
      <div className="services-showcase-grid">
        <div className="services-tabs" role="tablist" aria-label="Services">
          {services.map((s, i) => (
            <button
              key={s.title}
              role="tab"
              aria-selected={active === i}
              className={`services-tab${active === i ? ' active' : ''}`}
              onClick={() => goTo(i)}
            >
              <span className="services-tab-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="services-tab-title">{s.title}</span>
              {active === i && (
                <span
                  className="services-tab-progress"
                  style={{ width: paused ? '100%' : `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="services-panel" role="tabpanel">
          <div key={active} className="services-panel-content">
            <span className="services-panel-tag">{String(active + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}</span>
            <h3>{current.title}</h3>
            <p>{current.desc}</p>
          </div>
          <div className="services-panel-dots">
            {services.map((_, i) => (
              <button
                key={i}
                className={`services-dot${active === i ? ' active' : ''}`}
                aria-label={`Go to service ${i + 1}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
