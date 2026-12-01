import { Arrow, Label, Title } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-dvh flex-col justify-end bg-tannin px-5 pb-16 text-paper md:px-10">
      <Label className="mb-5 opacity-70">404</Label>
      <Title className="max-w-[12ch] text-[clamp(2.72rem,5.8vw,5.8rem)] leading-[0.94]">This one was made once.</Title>
      <p className="mt-6 text-lg">The page you were looking for isn&apos;t here.</p>
      <Arrow href="/" className="mt-8">
        Back to the beginning
      </Arrow>
    </section>
  );
}
