import { PageShell } from "../components/layout/PageShell";

export function HomePage() {
  return (
    <PageShell
      centreTitle
      title={
        <>
          <span className="sm:hidden">Hello</span>
          <span className="hidden sm:inline">Hello, I'm Iona</span>
        </>
      }
    >
      <div className="space-y-1">
        <p className="font-mono text-sm text-neutral-500 leading-relaxed">
          <span className="sm:hidden">
            Welcome to my website. I'm Iona, a Software Engineer & UX Designer
            from Edinburgh.
          </span>
          <span className="hidden sm:inline">
            I'm a Software Engineer & UX Designer.
          </span>
        </p>
        <p className="font-mono text-sm text-neutral-500 leading-relaxed">
          I build websites people love, and apps engineers actually want to use.
        </p>
      </div>
    </PageShell>
  );
}
