import React from 'react';
import SEO from '../components/atoms/SEO.jsx';
import Button from '../components/atoms/Button.jsx';

export default function NotFoundPage() {
  return (
    <>
      <SEO title="Page Not Found" path="/404" noindex />
      <section className="section-padding editorial-container flex flex-col items-center text-center">
        <span className="text-xs font-semibold uppercase tracking-[0.22em] text-terracotta">
          404
        </span>
        <h1 className="mt-3 font-serif text-4xl font-medium text-espresso sm:text-5xl">
          This page could not be found
        </h1>
        <p className="mt-3 max-w-md text-base text-mocha">
          Let us guide you back to our menu, catering packages, or quote inquiry page.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button to="/" variant="primary">
            Back to Home
          </Button>
          <Button to="/menu" variant="secondary">
            View Menu
          </Button>
          <Button to="/contact" variant="ghost">
            Request a Quote
          </Button>
        </div>
      </section>
    </>
  );
}
