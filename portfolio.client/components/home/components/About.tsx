import React, { useEffect, useState } from 'react';

interface AboutProps {
  aboutMe: {
    role: string;
    education: string;
    college: string;
    gradYear: number;
    traits: string[];
    focus: string;
    stats: {
      yearsExperience: string;
      projectsShipped: string;
      techStacks: string;
      curiosity: string;
    };
  };
  education: Array<{
    icon: string;
    year: string;
    title: string;
    institution: string;
  }>;
}

interface CredentialDocument {
  id: string;
  badge: string;
  sectionTag: string;
  title: string;
  issuer: string;
  imageSrc: string;
  imageAlt: string;
  fileLabel: string;
  modalHeader: string;
}

const DocumentPreview: React.FC<{
  doc: CredentialDocument;
  onSelect: (doc: CredentialDocument) => void;
}> = ({ doc, onSelect }) => (
  <button
    type="button"
    onClick={() => onSelect(doc)}
    className="relative w-full text-left border border-white/20 bg-black overflow-hidden"
    aria-label={`Inspect ${doc.title}`}
  >
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-white">
      <img
        src={doc.imageSrc}
        alt={doc.imageAlt}
        className="w-full h-full object-contain"
      />
    </div>
    <div className="px-3 py-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/50 bg-[#0a0a0a]">
      <span>{doc.fileLabel}</span>
      <span>[CLICK_TO_ZOOM]</span>
    </div>
  </button>
);

const CREDENTIAL_DOCUMENTS: CredentialDocument[] = [
  {
    id: 'kec-character',
    badge: 'B.E. // 2020 — 2025',
    sectionTag: '// EDUCATION',
    title: 'Computer Engineering',
    issuer: 'Kantipur Engineering College, Dhapakhel, Lalitpur',
    imageSrc: '/images/character-certificate.jpeg',
    imageAlt: 'Kantipur Engineering College Character Certificate - Bijaya Kingring (Bachelor in Computer Engineering)',
    fileLabel: 'KEC_CHARACTER_CERT.jpeg',
    modalHeader: '// KANTIPUR_ENGINEERING_COLLEGE — S.No: 1347',
  },
  {
    id: 'nec-license',
    badge: 'NEC_REGISTERED // VERIFIED',
    sectionTag: '// ENGINEERING_LICENSE',
    title: 'Registered General Engineer',
    issuer: 'Nepal Engineering Council (Estd. under NEC Act 2055)',
    imageSrc: '/images/nec-license.jpeg',
    imageAlt: 'Nepal Engineering Council Registered General Engineer ID Card - Er. Bijaya Kingring (Reg. No. 99552)',
    fileLabel: 'NEC_ID_99552.jpeg',
    modalHeader: '// NEPAL_ENGINEERING_COUNCIL — REG_NO: 99552',
  },
  {
    id: 'mern-certificate',
    badge: 'CERTIFIED // 135_HOURS',
    sectionTag: '// MERN_CERTIFICATION',
    title: 'MERN Stack Certification',
    issuer: 'Broadway Infosys (ISO 9001:2015 Certified)',
    imageSrc: '/images/mern-certificate.jpeg',
    imageAlt: 'Broadway Infosys MERN Stack Certificate of Achievement - Bijaya Kingring (Cert. No. B66061000)',
    fileLabel: 'MERN_CERT_B66061000.jpeg',
    modalHeader: '// BROADWAY_INFOSYS — CERT_NO: B66061000',
  },
];

export const About: React.FC<AboutProps> = ({ aboutMe, education }) => {
  const [activeDocument, setActiveDocument] = useState<CredentialDocument | null>(null);
  const filteredEducation = education.filter((edu) => {
    const title = edu.title.toLowerCase();
    return !title.includes('mern stack certification') && !title.includes('computer engineering');
  });

  useEffect(() => {
    if (!activeDocument) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveDocument(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeDocument]);

  return (
    <section id="about" className="relative py-24 md:py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-12">
          <span className="text-[#16A34A] text-sm">01 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">ABOUT_ME</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="reveal">
            <div className="code-block p-6 relative">
              <div className="text-xs text-[#16A34A] mb-4">// career_summary.json</div>
              <pre className="text-sm leading-relaxed text-white/80">
                <span className="text-white/40">{'{'}</span>
                {"\n  "}<span className="text-white/40">"role"</span>: <span className="text-white">"{aboutMe.role}"</span>,
                {"\n  "}<span className="text-white/40">"education"</span>: <span className="text-white">"{aboutMe.education}"</span>,
                {"\n  "}<span className="text-white/40">"college"</span>: <span className="text-white">"{aboutMe.college}"</span>,
                {"\n  "}<span className="text-white/40">"gradYear"</span>: <span className="text-white">{aboutMe.gradYear}</span>,
                {"\n  "}<span className="text-white/40">"traits"</span>: [
                {aboutMe.traits.map((trait, idx) => (
                  <React.Fragment key={idx}>
                    {"\n    "}<span className="text-white">"{trait}"</span>
                    {idx < aboutMe.traits.length - 1 ? ',' : ''}
                  </React.Fragment>
                ))}
                {"\n  "}],
                {"\n  "}<span className="text-white/40">"focus"</span>: <span className="text-white">"{aboutMe.focus}"</span>
                {"\n"}<span className="text-white/40">{'}'}</span>
              </pre>
            </div>
          </div>

          <div className="reveal space-y-4 text-sm leading-relaxed text-white/70">
            <p>
              Enthusiastic and fast-learning <span className="text-white">{aboutMe.education}</span> graduate
              from {aboutMe.college}, eager to contribute to and grow with dynamic teams.
            </p>
            <p>
              Adaptable and solution-oriented, I thrive in {aboutMe.focus} and am always
              ready to tackle new challenges — from building scalable e-commerce platforms to fine-tuning
              language models.
            </p>
            <p>
              Currently focused on crafting performant full-stack applications with modern tooling
              and clean architecture.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-6">
              <div className="border border-white/10 p-4">
                <div className="text-3xl font-bold">{aboutMe.stats.yearsExperience}</div>
                <div className="text-xs text-white/40 mt-1">YEARS_EXPERIENCE</div>
              </div>
              <div className="border border-white/10 p-4">
                <div className="text-3xl font-bold">{aboutMe.stats.projectsShipped}</div>
                <div className="text-xs text-white/40 mt-1">PROJECTS_SHIPPED</div>
              </div>
              <div className="border border-white/10 p-4">
                <div className="text-3xl font-bold">{aboutMe.stats.techStacks}</div>
                <div className="text-xs text-white/40 mt-1">TECH_STACKS</div>
              </div>
              <div className="border border-white/10 p-4">
                <div className="text-3xl font-bold">{aboutMe.stats.curiosity}</div>
                <div className="text-xs text-white/40 mt-1">CURIOSITY</div>
              </div>
            </div>
          </div>
        </div>

        {/* EDUCATION */}
        <div className="mt-24 reveal">
          <h3 className="text-xl md:text-2xl font-bold mb-8 flex items-center gap-3">
            <span className="text-[#16A34A]">//</span> EDUCATION & CERTIFICATION
          </h3>

          {filteredEducation.length > 0 && (
            <div className={`mb-6 grid gap-6 ${filteredEducation.length > 1 ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
              {filteredEducation.map((edu, idx) => (
                <div key={idx} className="border border-white/10 p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 border border-white/20 flex items-center justify-center text-xl">
                      {edu.icon || '🎓'}
                    </div>
                    <span className="text-xs text-white/40">{edu.year}</span>
                  </div>
                  <h4 className="font-bold mb-1">{edu.title}</h4>
                  <p className="text-sm text-white/60">{edu.institution}</p>
                </div>
              ))}
            </div>
          )}

          {/* CREDENTIALS & DOCUMENTS */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CREDENTIAL_DOCUMENTS.map((doc) => (
              <div
                key={doc.id}
                className="border border-white/10 bg-[#0a0a0a] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-2 py-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                      {doc.badge}
                    </span>
                    <span className="text-[11px] text-[#16A34A]">{doc.sectionTag}</span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold tracking-tight">{doc.title}</h4>
                    <p className="text-xs text-white/60 mt-1">{doc.issuer}</p>
                  </div>
                </div>

                <DocumentPreview doc={doc} onSelect={setActiveDocument} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {activeDocument && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setActiveDocument(null)}
          role="dialog"
          aria-modal="true"
          aria-label={`${activeDocument.title} Preview`}
        >
          <div
            className="relative max-w-3xl w-full border border-white/20 bg-[#0a0a0a] p-4 md:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-4 text-xs">
              <div className="flex items-center gap-2 text-[#16A34A]">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                <span>{activeDocument.modalHeader}</span>
              </div>
              <button
                type="button"
                onClick={() => setActiveDocument(null)}
                className="border border-white/30 px-3 py-1 text-white/80 hover:bg-white hover:text-black transition-all"
              >
                CLOSE [ESC]
              </button>
            </div>
            <div className="border border-white/10 bg-white overflow-hidden">
              <img
                src={activeDocument.imageSrc}
                alt={activeDocument.imageAlt}
                className="w-full h-auto max-h-[80vh] object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default About;
