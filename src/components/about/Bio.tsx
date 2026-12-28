import { GlassCard } from "../ui/GlassCard";
import { JourneyScroll } from "./JourneyScroll";

export function Bio() {
  return (
    <div className="space-y-6">
      {/* Placeholder: hidden on mobile, where it also gives up its spacing. */}
      <GlassCard className="max-sm:hidden max-sm:[&+*]:mt-0">
        <h2 className="font-display text-lg text-neutral-100 mb-4">
          TODO: Section Title
        </h2>
        <p className="font-body text-xs text-neutral-400 leading-relaxed">
          <em>TODO: placeholder content goes here.</em>
        </p>
      </GlassCard>

      <JourneyScroll />
    </div>
  );
}
