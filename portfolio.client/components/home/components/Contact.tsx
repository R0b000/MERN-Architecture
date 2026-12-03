import React from 'react';

interface ContactProps {
  contact: {
    name: string;
    role: string;
    phone: string;
    email: string;
    location: string;
    githubUrl?: string;
    linkedinUrl?: string;
    available: boolean;
  };
  formData: {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
  setFormData: React.Dispatch<React.SetStateAction<{
    name: string;
    email: string;
    subject: string;
    message: string;
  }>>;
  handleContactSubmit: (e: React.FormEvent) => void;
  formStatus: string;
}

const GitHubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export const Contact: React.FC<ContactProps> = ({
  contact,
  formData,
  setFormData,
  handleContactSubmit,
  formStatus,
}) => {
  const githubUrl = contact.githubUrl || 'https://github.com/R0b000';
  const linkedinUrl = contact.linkedinUrl || 'https://www.linkedin.com';

  return (
    <section id="contact" className="relative py-24 md:py-32 px-6 border-t border-white/10">
      <div className="max-w-6xl mx-auto">
        <div className="reveal flex items-center gap-4 mb-6">
          <span className="text-[#16A34A] text-sm">05 //</span>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">CONTACT</h2>
          <div className="flex-1 h-px bg-white/10"></div>
        </div>
        <div className="reveal text-sm text-[#16A34A] mb-12">
          // let's build something together
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="reveal">
            <div className="code-block p-6 mb-6">
              <div className="text-xs text-[#16A34A] mb-4">// contact_info.json</div>
              <pre className="text-sm leading-loose text-white/80">{`{
  "name": "${contact.name}",
  "role": "${contact.role}",
  "phone": "${contact.phone}",
  "email": "${contact.email}",
  "github": "github.com/R0b000",
  "location": "${contact.location}",
  "available": ${contact.available}
}`}</pre>
            </div>

            <div className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-white/10 p-4 hover:border-white/40 transition-all group"
                >
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all shrink-0">
                    <GitHubIcon />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-white/40">GITHUB</div>
                    <div className="text-sm truncate">github.com/R0b000</div>
                  </div>
                </a>
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-3 border border-white/10 p-4 hover:border-white/40 transition-all group"
                >
                  <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all shrink-0">
                    <LinkedInIcon />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs text-white/40">LINKEDIN</div>
                    <div className="text-sm truncate">Connect on LinkedIn →</div>
                  </div>
                </a>
              </div>
              <a href={`mailto:${contact.email}`} className="flex items-center gap-4 border border-white/10 p-4 hover:border-white/40 transition-all group">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">✉</div>
                <div>
                  <div className="text-xs text-white/40">EMAIL</div>
                  <div className="text-sm">{contact.email}</div>
                </div>
              </a>
              <a href={`tel:${contact.phone}`} className="flex items-center gap-4 border border-white/10 p-4 hover:border-white/40 transition-all group">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-all">☎</div>
                <div>
                  <div className="text-xs text-white/40">PHONE</div>
                  <div className="text-sm">{contact.phone}</div>
                </div>
              </a>
              <div className="flex items-center gap-4 border border-white/10 p-4">
                <div className="w-10 h-10 border border-white/20 flex items-center justify-center">📍</div>
                <div>
                  <div className="text-xs text-white/40">LOCATION</div>
                  <div className="text-sm">{contact.location}</div>
                </div>
              </div>
            </div>
          </div>

          <div className="reveal">
            <form onSubmit={handleContactSubmit} id="contactForm" className="space-y-4">
              <div>
                <label className="text-xs text-[#16A34A] block mb-2">// your_name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="form-input"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="text-xs text-[#16A34A] block mb-2">// your_email</label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="form-input"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="text-xs text-[#16A34A] block mb-2">// subject</label>
                <input
                  type="text"
                  required
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="form-input"
                  placeholder="Project inquiry"
                />
              </div>
              <div>
                <label className="text-xs text-[#16A34A] block mb-2">// message</label>
                <textarea
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="form-input"
                  placeholder="Tell me about your project..."
                ></textarea>
              </div>
              <button type="submit" className="w-full bg-white text-black py-3 text-sm font-medium hover:bg-white/90 transition-all flex items-center justify-center gap-2 group">
                SEND_MESSAGE
                <span className="group-hover:translate-x-1 transition-transform">→</span>
              </button>
              {formStatus && <div id="formStatus" className="text-xs text-center text-white/60 mt-2">{formStatus}</div>}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
