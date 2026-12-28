import { PageShell } from "../components/layout/PageShell";

export function HomePage() {
  return (
    <PageShell centreTitle title="Hello">
      <div className="space-y-1">
        <p className="font-mono text-sm text-neutral-500 leading-relaxed">
          Welcome to my website. I'm Iona, a Software Engineer & UX Designer
          from Edinburgh.
        </p>
        <p className="font-mono text-sm text-neutral-500 leading-relaxed">
          I build websites people love, and apps engineers actually want to use.
        </p>
      </div>
    </PageShell>
  );
}
