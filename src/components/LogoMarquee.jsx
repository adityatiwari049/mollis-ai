import React from 'react';

const COMPANIES = [
  'OpenAI', 'NVIDIA', 'Google', 'Microsoft', 'AWS', 'MongoDB',
  'Meta', 'Anthropic', 'Stripe', 'Databricks', 'Snowflake', 'Tesla',
  'IBM', 'Adobe', 'Salesforce', 'Intel', 'Oracle', 'Shopify',
];

export default function LogoMarquee({ label = 'Trusted by teams at' }) {
  const track = [...COMPANIES, ...COMPANIES];

  return (
    <div className="logo-marquee">
      <div className="logo-marquee-inner">
        <span className="logo-marquee-label">{label}</span>
        <div className="logo-marquee-viewport" aria-hidden="true">
          <div className="logo-marquee-track">
            {track.map((name, i) => (
              <span key={`${name}-${i}`} className="logo-marquee-item">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
