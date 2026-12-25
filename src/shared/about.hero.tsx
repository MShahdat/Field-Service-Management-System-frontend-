
import { Button } from '@/components/ui/button';
import { Eyebrow } from './how';
import Link from 'next/dist/client/link';

const AboutHero = () => {
  return (
    <div className="bg-background text-foreground">
      <section className="mx-auto max-w-5xl px-4 sm:px-6 pt-16 sm:pt-24 pb-14 sm:pb-16 text-center">
        <Eyebrow>Our story</Eyebrow>
        <h1 className="mt-6 text-balance text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight">
          Every home,
          <br />
          <span className="text-primary">one call away.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-balance text-base sm:text-lg leading-relaxed text-muted-foreground">
          FieldDesk connects homeowners with vetted, local technicians for
          everything from a leaky faucet to a full rewiring job — booked in
          minutes, tracked in real time, paid for with a tap.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          <Button
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
            asChild
          >
            <Link href="/technician">Browse services</Link>
          </Button>
          <Button size="lg" variant="outline" className="border-border" asChild>
            <Link href="/register">Become a technician</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default AboutHero;