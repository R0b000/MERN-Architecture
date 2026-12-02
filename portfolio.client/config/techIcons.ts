export interface TechIconOption {
  key: string;
  label: string;
  path: string;
}

export const TECH_ICONS: TechIconOption[] = [
  { key: 'react', label: 'React / React Native', path: '/assets/icons/react.svg' },
  { key: 'typescript', label: 'TypeScript', path: '/assets/icons/typescript.svg' },
  { key: 'javascript', label: 'JavaScript', path: '/assets/icons/javascript.svg' },
  { key: 'html5', label: 'HTML5 / CSS', path: '/assets/icons/html5.svg' },
  { key: 'nodejs', label: 'Node.js / Express', path: '/assets/icons/nodejs.svg' },
  { key: 'mongodb', label: 'MongoDB', path: '/assets/icons/mongodb.svg' },
  { key: 'mysql', label: 'MySQL', path: '/assets/icons/mysql.svg' },
  { key: 'ssms', label: 'SSMS / MSSQL', path: '/assets/icons/ssms.svg' },
  { key: 'sql', label: 'SQL', path: '/assets/icons/sql.svg' },
  { key: 'php', label: 'PHP', path: '/assets/icons/php.svg' },
  { key: 'laravel', label: 'Laravel', path: '/assets/icons/laravel.svg' },
  { key: 'codeigniter', label: 'CodeIgniter', path: '/assets/icons/codeigniter.svg' },
  { key: 'dotnet', label: '.NET / .NET Core', path: '/assets/icons/dotnet.svg' },
  { key: 'csharp', label: 'C#', path: '/assets/icons/csharp.svg' },
  { key: 'blazor', label: 'Blazor', path: '/assets/icons/blazor.svg' },
  { key: 'angular', label: 'Angular', path: '/assets/icons/angular.svg' },
  { key: 'python', label: 'Python / ML', path: '/assets/icons/python.svg' },
  { key: 'socketio', label: 'Socket.IO', path: '/assets/icons/socketio.svg' },
  { key: 'docker', label: 'Docker', path: '/assets/icons/docker.svg' },
  { key: 'cicd', label: 'CI/CD Pipeline', path: '/assets/icons/cicd.svg' },
  { key: 'iis', label: 'IIS', path: '/assets/icons/iis.svg' },
  { key: 'git', label: 'Git', path: '/assets/icons/git.svg' },
  { key: 'gitlab', label: 'GitLab', path: '/assets/icons/gitlab.svg' },
  { key: 'jwt', label: 'JWT Auth', path: '/assets/icons/jwt.svg' },
  { key: 'security', label: 'Security / RBAC', path: '/assets/icons/security.svg' },
  { key: 'api', label: 'REST APIs / Middleware', path: '/assets/icons/api.svg' },
  { key: 'ai', label: 'AI / LLM / Hugging Face', path: '/assets/icons/ai.svg' },
  { key: 'claude', label: 'Claude', path: '/assets/icons/claude.svg' },
  { key: 'chatgpt', label: 'ChatGPT', path: '/assets/icons/chatgpt.svg' },
  { key: 'antigravity', label: 'Antigravity', path: '/assets/icons/antigravity.svg' },
  { key: 'photoshop', label: 'Adobe Photoshop', path: '/assets/icons/photoshop.svg' },
  { key: 'cloud', label: 'Cloud / Hosting', path: '/assets/icons/cloud.svg' },
];

const KEYWORD_ICON_RULES: Array<[RegExp, string]> = [
  [/docker/i, '/assets/icons/docker.svg'],
  [/ci\s*\/?\s*cd|pipeline|github\s*actions/i, '/assets/icons/cicd.svg'],
  [/\biis\b/i, '/assets/icons/iis.svg'],
  [/ssms|mssql|ms\s*sql|sql\s*server/i, '/assets/icons/ssms.svg'],
  [/mysql/i, '/assets/icons/mysql.svg'],
  [/mongo/i, '/assets/icons/mongodb.svg'],
  [/typescript/i, '/assets/icons/typescript.svg'],
  [/react/i, '/assets/icons/react.svg'],
  [/node/i, '/assets/icons/nodejs.svg'],
  [/express/i, '/assets/icons/nodejs.svg'],
  [/javascript|es6/i, '/assets/icons/javascript.svg'],
  [/html5|html/i, '/assets/icons/html5.svg'],
  [/laravel/i, '/assets/icons/laravel.svg'],
  [/codeigniter/i, '/assets/icons/codeigniter.svg'],
  [/\bphp\b/i, '/assets/icons/php.svg'],
  [/blazor/i, '/assets/icons/blazor.svg'],
  [/angular/i, '/assets/icons/angular.svg'],
  [/c#/i, '/assets/icons/csharp.svg'],
  [/\.net/i, '/assets/icons/dotnet.svg'],
  [/socket\.?io/i, '/assets/icons/socketio.svg'],
  [/python/i, '/assets/icons/python.svg'],
  [/\bsql\b/i, '/assets/icons/sql.svg'],
  [/gitlab/i, '/assets/icons/gitlab.svg'],
  [/\bgit\b/i, '/assets/icons/git.svg'],
  [/jwt/i, '/assets/icons/jwt.svg'],
  [/bcrypt|cors|rbac|sanctum|security/i, '/assets/icons/security.svg'],
  [/claude/i, '/assets/icons/claude.svg'],
  [/chat\s*gpt|openai/i, '/assets/icons/chatgpt.svg'],
  [/antigravity/i, '/assets/icons/antigravity.svg'],
  [/hugging\s*face|mistral|ml|ai/i, '/assets/icons/ai.svg'],
  [/photoshop/i, '/assets/icons/photoshop.svg'],
  [/render|cloud|emailjs/i, '/assets/icons/cloud.svg'],
  [/rest|api|middleware|hooks/i, '/assets/icons/api.svg'],
];

export function resolveTechIcon(name: string, explicitIcon?: string): string | null {
  if (explicitIcon && explicitIcon.trim()) {
    const trimmed = explicitIcon.trim();
    if (trimmed.startsWith('/')) return trimmed;
    const matched = TECH_ICONS.find((icon) => icon.key === trimmed);
    return matched ? matched.path : `/assets/icons/${trimmed}.svg`;
  }

  for (const [pattern, iconPath] of KEYWORD_ICON_RULES) {
    if (pattern.test(name)) {
      return iconPath;
    }
  }
  return null;
}
