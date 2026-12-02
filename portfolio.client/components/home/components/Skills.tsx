import React from 'react';
import { resolveTechIcon } from '../../../config/techIcons';

interface SkillsProps {
  skills: Array<{
    name: string;
    level: string;
    icon?: string;
  }>;
  tools: string[];
}

const STACK_SECTIONS: Array<{ key: string; items: string[] }> = [
  { key: 'frontend', items: ['React', 'TypeScript', 'Angular', 'Blazor', 'PHP', 'Razor'] },
  { key: 'backend', items: ['Node', 'Laravel', 'CodeIgniter', '.NET Core'] },
  { key: 'database', items: ['Mongo', 'MySQL', 'MSSQL'] },
  { key: 'devops', items: ['Docker', 'CI/CD', 'IIS'] },
  { key: 'coding_assistants', items: ['Claude', 'ChatGPT', 'Antigravity'] },
  { key: 'mobile', items: ['React Native'] },
  { key: 'ai_ml', items: ['Python', 'LSTM', 'RF'] },
];

export const Skills: React.FC<SkillsProps> = ({ skills, tools }) => {
  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-12">
          <span className="text-[#16A34A] text-sm">02 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">TECHNICAL_SKILLS</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Core Proficiency Bars */}
          <div className="reveal lg:col-span-6 code-block p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
              <span className="text-xs text-[#16A34A]">// core_proficiency</span>
              <span className="text-[11px] text-white/40">{skills.length} stacks</span>
            </div>

            <div className="space-y-5">
              {skills.map((skill, index) => {
                const iconSrc = resolveTechIcon(skill.name, skill.icon);
                return (
                  <div key={index}>
                    <div className="flex items-center justify-between mb-2 text-sm">
                      <span className="inline-flex items-center gap-2.5">
                        {iconSrc && (
                          <img
                            src={iconSrc}
                            alt={skill.name}
                            className="w-4 h-4 object-contain shrink-0"
                          />
                        )}
                        <span className="text-white/90">{skill.name}</span>
                      </span>
                      <span className="text-xs text-white/50 font-semibold">{skill.level}</span>
                    </div>
                    <div className="h-1 bg-white/10 relative overflow-hidden">
                      <div
                        className="skill-bar h-1 bg-white absolute top-0 left-0"
                        style={{ '--w': skill.level } as React.CSSProperties}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Ecosystem Tools & Stack JSON */}
          <div className="reveal lg:col-span-6 space-y-6">
            <div className="code-block p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className="text-xs text-[#16A34A]">// tools_and_ecosystem</span>
                <span className="text-[11px] text-white/40">{tools.length} items</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {tools.map((tool, idx) => {
                  const iconSrc = resolveTechIcon(tool);
                  return (
                    <span
                      key={idx}
                      className="lang-chip border border-white/15 bg-black/60 px-3 py-1.5 text-xs inline-flex items-center gap-2"
                    >
                      {iconSrc && (
                        <img
                          src={iconSrc}
                          alt={tool}
                          className="w-3.5 h-3.5 object-contain shrink-0"
                        />
                      )}
                      <span>{tool}</span>
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="code-block p-5">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
                <span className="ml-2 text-xs text-white/40">$ cat stack.json</span>
              </div>
              <pre className="text-xs leading-relaxed whitespace-pre-wrap break-words text-white/80">
                <span className="text-white/40">{'{'}</span>
                {STACK_SECTIONS.map((section, sIdx) => (
                  <React.Fragment key={section.key}>
                    {'\n  '}
                    <span className="text-white/40">"{section.key}"</span>: [
                    {section.items.map((item, iIdx) => (
                      <React.Fragment key={item}>
                        <span className="text-white">"{item}"</span>
                        {iIdx < section.items.length - 1 ? ', ' : ''}
                      </React.Fragment>
                    ))}
                    ]{sIdx < STACK_SECTIONS.length - 1 ? ',' : ''}
                  </React.Fragment>
                ))}
                {'\n'}
                <span className="text-white/40">{'}'}</span>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
