'use client';

import React, { useState } from 'react';
import Header from '@/components/header/Header';
import LocationBar from '@/components/header/LocationBar';
import Footer from '@/components/footer/Footer';
import SearchModal from '@/components/search/SearchModal';
import BookingModal from '@/components/modal/BookingModal';
import { Category, Brand, LocationItem, SiteSettings, Language } from '@/lib/types';
import { Phone, MessageCircle, MapPin, Clock, User, ShieldCheck } from 'lucide-react';

interface AboutPageViewProps {
  categories: Category[];
  brands: Brand[];
  locations: LocationItem[];
  settings: SiteSettings;
  lang: Language;
}

export default function AboutPageView({ categories, brands, locations, settings, lang }: AboutPageViewProps) {
  const isBn = lang === 'bn';
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  const phoneHref = `tel:${settings.phone.replace(/\s+/g, '')}`;
  const whatsappUrl = `https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`;

  const h2: React.CSSProperties = { fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-text-main)', margin: '28px 0 10px' };
  const p: React.CSSProperties = { fontSize: '0.975rem', color: 'var(--color-text-muted)', lineHeight: 1.7, margin: '0 0 10px' };
  const row: React.CSSProperties = { display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.95rem', color: 'var(--color-text-main)', marginBottom: '10px' };

  return (
    <>
      <LocationBar locations={locations} lang={lang} />
      <Header
        categories={categories}
        lang={lang}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBooking={() => setIsBookingOpen(true)}
        phone={settings.phone}
        whatsapp={settings.whatsapp}
      />

      <main style={{ backgroundColor: 'var(--color-bg-warm)', padding: '48px 0' }}>
        <div className="container" style={{ maxWidth: '820px' }}>
          <div
            style={{
              backgroundColor: 'var(--color-bg-card)',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--color-border)',
              padding: 'clamp(24px, 5vw, 48px)',
              boxShadow: 'var(--shadow-xs)'
            }}
          >
            <h1 style={{ fontSize: 'clamp(1.75rem, 4vw, 2.25rem)', fontWeight: 800, color: 'var(--color-text-main)', marginBottom: '12px' }}>
              {isBn ? 'আমাদের সম্পর্কে ও যোগাযোগ' : 'About Us & Contact'}
            </h1>

            <p style={p}>
              {isBn
                ? 'Applianceseva কলকাতা ও হাওড়ায় একটি স্বাধীন মাল্টি-ব্র্যান্ড ডোরস্টেপ হোম অ্যাপ্লায়েন্স মেরামত পরিষেবা। আমরা এসি, ফ্রিজ, ওয়াশিং মেশিন, মাইক্রোওয়েভ ওভেন ও এলইডি টিভি মেরামত করি।'
                : 'Applianceseva is an independent multi-brand doorstep home appliance repair service serving Kolkata & Howrah. We repair air conditioners, refrigerators, washing machines, microwave ovens and LED TVs.'}
            </p>

            <div
              role="note"
              style={{
                margin: '16px 0',
                padding: '12px 16px',
                borderRadius: '10px',
                border: '1px solid #fcd34d',
                backgroundColor: '#fffbeb',
                color: '#78350f',
                fontSize: '0.92rem',
                lineHeight: 1.6
              }}
            >
              <ShieldCheck size={16} style={{ verticalAlign: 'middle', marginRight: '6px' }} />
              {isBn
                ? 'Applianceseva একটি স্বাধীন মাল্টি-ব্র্যান্ড মেরামত পরিষেবা। আমরা কোনো অ্যাপ্লায়েন্স ব্র্যান্ড বা নির্মাতা সংস্থার অনুমোদিত সার্ভিস সেন্টার নই এবং তাদের সঙ্গে আমাদের কোনো সম্পর্ক নেই। ব্র্যান্ডের নাম শুধুমাত্র আমরা যে অ্যাপ্লায়েন্স মেরামত করি তা বোঝাতে ব্যবহার করা হয়েছে।'
                : 'Applianceseva is an independent multi-brand repair service. We are not an authorised service centre of, or affiliated with, any appliance brand or manufacturer. Brand names are used only to describe the appliances we repair.'}
            </div>

            <h2 style={h2}>{isBn ? 'ব্যবসার তথ্য' : 'Business Details'}</h2>
            <div style={row}>
              <User size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '3px' }} />
              <span>{isBn ? 'Applianceseva (প্রোঃ দীপ্সন মোল্লা)' : 'Applianceseva (Prop. Dipshon Mollah)'}</span>
            </div>
            <div style={row}>
              <MapPin size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '3px' }} />
              <span>
                {isBn
                  ? 'মোল্লা ও শেখপাড়া, কান্তাবেড়িয়া, উলুবেড়িয়া, হাওড়া, পশ্চিমবঙ্গ ৭১১৩১৬'
                  : 'Molla & Sekhapara, Kantaberia, Uluberia, Howrah, West Bengal 711316'}
              </span>
            </div>
            <div style={row}>
              <Phone size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '3px' }} />
              <span>
                {isBn ? 'কল / হোয়াটসঅ্যাপ: ' : 'Call / WhatsApp: '}
                <a href={phoneHref} style={{ color: 'var(--color-primary)', fontWeight: 700, textDecoration: 'none' }}>
                  6291674186
                </a>
              </span>
            </div>
            <div style={row}>
              <Clock size={18} style={{ color: 'var(--color-primary)', flexShrink: 0, marginTop: '3px' }} />
              <span>{isBn ? 'খোলা: সকাল ৮টা – রাত ৯টা, সপ্তাহে ৭ দিন' : 'Open 8 AM–9 PM, all 7 days'}</span>
            </div>
            <p style={{ ...p, fontWeight: 700, color: 'var(--color-text-main)' }}>{isBn ? 'কলকাতা ও হাওড়ায় পরিষেবা' : 'Serving Kolkata & Howrah'}</p>

            <h2 style={h2}>{isBn ? 'আমাদের কাজের নিয়ম' : 'How We Work'}</h2>
            <p style={p}>
              {isBn
                ? 'টেকনিশিয়ান আপনার বাড়িতে এসে সমস্যা পরীক্ষা করেন এবং কাজ শুরুর আগে খরচের স্পষ্ট কোটেশন দেন। আপনার অনুমোদনের পরেই মেরামত শুরু হয়। প্রতিটি সম্পন্ন মেরামতে ৯০ দিনের সার্ভিস ওয়ারেন্টি দেওয়া হয়।'
                : 'Our technician visits your home, inspects the problem and gives an upfront quote before any work. Repairs start only after your approval. Every completed repair comes with a 90-day service warranty.'}
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginTop: '24px' }}>
              <a
                href={phoneHref}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#dc2626',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '12px 22px',
                  borderRadius: '10px',
                  textDecoration: 'none'
                }}
              >
                <Phone size={18} />
                <span>{isBn ? 'Applianceseva-তে কল করুন' : 'Call Applianceseva'}</span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  backgroundColor: '#25D366',
                  color: '#ffffff',
                  fontWeight: 700,
                  padding: '12px 22px',
                  borderRadius: '10px',
                  textDecoration: 'none'
                }}
              >
                <MessageCircle size={18} />
                <span>{isBn ? 'হোয়াটসঅ্যাপ করুন' : 'WhatsApp Us'}</span>
              </a>
            </div>
          </div>
        </div>
      </main>

      <Footer categories={categories} locations={locations} settings={settings} lang={lang} />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        categories={categories}
        problems={[]}
        keywords={[]}
        lang={lang}
      />
      <BookingModal
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        categories={categories}
        brands={brands}
        lang={lang}
      />
    </>
  );
}
