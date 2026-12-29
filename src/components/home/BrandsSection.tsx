import React from 'react';
import Link from 'next/link';
import { Brand, Language } from '@/lib/types';
import { getDictionary } from '@/lib/i18n';
import { brandSeoCatalog } from '@/lib/brand-seo-data';

import { cleanVisibleText } from '@/lib/visible-copy';
interface BrandsSectionProps {
  brands: Brand[];
  lang: Language;
}

export default function BrandsSection({ brands, lang }: BrandsSectionProps) {
  const t = getDictionary(lang);
  const isBn = lang === 'bn';

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-bg-alt)' }}>
      <div className="container">
        <div className="section-title-wrap">
          <div className="section-badge">
            <span>{isBn ? 'মাল্টি-ব্র্যান্ড বিশেষজ্ঞ' : 'All Major Brands'}</span>
          </div>
          <h2 className="section-title">{t.brandsHeading}</h2>
          <p className="section-subtitle">{cleanVisibleText(t.brandsSubtitle)}</p>
        </div>

        {/* Brand Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(min(100%, 150px), 1fr))',
            gap: '16px'
          }}
        >
          {brands.map((b) => {
            const hasDedicatedPage = Boolean(brandSeoCatalog[b.id]);
            const targetUrl = hasDedicatedPage
              ? isBn
                ? `/bn/brands/${b.id}`
                : `/brands/${b.id}`
              : null;

            const cardContent = (
              <div
                style={{
                  backgroundColor: 'var(--color-bg-card)',
                  border: '1px solid var(--color-border)',
                  borderRadius: '12px',
                  padding: '16px 18px',
                  minHeight: '82px',
                  textAlign: 'center',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: 'var(--shadow-card)',
                  transition: 'all 0.2s ease',
                  cursor: targetUrl ? 'pointer' : 'default'
                }}
                className="card-hover"
                title={`${b.name} Multi-Brand Doorstep Service`}
              >
                {/* Brand logo kept in the markup but never shown, so the page head's image preloads stay unchanged. */}
                <img
                  src={b.logoUrl || `/images/brands/${b.id}.svg`}
                  alt=""
                  aria-hidden="true"
                  style={{ display: 'none' }}
                />
                <span style={{ display: 'none', fontSize: '1rem', fontWeight: 800, letterSpacing: '0.04em', color: 'var(--color-primary-dark)', textTransform: 'uppercase' }}>{b.name}</span>
                <span
                  style={{
                    display: 'block',
                    fontSize: '1rem',
                    fontWeight: 800,
                    letterSpacing: '0.04em',
                    color: 'var(--color-primary-dark)',
                    textTransform: 'uppercase'
                  }}
                >
                  {b.name}
                </span>
                {hasDedicatedPage && (
                  <span
                    style={{
                      fontSize: '0.68rem',
                      color: 'var(--color-primary)',
                      fontWeight: 600,
                      marginTop: '4px'
                    }}
                  >
                    {isBn ? 'পরিষেবা দেখুন →' : 'View Service →'}
                  </span>
                )}
              </div>
            );

            if (targetUrl) {
              return (
                <Link
                  key={b.id}
                  href={targetUrl}
                  prefetch={true}
                  scroll={true}
                  style={{ textDecoration: 'none', display: 'block' }}
                >
                  {cardContent}
                </Link>
              );
            }

            return <div key={b.id}>{cardContent}</div>;
          })}
        </div>

        <div style={{ textAlign: 'center', marginTop: '24px', fontSize: '0.75rem', color: 'var(--color-text-light)' }}>
          {isBn
            ? '*স্বাধীন মাল্টি-ব্র্যান্ড মেরামত পরিষেবা। ব্র্যান্ডের নাম শুধুমাত্র আমরা যে অ্যাপ্লায়েন্স মেরামত করি তা বোঝাতে ব্যবহৃত।'
            : '*Independent multi-brand repair service. Brand names are used only to describe the appliances we repair.'}
        </div>
      </div>
    </section>
  );
}
