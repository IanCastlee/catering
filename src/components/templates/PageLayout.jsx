import React from 'react';
import { Outlet, ScrollRestoration } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from '../organisms/Navbar.jsx';
import Footer from '../organisms/Footer.jsx';
import FloatingContact from '../organisms/FloatingContact.jsx';
import MobileBottomNav from '../organisms/MobileBottomNav.jsx';

export default function PageLayout() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-cream text-espresso">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-espresso focus:px-4 focus:py-2 focus:text-sm focus:text-cream"
        >
          Skip to main content
        </a>
        <Navbar />
        <main id="main-content" className="flex-1 pb-24 lg:pb-0">
          <Outlet />
        </main>
        <Footer />
        <FloatingContact />
        <MobileBottomNav />
        <ScrollRestoration />
      </div>
    </MotionConfig>
  );
}
