import React from 'react';
import { resolveTechIcon } from '../../../config/techIcons';

interface SkillsProps {
  skills: Array<{
    name: string;
    level?: string;
    icon?: string;
  }>;
  tools: string[];
}

const CORE_PRODUCTION_STACK: string[] = [
  '.NET Core',
  'Blazor',
  'React',
  'TypeScript',
  'Node.js',
  'Laravel',
  'CodeIgniter 4',
  'MSSQL',
  'MySQL',
  'MongoDB',
];

const SUPPORTING_PRODUCTION_STACK: string[] = [
  'Angular',
  'React Native',
  'Express.js',
  'Socket.IO',
  'Python',
  'TailwindCSS',
  'Ant Design',
];

const INFRASTRUCTURE_TOOLS_PRIORITY: string[] = [
  'Docker',
  'CI/CD Pipeline',
  'IIS',
  'Git',
  'GitHub Actions',
  'GitLab',
  'JWT Auth',
  'RBAC',
  'SignalR',
  'Dapper',
  'Redis',
  'Laravel Sanctum',
  'Render',
];

const STACK_SECTIONS: Array<{ key: string; items: string[] }> = [
  { key: 'production_stack', items: CORE_PRODUCTION_STACK },
  { key: 'frontend_and_mobile', items: ['React', 'TypeScript', 'Blazor', 'Angular', 'React Native'] },
  { key: 'backend_and_apis', items: ['.NET Core', 'Node.js', 'Laravel', 'CodeIgniter 4', 'Express.js', 'Socket.IO'] },
  { key: 'databases', items: ['MSSQL', 'MySQL', 'MongoDB', 'Redis'] },
  { key: 'infrastructure_and_tools', items: ['Docker', 'CI/CD Pipeline', 'IIS', 'Git', 'GitHub Actions', 'GitLab'] },
];

const PRODUCTION_SET = new Set(
  [...CORE_PRODUCTION_STACK, ...SUPPORTING_PRODUCTION_STACK].map((item) => item.toLowerCase())
);

export const Skills: React.FC<SkillsProps> = ({ skills, tools }) => {
  // Merge core production stack with any custom skills (excluding infrastructure tools)
  const extraSkills = skills
    .map((s) => s.name.trim())
    .filter(
      (name) =>
        name &&
        !/docker|ci\/cd|iis/i.test(name) &&
        !PRODUCTION_SET.has(name.toLowerCase()) &&
        !/^(html5|typeScript|node\.js|mongodb|socket\.io|php|c#|python)/i.test(name)
    );

  const productionStack = [...CORE_PRODUCTION_STACK, ...SUPPORTING_PRODUCTION_STACK, ...extraSkills];

  // Build deduplicated Infrastructure & Tools list (excluding items already in Production Stack)
  const infraSeen = new Set<string>();
  const infrastructureAndTools: string[] = [];
  for (const item of [...INFRASTRUCTURE_TOOLS_PRIORITY, ...tools]) {
    const clean = item.trim();
    const key = clean.toLowerCase();
    if (!clean || infraSeen.has(key) || PRODUCTION_SET.has(key)) continue;
    if (/^mysql\s*\(stored procedures\)$/i.test(clean)) continue;
    infraSeen.add(key);
    infrastructureAndTools.push(clean);
  }

  return (
    <section id="skills" className="relative py-24 md:py-32 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-12">
          <span className="text-[#16A34A] text-sm">03 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">TECHNICAL_SKILLS</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Production Stack */}
          <div className="reveal lg:col-span-6 code-block p-6">
            <div className="flex items-center justify-between mb-6 pb-3 border-b border-white/10">
              <span className="text-xs text-[#16A34A]">// production_stack</span>
              <span className="text-[11px] text-white/40">{productionStack.length} technologies</span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              {productionStack.map((tech) => {
                const iconSrc = resolveTechIcon(tech);
                const isCore = CORE_PRODUCTION_STACK.includes(tech);
                return (
                  <div
                    key={tech}
                    className={`border px-3.5 py-2.5 flex items-center gap-2.5 transition-colors ${
                      isCore
                        ? 'border-white/25 bg-black/80 text-white'
                        : 'border-white/10 bg-black/40 text-white/80'
                    }`}
                  >
                    {iconSrc && (
                      <img
                        src={iconSrc}
                        alt={tech}
                        className="w-4 h-4 object-contain shrink-0"
                      />
                    )}
                    <span className="text-xs font-medium truncate">{tech}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Infrastructure & Tools + Stack JSON */}
          <div className="reveal lg:col-span-6 space-y-6">
            <div className="code-block p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-white/10">
                <span className="text-xs text-[#16A34A]">// infrastructure_and_tools</span>
                <span className="text-[11px] text-white/40">{infrastructureAndTools.length} items</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {infrastructureAndTools.map((tool) => {
                  const iconSrc = resolveTechIcon(tool);
                  return (
                    <span
                      key={tool}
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
