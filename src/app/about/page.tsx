import React from 'react';
import { Metadata } from 'next';
import AboutPageView from '@/components/about/AboutPageView';
import { getCategories, getBrands, getLocations, getSiteSettings } from '@/lib/db';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'About Us & Contact | Applianceseva',
    description: 'Applianceseva (Prop. Dipshon Mollah), independent multi-brand doorstep appliance repair service. Molla & Sekhapara, Kantaberia, Uluberia, Howrah, West Bengal 711316. Call/WhatsApp 6291674186.',
    path: '/about',
    lang: 'en'
  });
}

export default async function AboutPage() {
  const [categories, brands, locations, settings] = await Promise.all([
    getCategories(),
    getBrands(),
    getLocations(),
    getSiteSettings()
  ]);

  return <AboutPageView categories={categories} brands={brands} locations={locations} settings={settings} lang="en" />;
}
