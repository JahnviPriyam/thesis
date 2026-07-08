import { motion } from 'framer-motion';
import { Database, BrainCircuit, LineChart } from 'lucide-react';

export default function HowItWorksSection() {
  const steps = [
    { title: '1. AI Reads Data', icon: <Database size={32} color="#7C3AED" />, text: 'The system ingests thousands of SEC filings, earnings transcripts, and real-time news articles.' },
    { title: '2. AI Reasons Like An Analyst', icon: <BrainCircuit size={32} color="#7C3AED" />, text: 'Our neural network evaluates financial health, competitive moats, and valuation metrics against historical baselines.' },
    { title: '3. AI Produces Explainable Research', icon: <LineChart size={32} color="#7C3AED" />, text: 'Instead of a black box output, you receive a structured, easily verifiable investment thesis with clear confidence intervals.' }
  ];

  return (
    <section style={{ minHeight: '100vh', padding: '140px 48px', color: 'var(--text-100)', maxWidth: '1000px', margin: '0 auto' }}>
      <h1 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '48px', fontWeight: 600, textAlign: 'center', marginBottom: '80px' }}>
        How It Works
      </h1>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '64px' }}>
        {steps.map((step, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.8, type: 'spring' }}
            style={{ display: 'flex', gap: '32px', background: 'rgba(var(--text-rgb),0.02)', padding: '48px', borderRadius: '24px', border: '1px solid rgba(var(--text-rgb),0.05)' }}
          >
            <div style={{ padding: '24px', background: 'rgba(124,58,237,0.1)', borderRadius: '16px', height: 'fit-content' }}>
              {step.icon}
            </div>
            <div>
              <h3 style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '24px', marginBottom: '16px' }}>{step.title}</h3>
              <p style={{ fontFamily: 'IBM Plex Sans, sans-serif', fontSize: '16px', color: 'rgba(var(--text-rgb),0.5)', lineHeight: 1.6 }}>{step.text}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
