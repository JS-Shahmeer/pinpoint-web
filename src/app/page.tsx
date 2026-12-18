import { ArrowUpRight, Button } from "@/components/ui/Button";

// Placeholder: the Home page sections are built in the next module.
export default function Home() {
  return (
    <section className="container-site pt-24 lg:pt-36">
      <h1 className="font-display max-w-4xl text-5xl leading-[1.05] font-semibold tracking-tight sm:text-7xl lg:text-[5rem]">
        Pinpointing ideas <span className="text-orange">✦</span> into real stories
      </h1>
      <p className="mt-6 max-w-xl text-muted">
        Project setup is in place: brand colors, fonts, header, menu and footer. The Home page sections come next.
      </p>
      <div className="mt-10 flex flex-wrap gap-3">
        <Button href="/contact" variant="accent" icon={<ArrowUpRight />}>
          Start a project
        </Button>
        <Button href="/portfolio" variant="solid">
          See our work
        </Button>
      </div>
    </section>
  );
}
