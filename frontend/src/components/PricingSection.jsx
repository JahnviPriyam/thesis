import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

export default function PricingSection() {
  const plans = [
    {
      name: 'Starter',
      price: 'Free',
      description: 'Perfect for exploring the platform and individual research.',
      features: ['Basic AI analysis', '5 reports per month', 'Standard data delay'],
      buttonText: 'Get Started',
      highlighted: false
    },
    {
      name: 'Professional',
      price: '$99/mo',
      description: 'For dedicated analysts needing deep market intelligence.',
      features: ['Advanced AI thesis generation', 'Unlimited reports', 'Real-time market data', 'Export to PDF/CSV'],
      buttonText: 'Upgrade to Pro',
      highlighted: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'For institutional funds and large trading desks.',
      features: ['Custom AI model fine-tuning', 'API access', 'Dedicated support', 'On-premise deployment options'],
      buttonText: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <section style={{ minHeight: '100vh', padding: '140px 48px', color: 'var(--text-100)', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '80px' }}>
        <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '48px', fontWeight: 600, marginBottom: '24px' }}>
          Transparent Pricing
        </h1>
        <p style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '18px', color: 'rgba(var(--text-rgb),0.5)', maxWidth: '600px', margin: '0 auto' }}>
          Choose the right plan to empower your research with institutional-grade AI analysis.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px', alignItems: 'center' }}>
        {plans.map((plan, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{
              background: plan.highlighted ? 'rgba(124,58,237,0.1)' : 'rgba(var(--text-rgb),0.02)',
              border: plan.highlighted ? '1px solid rgba(124,58,237,0.5)' : '1px solid rgba(var(--text-rgb),0.05)',
              padding: '48px 32px',
              borderRadius: '24px',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {plan.highlighted && (
              <div style={{
                position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)',
                background: 'rgba(124,58,237,0.2)', padding: '6px 24px',
                borderBottomLeftRadius: '12px', borderBottomRightRadius: '12px',
                fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '12px', fontWeight: 600, color: '#A78BFA',
                letterSpacing: '0.1em', textTransform: 'uppercase'
              }}>
                Most Popular
              </div>
            )}
            <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>{plan.name}</h3>
            <p style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '14px', color: 'rgba(var(--text-rgb),0.5)', marginBottom: '32px', minHeight: '40px' }}>{plan.description}</p>
            <div style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '48px', fontWeight: 600, marginBottom: '32px' }}>
              {plan.price}
            </div>
            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 48px 0', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {plan.features.map((feature, j) => (
                <li key={j} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', color: 'rgba(var(--text-rgb),0.8)' }}>
                  <Check size={18} color="#A78BFA" /> {feature}
                </li>
              ))}
            </ul>
            <button
              style={{
                width: '100%', padding: '16px', borderRadius: '12px',
                border: 'none', cursor: 'pointer',
                fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '15px', fontWeight: 600,
                background: plan.highlighted ? '#7C3AED' : 'rgba(var(--text-rgb),0.1)',
                color: 'var(--text-100)', transition: 'background 0.2s'
              }}
              onMouseEnter={(e) => {
                if(!plan.highlighted) e.target.style.background = 'rgba(var(--text-rgb),0.2)';
              }}
              onMouseLeave={(e) => {
                if(!plan.highlighted) e.target.style.background = 'rgba(var(--text-rgb),0.1)';
              }}
            >
              {plan.buttonText}
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
