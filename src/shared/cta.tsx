import { Button } from '@/components/ui/button';
import Link from 'next/link';
import React from 'react';

const CTA = () => {
  return (
    <div>
      <section className="border-t border-border bg-primary/5 dark:bg-primary/10">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 py-16 sm:py-24 text-center">
          <h2 className="text-balance text-2xl sm:text-3xl font-semibold tracking-tight">
            Ready to get something fixed?
          </h2>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground">
            Post a job, compare technicians, and book the right one in minutes.
          </p>
          <div className="mt-7 flex flex-col sm:flex-row justify-center gap-3">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90"
              asChild
            >
              <Link href="/technician">Get started</Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/support">Talk to support</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CTA;