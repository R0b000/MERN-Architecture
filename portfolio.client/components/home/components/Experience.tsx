import React from 'react';

interface ExperienceItem {
  company: string;
  period: string;
  role: string;
  bulletPoints: string[];
}

interface ExperienceProps {
  experience: ExperienceItem[];
}

const renderBulletPoint = (text: string) => {
  const colonMatch = text.match(/^([^:]{2,70}):\s+([\s\S]+)$/);
  if (colonMatch) {
    return (
      <span>
        <strong className="text-white font-bold">{colonMatch[1]}:</strong>{' '}
        {colonMatch[2]}
      </span>
    );
  }
  return <span>{text}</span>;
};

export const Experience: React.FC<ExperienceProps> = ({ experience }) => {
  return (
    <section id="experience" className="relative py-24 md:py-32 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-12">
          <span className="text-[#16A34A] text-sm">03 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">EXPERIENCE</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="space-y-12">
          {experience.map((exp, idx) => (
            <div key={idx} className="reveal timeline-item">
              <div className="flex flex-wrap items-baseline gap-3 mb-3">
                <h3 className="text-xl md:text-2xl font-bold">{exp.company}</h3>
                <span className="text-xs text-[#16A34A]">// {exp.period}</span>
                {exp.period.toLowerCase().includes('present') && (
                  <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded">
                    Current Position
                  </span>
                )}
              </div>
              <div className="text-sm font-bold text-white mb-4">{exp.role}</div>
              <ul className="space-y-2 text-sm text-white/70">
                {exp.bulletPoints.map((bp, bpIdx) => (
                  <li key={bpIdx} className="flex gap-3">
                    <span className="text-white/40">▸</span>
                    {renderBulletPoint(bp)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
