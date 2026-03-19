import type { ReactNode } from 'react';
import Header from '../../../app/components/Header';
import Footer from '../../../app/components/Footer';

/** Shared wrapper for all public-facing pages (public homepage + public family pages). */
export function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Header />
      {children}
      <Footer />
    </>
  );
}
