import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-site pt-24 lg:pt-36">
      <p className="text-orange">404</p>
      <h1 className="font-display mt-2 text-5xl font-semibold tracking-tight sm:text-7xl">Coming soon</h1>
      <p className="mt-6 max-w-xl text-muted">This page is part of an upcoming module.</p>
      <div className="mt-10">
        <Button href="/" variant="solid">
          Back home
        </Button>
      </div>
    </section>
  );
}
