import React, { useEffect } from 'react';

interface HeroProps {
  name: string;
  role: string;
  intro: string;
  typewriterPhrases: string[];
  clockTime: string;
  githubUrl?: string;
  linkedinUrl?: string;
  handleSmoothScroll: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const GitHubIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const Hero: React.FC<HeroProps> = ({
  name,
  role,
  intro,
  typewriterPhrases,
  clockTime,
  githubUrl = 'https://github.com/R0b000',
  linkedinUrl = 'https://www.linkedin.com',
  handleSmoothScroll,
}) => {
  const nameParts = name.split(' ');
  const firstName = nameParts[0].toUpperCase();
  const lastName = nameParts.slice(1).join(' ').toUpperCase();

  useEffect(() => {
    const phrases = typewriterPhrases && typewriterPhrases.length > 0
      ? typewriterPhrases
      : ['I build scalable full-stack applications.'];
    let phraseIdx = 0, charIdx = 0, deleting = false;
    let timer: any;

    const typeLoop = () => {
      const typeEl = document.getElementById('typewriter');
      if (!typeEl) return;
      const current = phrases[phraseIdx];

      if (!deleting) {
        typeEl.textContent = current.slice(0, charIdx++);
        if (charIdx > current.length) {
          deleting = true;
          timer = setTimeout(typeLoop, 1800);
          return;
        }
      } else {
        typeEl.textContent = current.slice(0, charIdx--);
        if (charIdx < 0) {
          deleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
        }
      }
      timer = setTimeout(typeLoop, deleting ? 30 : 70);
    };

    typeLoop();
    return () => clearTimeout(timer);
  }, [typewriterPhrases]);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center px-6 pt-24 pb-20 grid-bg">
      <div className="relative z-10 max-w-6xl w-full">
        <div className="status-line text-white/40 mb-6 flex items-center gap-3 text-xs tracking-widest">
          <span className="w-2 h-2 bg-green-400 rounded-full pulse-dot"></span>
          <span>SYSTEM_READY <span className="text-[#16A34A]">//</span> ONLINE</span>
          <span className="ml-auto" id="clock">{clockTime}</span>
        </div>

        <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center md:items-start">
          <div className="md:col-span-7">
            <div className="code-block p-6 mb-8 scanlines relative">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <div className="w-3 h-3 rounded-full bg-white/20"></div>
                <span className="ml-4 text-xs text-white/40">~/bijaya/portfolio.sh</span>
              </div>
              <div className="text-sm md:text-base leading-relaxed">
                <div className="text-white/40">$ <span className="text-white">whoami</span></div>
                <div className="text-white mt-1">bijaya_kingring</div>
                <div className="text-white/40 mt-3">$ <span className="text-white">cat role.txt</span></div>
                <div className="text-white mt-1">{role}</div>
                <div className="text-white/40 mt-3">$ <span className="text-white">echo $INTRO</span></div>
                <div className="text-white mt-1 cursor-blink" id="typewriter"></div>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-none mb-6">
              <span className="block glitch" data-text={firstName}>{firstName}</span>
              <span className="block text-white/30">{lastName}</span>
            </h1>

            <p className="text-white/60 max-w-2xl text-sm md:text-base mb-8 leading-relaxed">
              {intro}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a href="#projects" onClick={(e) => handleSmoothScroll(e, '#projects')} className="group inline-flex items-center gap-3 bg-white text-black px-6 py-3 text-sm font-medium hover:bg-white/90 transition-all">
                VIEW_PROJECTS
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </a>
              <a href="#contact" onClick={(e) => handleSmoothScroll(e, '#contact')} className="inline-flex items-center gap-3 border border-white/30 px-6 py-3 text-sm hover:border-white hover:bg-white/5 transition-all">
                CONTACT_ME
              </a>
              <div className="flex items-center gap-2.5">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub profile (github.com/R0b000)"
                  title="GitHub — github.com/R0b000"
                  className="inline-flex items-center gap-2 border border-white/25 px-3.5 py-3 text-xs text-white/80 hover:border-white hover:bg-white hover:text-black transition-all"
                >
                  <GitHubIcon />
                  <span>github.com/R0b000</span>
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="inline-flex items-center gap-2 border border-white/25 px-3.5 py-3 text-xs text-white/80 hover:border-white hover:bg-white hover:text-black transition-all"
                >
                  <LinkedInIcon />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          <div className="md:col-span-5 flex justify-center md:justify-end md:-mt-4 md:translate-x-4 lg:translate-x-8">
            <div className="relative w-full max-w-sm md:max-w-md group">
              <div className="relative aspect-square overflow-hidden scanlines">
                <img
                  src="/images/portfolio1.jpg"
                  alt={name}
                  className="w-full h-full object-cover object-top transition-transform duration-700 delay-150 ease-out group-hover:scale-105"
                />
              </div>

              <div className="mt-2 flex items-center justify-center gap-2 text-[11px] tracking-widest text-white/40">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                <span className="text-[#16A34A]">// {name.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-white/30 text-xs pointer-events-none">
        <span>SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent"></div>
      </div>
    </section>
  );
};

export default Hero;
