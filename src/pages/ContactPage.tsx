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
      <div className="contact-notes -mt-4 flex flex-col pt-2 sm:mt-0 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 sm:py-6 [@media(max-width:639px)_and_(max-height:600px)]:-mt-8">
        {CONTACT_NOTES.map(({ icon: Icon, heading, value, href, rotate }) => (
          <a
            key={heading}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            // Mobile shows the icon alone, so the link needs a spoken name.
            aria-label={`${heading}: ${value}`}
            className="sticky-note flex flex-col items-center justify-center gap-2 bg-[var(--card-surface)] text-center transition-transform duration-300 hover:!rotate-0 max-sm:odd:self-start max-sm:even:self-end sm:w-56 sm:px-6 sm:py-8"
            style={{ transform: `rotate(${rotate}deg)` }}
          >
            <div className="sticky-tape" />
            <Icon className="size-[20px] text-accent max-sm:size-8" />
            <p className="scrapbook-title text-xl max-sm:hidden">{heading}</p>
            <p className="handwritten break-all text-base text-[var(--matcha-dark)] max-sm:hidden">
              {value}
            </p>
          </a>
        ))}
      </div>
    </PageShell>
  );
}
