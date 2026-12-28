import { Send, Mail, Linkedin, Github } from "lucide-react";
import { PageShell } from "../components/layout/PageShell";

interface ContactNote {
  icon: typeof Mail;
  heading: string;
  value: string;
  href: string;
  rotate: number;
}

const CONTACT_NOTES: ContactNote[] = [
  {
    icon: Mail,
    heading: "say hello!",
    value: "hello.ionakate@gmail.com",
    href: "mailto:hello.ionakate@gmail.com",
    rotate: -3,
  },
  {
    icon: Linkedin,
    heading: "connect with me",
    value: "/in/ionawatson",
    href: "https://www.linkedin.com/in/ionawatson/",
    rotate: 2.5,
  },
  {
    icon: Github,
    heading: "see my code",
    value: "@debug-doddsi",
    href: "https://github.com/debug-doddsi",
    rotate: -2,
  },
];

export function ContactPage() {
  return (
    <PageShell
      centreTitle
      title="Contact"
      subtitle="Want to work together, or just say hello? Find me here."
      icon={<Send size={28} />}
      maxWidthClassName="max-w-3xl"
    >
      <div className="contact-notes -mt-4 flex flex-col gap-3 pt-2 [@media(max-width:639px)_and_(max-height:600px)]:-mt-10 [@media(max-width:639px)_and_(max-height:600px)]:gap-2 sm:mt-0 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 sm:py-6">
        {CONTACT_NOTES.map(({ icon: Icon, heading, value, href, rotate }) => (
          <a
            key={heading}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            className="sticky-note flex w-44 flex-col items-center gap-0.5 bg-[var(--card-surface)] px-2 py-1.5 text-center [@media(max-width:639px)_and_(max-height:600px)]:py-1 max-sm:odd:self-start max-sm:even:self-end sm:w-56 sm:gap-2 sm:px-6 sm:py-8 transition-transform duration-300 hover:!rotate-0"
            style={{ transform: `rotate(${rotate}deg)` }}
          >
            <div className="sticky-tape" />
            {/* Icon sits beside the heading on short mobile screens (see index.css). */}
            <div className="contact-note-head flex items-center gap-2 sm:flex-col">
              <Icon size={20} className="size-4 text-accent sm:size-5" />
              <p className="scrapbook-title max-sm:!mb-0 max-sm:!text-[22px] sm:text-xl">
                {heading}
              </p>
            </div>
            <p className="contact-note-value handwritten text-sm text-[var(--matcha-dark)] break-all sm:text-base">
              {value}
            </p>
          </a>
        ))}
      </div>
    </PageShell>
  );
}
