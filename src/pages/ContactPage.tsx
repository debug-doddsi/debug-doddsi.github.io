import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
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

// Matches Tailwind's `sm` breakpoint.
const MOBILE_QUERY = "(max-width: 639px)";

export function ContactPage() {
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia(MOBILE_QUERY).matches,
  );
  // On mobile the notes can be dragged anywhere on the coloured square.
  const listRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<Element | null>(null);
  const pressedAt = useRef({ x: 0, y: 0 });
  // The note touched last sits on top of the others.
  const [topNote, setTopNote] = useState<string | null>(null);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const update = () => setIsMobile(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    boardRef.current = listRef.current?.closest(".folder-frame") ?? null;
  }, []);

  return (
    <PageShell
      centreTitle
      title="Contact"
      subtitle="Want to work together, or just say hello? Find me here."
      icon={<Send size={28} />}
      maxWidthClassName="max-w-3xl"
    >
      <div
        ref={listRef}
        className="contact-notes -mt-4 flex flex-col pt-2 sm:mt-0 sm:flex-row sm:flex-wrap sm:justify-center sm:gap-8 sm:py-6 [@media(max-width:639px)_and_(max-height:600px)]:-mt-9"
      >
        {CONTACT_NOTES.map(({ icon: Icon, heading, value, href, rotate }) => (
          <motion.a
            // Remount across the breakpoint so dragged positions don't stick.
            key={`${heading}-${isMobile}`}
            drag={isMobile}
            dragConstraints={boardRef}
            dragElastic={0.1}
            dragMomentum={false}
            whileDrag={{ scale: 1.08 }}
            draggable={false}
            onPointerDown={(event) => {
              pressedAt.current = { x: event.clientX, y: event.clientY };
              setTopNote(heading);
            }}
            // Letting go after a drag must not open the link.
            onClick={(event) => {
              const moved = Math.hypot(
                event.clientX - pressedAt.current.x,
                event.clientY - pressedAt.current.y,
              );
              if (isMobile && event.detail > 0 && moved > 6) {
                event.preventDefault();
              }
            }}
            href={href}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
            // Mobile shows the icon alone, so the link needs a spoken name.
            aria-label={`${heading}: ${value}`}
            className="sticky-note flex flex-col items-center justify-center gap-2 bg-[var(--card-surface)] text-center max-sm:cursor-grab max-sm:touch-none max-sm:select-none max-sm:[-webkit-touch-callout:none] sm:transition-transform sm:duration-300 sm:hover:!rotate-0 max-sm:odd:self-start max-sm:even:self-end sm:w-56 sm:px-6 sm:py-8"
            style={{ rotate, zIndex: topNote === heading ? 10 : 1 }}
          >
            <div className="sticky-tape" />
            <Icon className="size-[20px] text-accent max-sm:size-8" />
            <p className="scrapbook-title text-xl max-sm:hidden">{heading}</p>
            <p className="handwritten break-all text-base text-[var(--matcha-dark)] max-sm:hidden">
              {value}
            </p>
          </motion.a>
        ))}
      </div>
    </PageShell>
  );
}
