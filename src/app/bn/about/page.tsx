import React from 'react';
import { Metadata } from 'next';
import AboutPageView from '@/components/about/AboutPageView';
import { getCategories, getBrands, getLocations, getSiteSettings } from '@/lib/db';
import { buildPageMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: 'আমাদের সম্পর্কে ও যোগাযোগ | Applianceseva',
    description: 'Applianceseva (প্রোঃ দীপ্সন মোল্লা), স্বাধীন মাল্টি-ব্র্যান্ড ডোরস্টেপ অ্যাপ্লায়েন্স মেরামত পরিষেবা। মোল্লা ও শেখপাড়া, কান্তাবেড়িয়া, উলুবেড়িয়া, হাওড়া, পশ্চিমবঙ্গ ৭১১৩১৬। কল/হোয়াটসঅ্যাপ 6291674186।',
    path: '/about',
    lang: 'bn'
  });
}

export default async function BengaliAboutPage() {
  const [categories, brands, locations, settings] = await Promise.all([
    getCategories(),
    getBrands(),
    getLocations(),
    getSiteSettings()
  ]);

  return <AboutPageView categories={categories} brands={brands} locations={locations} settings={settings} lang="bn" />;
}
