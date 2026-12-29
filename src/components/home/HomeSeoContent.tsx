'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, ShieldCheck, Wrench, Clock, CheckCircle2, ChevronRight, Snowflake, Refrigerator, Disc3, Radio, Tv } from 'lucide-react';
import { Language } from '@/lib/types';
import { kolkataTopHubs } from '@/lib/seo-data';
import { cleanVisibleText } from '@/lib/visible-copy';

interface HomeSeoContentProps {
  lang: Language;
  onOpenBooking: () => void;
}

export default function HomeSeoContent({ lang, onOpenBooking }: HomeSeoContentProps) {
  const isBn = lang === 'bn';

  const appliances = [
    {
      title: isBn ? 'স্প্লিট ও উইন্ডো এসি মেরামত' : 'Split & Window AC Repair',
      slug: 'ac-repair',
      icon: Snowflake,
      desc: isBn
        ? 'গ্যাস চার্জিং, কুলিং সমস্যা, ওয়াটার লিকেজ, কম্প্রেসর ও পিসিবি রিপেয়ার।'
        : 'Gas refilling (R32/R410A), water leakage fixing, PCB repair, and compressor replacement.'
    },
    {
      title: isBn ? 'রেফ্রিজারেটর মেরামত' : 'Refrigerator Repair',
      slug: 'fridge-repair',
      icon: Refrigerator,
      desc: isBn
        ? 'সিঙ্গেল ও ডাবল ডোর ফ্রিজের কুলিং না হওয়া, ডিফ্রোস্ট ফল্ট এবং গ্যাস লিকেজ সমাধান।'
        : 'Single & double door fridge not cooling, defrost sensor faults, and compressor issues.'
    },
    {
      title: isBn ? 'ওয়াশিং মেশিন সার্ভিস' : 'Washing Machine Repair',
      slug: 'washing-machine-repair',
      icon: Disc3,
      desc: isBn
        ? 'ফ্রন্ট ও টপ লোড ড্রাম নয়েজ, ড্রেন পাম্প সমস্যা, মোটরের কাজ এবং ই-কোড এরর ফিক্স।'
        : 'Front load & top load drum spinning problems, drain motor failure, and error code fixes.'
    },
    {
      title: isBn ? 'মাইক্রোওয়েভ ওভেন মেরামত' : 'Microwave Oven Service',
      slug: 'microwave-repair',
      icon: Radio,
      desc: isBn
        ? 'খাবার গরম না হওয়া, স্পার্কিং, ম্যাগনেট্রন ও টাচপ্যাড বাটন সারভিসিং।'
        : 'Microwave not heating food, sparking inside cavity, magnetron issues, and touchpad repairs.'
    },
    {
      title: isBn ? 'স্মার্ট এলইডি টিভি মেরামত' : 'Smart LED TV Repair',
      slug: 'led-tv-repair',
      icon: Tv,
      desc: isBn
        ? 'ডিসপ্লেতে দাগ, নো-পিকচার সাউন্ড ওকে, ব্যাকলাইট চেঞ্জ এবং মাদারবোর্ড মেরামত।'
        : 'Display vertical lines, sound working but no picture, backlight replacement, and board repair.'
    }
  ];

  return (
    <section
      aria-label="SEO Doorstep Appliance Repair Guide"
      style={{
        backgroundColor: 'var(--color-bg-base)',
        borderTop: '1px solid var(--color-border-light)',
        borderBottom: '1px solid var(--color-border-light)',
        padding: 'clamp(44px, 6vw, 72px) 0'
      }}
    >
      <div className="container">
        {/* SEO Main Heading & Lead Narrative */}
        <div style={{ maxWidth: '920px', margin: '0 auto 48px auto', textAlign: 'center' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '6px 14px',
              borderRadius: '999px',
              backgroundColor: 'var(--color-primary-light)',
              color: 'var(--color-primary-dark)',
              fontSize: '0.8125rem',
              fontWeight: 700,
              marginBottom: '14px'
            }}
          >
            <ShieldCheck size={16} />
            <span>
              {isBn
                ? 'স্বাধীন ডোরস্টেপ মেরামত পরিষেবা • পশ্চিমবঙ্গ'
                : 'Trusted Doorstep Repair Network • West Bengal'}
            </span>
          </div>

          <h2
            style={{
              fontSize: 'clamp(1.75rem, 3.5vw, 2.5rem)',
              fontWeight: 800,
              color: 'var(--color-text-main)',
              letterSpacing: '-0.02em',
              lineHeight: 1.25,
              marginBottom: '18px'
            }}
          >
            {isBn
              ? cleanVisibleText('হোম অ্যাপ্লায়েন্স কেয়ার ইন্ডিয়া (Home Appliance Care India) — ভারত ও পশ্চিমবঙ্গের বিশ্বস্ত ডোরস্টেপ রিপেয়ার নেটওয়ার্ক')
              : cleanVisibleText('Home Appliance Care India — India’s Trusted Doorstep Home Appliance Repair & Care Network')}
          </h2>

          <p
            style={{
              fontSize: 'clamp(0.9375rem, 1.8vw, 1.0625rem)',
              color: 'var(--color-text-muted)',
              lineHeight: 1.7,
              textAlign: 'left',
              marginBottom: '16px'
            }}
          >
            {isBn
              ? cleanVisibleText('হোম অ্যাপ্লায়েন্স কেয়ার ইন্ডিয়া (Home Appliance Care India) হল ভারতের অন্যতম বিশ্বস্ত ও দ্রুততম মাল্টি-ব্র্যান্ড ডোরস্টেপ হোম অ্যাপ্লায়েন্স সার্ভিসিং নেটওয়ার্ক। আমাদের অভিজ্ঞ ও প্রত্যয়িত ইঞ্জিনিয়াররা এয়ার কন্ডিশনার (AC), রেফ্রিজারেটর (ফ্রিজ), ওয়াশিং মেশিন, মাইক্রোওয়েভ ওভেন এবং স্মার্ট এলইডি টিভির যাবতীয় জটিল সমস্যা মাত্র ৯০ মিনিটে আপনার বাড়িতে পৌঁছে নিখুঁতভাবে সমাধান করেন। স্বচ্ছ ও সাশ্রয়ী সার্ভিস চার্জে শতভাগ স্পষ্ট ডায়াগনোসিস ও কোটেশন প্রদান করা হয়।')
              : cleanVisibleText('Home Appliance Care India is India and West Bengal’s premier multi-brand doorstep home appliance repair and maintenance service network. When critical household appliances breakdown unexpectedly—whether an AC not cooling during scorching summer heat, a refrigerator compressor failure, or a noisy washing machine drum—Home Appliance Care India dispatches certified engineering technicians right to your doorstep within 90 minutes. With transparent upfront pricing, honest repair estimates, and guaranteed 100% OEM spare parts, we ensure seamless care for every home.')}
          </p>

          <p
            style={{
              fontSize: 'clamp(0.875rem, 1.6vw, 1rem)',
              color: 'var(--color-text-muted)',
              lineHeight: 1.7,
              textAlign: 'left'
            }}
          >
            {isBn
              ? cleanVisibleText('ব্যারাকপুর, বেহালা, বারাসাত, হাবড়া, গড়িয়া, নিউ টাউন, দমদম, পার্ক স্ট্রিট ও হাওড়া-সহ সমগ্র অঞ্চলে ভোল্টাস, ডাইকিন, এলজি, স্যামসাং, গোদরেজ, ওয়ার্লপুল, আইএফবি, বোশ এবং ব্লু স্টার সহ সমস্ত শীর্ষ ব্র্যান্ডের আসল যন্ত্রাংশ ও লিখিত ৯০ দিনের ওয়ারেন্টি প্রদান করে হোম অ্যাপ্লায়েন্স কেয়ার ইন্ডিয়া।')
              : cleanVisibleText('Home Appliance Care India operates across 9 dedicated regional hubs—including Barrackpur, Behala, Barasat, Habra, Garia, New town, Dumdum, Park street, and Howrah. Our factory-trained specialists service all major brands including Voltas, Daikin, LG, Samsung, Whirlpool, Godrej, IFB, Bosch, Hitachi, Carrier, and Blue Star, backed by our 90-day comprehensive service warranty.')}
          </p>
        </div>

        {/* 5 Specialized Appliance Service Cards */}
        <div style={{ marginBottom: '56px' }}>
          <div style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h3 style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--color-text-main)' }}>
              {isBn ? 'আমাদের ৫টি বিশেষায়িত হোম অ্যাপ্লায়েন্স সার্ভিস' : 'Our 5 Specialized Doorstep Appliance Services'}
            </h3>
            <p style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)', marginTop: '4px' }}>
              {isBn ? 'আপনার প্রয়োজনীয় ক্যাটাগরিতে ক্লিক করে বিস্তারিত জানুন ও বুক করুন' : 'Click any category to view specialized symptom solutions & upfront pricing'}
            </p>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: '20px'
            }}
          >
            {appliances.map((app) => {
              const IconComp = app.icon;
              const linkHref = isBn ? `/bn/${app.slug}` : `/${app.slug}`;
              return (
                <div
                  key={app.slug}
                  style={{
                    backgroundColor: 'var(--color-bg-card)',
                    border: '1px solid var(--color-border-light)',
                    borderRadius: 'var(--radius-lg)',
                    padding: '24px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    boxShadow: 'var(--shadow-xs)',
                    transition: 'transform var(--transition-fast), border-color var(--transition-fast)'
                  }}
                >
                  <div>
                    <div
                      style={{
                        width: '44px',
                        height: '44px',
                        borderRadius: '12px',
                        backgroundColor: 'var(--color-primary-light)',
                        color: 'var(--color-primary-dark)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        marginBottom: '16px'
                      }}
                    >
                      <IconComp size={22} />
                    </div>

                    <h4 style={{ fontSize: '1.0625rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '8px' }}>
                      {app.title}
                    </h4>

                    <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', lineHeight: 1.5, marginBottom: '16px' }}>
                      {app.desc}
                    </p>
                  </div>

                  <Link
                    href={linkHref}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '4px',
                      fontSize: '0.8125rem',
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                      textDecoration: 'none'
                    }}
                  >
                    <span>{isBn ? 'বিস্তারিত দেখুন ও বুক করুন' : 'View Details & Book'}</span>
                    <ChevronRight size={15} />
                  </Link>
                </div>
              );
            })}
          </div>
        </div>

        {/* Coverage Hubs & Pincodes Matrix */}
        <div
          style={{
            backgroundColor: 'var(--color-bg-warm)',
            border: '1px solid var(--color-border-light)',
            borderRadius: 'var(--radius-xl)',
            padding: 'clamp(24px, 4vw, 36px)',
            marginBottom: '48px'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <MapPin size={22} style={{ color: 'var(--color-primary)', flexShrink: 0 }} />
            <div>
              <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--color-text-main)', margin: 0 }}>
                {isBn
                  ? 'Applianceseva — ডোরস্টেপ পরিষেবা এলাকা ও পিনকোড কভারেজ'
                  : cleanVisibleText('Applianceseva — Doorstep Service Areas & PIN Code Coverage')}
              </h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--color-text-muted)', margin: '4px 0 0 0' }}>
                {isBn
                  ? 'কলকাতা ও হাওড়া জুড়ে ৯০ মিনিটে দ্রুত ডোরস্টেপ টেকনিশিয়ান পরিষেবা।'
                  : 'Fast 90-minute doorstep technician dispatch across Kolkata & Howrah.'}
              </p>
            </div>
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
              gap: '12px',
              marginTop: '20px'
            }}
          >
            {kolkataTopHubs.map((hub, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border-light)',
                  borderRadius: 'var(--radius-md)',
                  padding: '12px 14px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '4px'
                }}
              >
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--color-text-main)' }}>
                  📍 {isBn ? hub.nameBn : hub.name}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
                  PIN: {hub.pin}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 4 Pillars of Trust Bar */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '20px',
            textAlign: 'center'
          }}
        >
          <div style={{ padding: '16px' }}>
            <Clock size={28} style={{ color: 'var(--color-primary)', margin: '0 auto 10px auto' }} />
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '4px' }}>
              {isBn ? '৯০ মিনিটে দ্রুত সেবা' : '90-Min Quick Arrival'}
            </h4>
            <p style={{ fontSize: '0.78125rem', color: 'var(--color-text-muted)' }}>
              {isBn ? 'কলকাতায় একই দিনে দ্রুততম হোম সার্ভিস।' : 'Same-day technician at your doorstep.'}
            </p>
          </div>

          <div style={{ padding: '16px' }}>
            <Wrench size={28} style={{ color: 'var(--color-primary)', margin: '0 auto 10px auto' }} />
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '4px' }}>
              {isBn ? 'মানসম্পন্ন পার্টস' : 'Quality Spare Parts'}
            </h4>
            <p style={{ fontSize: '0.78125rem', color: 'var(--color-text-muted)' }}>
              {isBn ? 'কাজের আগে পার্টসের দাম জানানো হয়।' : 'Parts quoted upfront before any work.'}
            </p>
          </div>

          <div style={{ padding: '16px' }}>
            <ShieldCheck size={28} style={{ color: 'var(--color-primary)', margin: '0 auto 10px auto' }} />
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '4px' }}>
              {isBn ? '৯০ দিনের সার্ভিস ওয়ারেন্টি' : '90-Day Service Warranty'}
            </h4>
            <p style={{ fontSize: '0.78125rem', color: 'var(--color-text-muted)' }}>
              {isBn ? 'প্রতিটি সম্পন্ন মেরামতে নিশ্চিন্ত সুরক্ষা।' : 'Complete coverage on completed repairs.'}
            </p>
          </div>

          <div style={{ padding: '16px' }}>
            <CheckCircle2 size={28} style={{ color: 'var(--color-primary)', margin: '0 auto 10px auto' }} />
            <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, color: 'var(--color-text-main)', marginBottom: '4px' }}>
              {isBn ? 'স্বচ্ছ ও সাশ্রয়ী চার্জ' : 'Transparent Pricing'}
            </h4>
            <p style={{ fontSize: '0.78125rem', color: 'var(--color-text-muted)' }}>
              {isBn ? 'কোনো গোপন চার্জ নেই, সম্পূর্ণ স্বচ্ছতা।' : 'No hidden fee upfront diagnosis.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
