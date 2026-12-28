import { PageShell } from "../components/layout/PageShell";
import { GlassCard } from "../components/ui/GlassCard";
import { Bio } from "../components/about/Bio";
import { Education } from "../components/about/Education";
import { Experience } from "../components/about/Experience";
import { TechLoop } from "../components/about/TechLoop";
import { Heart } from "lucide-react";

export function AboutPage() {
  return (
    <div className="relative">
      <PageShell
        title="About"
        centreTitle
        subtitle="Who I am, what I do, where I've been and what I've learned along the way."
        subtitleMobileOnly
      >
        {/* On mobile the order is story, education, work (with its note),
            then tech stack. */}
        <div className="space-y-8 max-sm:flex max-sm:flex-col max-sm:gap-4 max-sm:space-y-0">
          <Bio />

          <GlassCard className="flex items-start gap-3 p-4 max-sm:order-2">
            <Heart size={15} className="mt-0.5 shrink-0 text-accent" />
            <p className="font-body text-xs leading-relaxed text-neutral-300">
              Due to the nature of my work, I can't share specific details about
              the projects I've worked on, but here's a general overview of my
              professional experience.
            </p>
          </GlassCard>

          <div className="max-sm:order-1">
            <Education />
          </div>
          <div className="max-sm:order-3">
            <Experience />
          </div>

          <GlassCard className="max-sm:order-4 max-sm:p-4">
            <h3 className="font-display text-lg text-neutral-100 mb-3">
              Tech Stack
            </h3>
            <TechLoop />
          </GlassCard>
        </div>
      </PageShell>
    </div>
  );
}
