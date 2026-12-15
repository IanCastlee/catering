import React from 'react';
import { eventTypes, packages } from './data/dummyData.js';
import PageLayout from './components/templates/PageLayout.jsx';
import HomePage from './pages/HomePage.jsx';
import MenuPage from './pages/MenuPage.jsx';
import PackagesPage from './pages/PackagesPage.jsx';
import PackageDetailPage from './pages/PackageDetailPage.jsx';
import AvailabilityPage from './pages/AvailabilityPage.jsx';
import EventsPage from './pages/EventsPage.jsx';
import EventDetailPage from './pages/EventDetailPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import AboutPage from './pages/AboutPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import AdminPage from './pages/AdminPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';

export const routes = [
  {
    path: '/',
    element: <PageLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'menu',
        element: <MenuPage />,
      },
      {
        path: 'packages',
        element: <PackagesPage />,
      },
      {
        path: 'packages/:slug',
        element: <PackageDetailPage />,
        getStaticPaths: () => packages.map((pkg) => `packages/${pkg.slug}`),
      },
      {
        path: 'availability',
        element: <AvailabilityPage />,
      },
      {
        path: 'events',
        element: <EventsPage />,
      },
      {
        path: 'events/:slug',
        element: <EventDetailPage />,
        getStaticPaths: () => eventTypes.map((ev) => `events/${ev.slug}`),
      },
      {
        path: 'gallery',
        element: <GalleryPage />,
      },
      {
        path: 'about',
        element: <AboutPage />,
      },
      {
        path: 'contact',
        element: <ContactPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminPage />,
  },
];
