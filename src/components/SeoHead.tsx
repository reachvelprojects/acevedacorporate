import React, { useEffect } from 'react';
import { SITE_CONFIG } from '../config/site';

export type SeoRoute = 'home' | 'franchise' | 'about';

interface SeoHeadProps {
  route: SeoRoute;
}

const DEFAULT_BASE_URL = 'https://acevedacorporate.vercel.app';

interface RouteSeoConfig {
  path: string;
  title: string;
  description: string;
  keywords: string;
  ogImagePath: string;
  ogType: string;
}

const ROUTE_SEO: Record<SeoRoute, RouteSeoConfig> = {
  home: {
    path: '/',
    title: "Dr. Shreevarma's Aceveda | Modern Ayurveda Clinics, Panchakarma & Herbal Care",
    description:
      "Dr. Shreevarma's Aceveda (An EBG Group Company) integrates 25+ years of clinical Ayurveda & Siddha mastery with modern diagnostic care, Panchakarma therapy centers, 108+ GMP herbal formulations, and clinic partnerships across India.",
    keywords:
      'Aceveda, Dr. Shreevarma Aceveda, modern Ayurveda, Ayurvedic wellness clinic, Panchakarma center India, EBG Group Ayurveda, Siddha medicine, Chennai Ayurveda clinic, Coimbatore Ayurveda, Bengaluru Ayurveda, GMP Ayurvedic formulations',
    ogImagePath: '/assets/hero-desktop-v2.jpg',
    ogType: 'website',
  },
  about: {
    path: '/about',
    title: "About Us | Dr. Shreevarma's Aceveda — Legacy of Modern Ayurveda & EBG Group",
    description:
      "Discover the 25+ year clinical legacy of Acharya Dr. Shreevarma and Aceveda (An EBG Group Company). Founded in 1999, uniting 100+ Vaidyas, 108+ GMP formulations, 6 Core Values, and Care™, Cure™ & Nest™ clinics across India.",
    keywords:
      "About Aceveda, Acharya Dr. Shreevarma, Shree Varma Gurukulam 1999, EBG Group healthcare, modern Ayurveda India, Ayurvedic clinical team, BAMS BSMS doctors, Panchakarma healing sanctuary, GMP herbal research",
    ogImagePath: '/assets/dr-shreevarma-v2.webp',
    ogType: 'website',
  },
  franchise: {
    path: '/franchise',
    title: "Aceveda Franchise Opportunity | Start an Ayurvedic Clinic with EBG Group",
    description:
      "Partner with Dr. Shreevarma's Aceveda & EBG Group to launch a standardized Care™, Cure™, or Nest™ Ayurvedic clinic. 15-month target ROI, turnkey doctors, ERP software & GMP supply.",
    keywords:
      'Ayurvedic franchise in India, Aceveda franchise, EBG Group franchise, Prevekta Cure model, open Ayurvedic clinic India, Panchakarma clinic franchise, Ayush wellness investment',
    ogImagePath: '/assets/aceveda-lounge.jpg',
    ogType: 'website',
  },
};

function upsertMeta(selector: string, attrs: Record<string, string>, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, v);
    }
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel: string, href: string) {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

export const SeoHead: React.FC<SeoHeadProps> = ({ route }) => {
  useEffect(() => {
    const origin =
      typeof window !== 'undefined' && window.location.origin.startsWith('http')
        ? window.location.origin
        : DEFAULT_BASE_URL;

    const meta = ROUTE_SEO[route];
    const canonicalUrl = `${origin}${meta.path}`;
    const ogImage = `${origin}${meta.ogImagePath}`;

    document.title = meta.title;
    upsertMeta('meta[name="description"]', { name: 'description' }, meta.description);
    upsertMeta('meta[name="keywords"]', { name: 'keywords' }, meta.keywords);
    upsertLink('canonical', canonicalUrl);

    // Open Graph
    upsertMeta('meta[property="og:type"]', { property: 'og:type' }, meta.ogType);
    upsertMeta('meta[property="og:title"]', { property: 'og:title' }, meta.title);
    upsertMeta('meta[property="og:description"]', { property: 'og:description' }, meta.description);
    upsertMeta('meta[property="og:url"]', { property: 'og:url' }, canonicalUrl);
    upsertMeta('meta[property="og:image"]', { property: 'og:image' }, ogImage);

    // Twitter / X
    upsertMeta('meta[name="twitter:title"]', { name: 'twitter:title' }, meta.title);
    upsertMeta('meta[name="twitter:description"]', { name: 'twitter:description' }, meta.description);
    upsertMeta('meta[name="twitter:image"]', { name: 'twitter:image' }, ogImage);

    // Dynamic Route-Aware Schema.org JSON-LD (AI Search & Rich Snippets)
    const scriptId = 'aceveda-dynamic-ld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const schemaByRoute: Record<SeoRoute, Record<string, unknown>> = {
      franchise: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': `${origin}/#website` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: 'en-IN',
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'Get Franchise', item: canonicalUrl },
            ],
          },
          {
            '@type': 'Service',
            name: "Dr. Shreevarma's Aceveda Ayurvedic Clinic Franchise",
            serviceType: 'Healthcare & Ayurvedic Wellness Franchise',
            provider: {
              '@type': 'Organization',
              name: `${SITE_CONFIG.fullBrandName} (${SITE_CONFIG.parentEntity})`,
              url: origin,
              email: SITE_CONFIG.contact.email,
              telephone: SITE_CONFIG.contact.helplinePrimary,
            },
            areaServed: 'India',
            description:
              'Turnkey Ayurvedic clinic franchise formats (Aceveda Care™, Aceveda Cure™, Aceveda Nest™) with 15-month target ROI, doctor staffing, clinic ERP software, interior planning, marketing, and 108+ GMP herbal formulations supply.',
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'What franchise models does Aceveda offer?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Aceveda offers three turnkey formats under the EBG Group: Aceveda Care™ (consultation & diagnostic hubs), Aceveda Cure™ (Panchakarma mini-clinics with therapy rooms and pharmacy), and Aceveda Nest™ (integrated multi-specialty Ayurvedic wellness hospitals).',
                },
              },
              {
                '@type': 'Question',
                name: 'What support does Aceveda provide to franchise partners?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Aceveda provides 6 turnkey pillars: vetted BAMS/BSMS doctors and therapists, proprietary Aceveda clinic ERP software, 108+ GMP-certified herbal medicines supply, standardized architectural & interior planning, centralized digital marketing, and comprehensive clinical training programs.',
                },
              },
              {
                '@type': 'Question',
                name: 'What is the expected ROI and investment range for an Aceveda franchise?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Aceveda targets a 15-month ROI payback timeline with investment tiers starting from ₹35L–₹50L (Care™), ₹50L–₹80L (Cure™), and ₹80L–₹1Cr+ (Flagship / Nest™).',
                },
              },
            ],
          },
        ],
      },
      about: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'AboutPage',
            '@id': `${canonicalUrl}#webpage`,
            url: canonicalUrl,
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': `${origin}/#website` },
            about: { '@id': `${origin}/#organization` },
            mainEntity: { '@id': `${origin}/#physician` },
            breadcrumb: { '@id': `${canonicalUrl}#breadcrumb` },
            inLanguage: 'en-IN',
          },
          {
            '@type': 'BreadcrumbList',
            '@id': `${canonicalUrl}#breadcrumb`,
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${origin}/` },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: canonicalUrl },
            ],
          },
          {
            '@type': 'Physician',
            '@id': `${origin}/#physician`,
            name: 'Acharya Dr. Shreevarma',
            jobTitle: 'Founder & Chief Physician',
            medicalSpecialty: ['Ayurveda', 'Siddha', 'Panchakarma'],
            description:
              'Founder of Shree Varma Gurukulam (1999) and Chief Physician of Aceveda, with 25+ years of clinical experience, 108+ GMP herbal formulations, and 2,880+ free medical camps across India.',
            worksFor: {
              '@type': 'MedicalOrganization',
              name: `${SITE_CONFIG.fullBrandName} (${SITE_CONFIG.parentEntity})`,
              url: origin,
            },
            award: [
              'India Today Southern Achievers Award 2024',
              'Times of India Trendsetters Award',
            ],
          },
          {
            '@type': 'FAQPage',
            mainEntity: [
              {
                '@type': 'Question',
                name: 'When was Aceveda founded and who is the Chief Physician?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Aceveda builds on Acharya Dr. Shreevarma's clinical legacy established in 1999 with Shree Varma Gurukulam. Today, backed by EBG Group, Dr. Shreevarma leads 100+ BAMS, BSMS, and Yoga physicians across 15+ active clinics and 6,00,000+ lives served.",
                },
              },
              {
                '@type': 'Question',
                name: 'What makes Aceveda different from traditional Ayurveda clinics?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: 'Aceveda unites classical Ayurveda & Siddha science with standardized clinical diagnostics, modern Panchakarma therapy suites, digital care records, and 108+ AYUSH GMP-certified proprietary herbal formulations across Care™, Cure™, and Nest™ clinics.',
                },
              },
              {
                '@type': 'Question',
                name: 'How is Aceveda associated with EBG Group?',
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: "Dr. Shreevarma's Aceveda operates as an EBG Group company headquartered in Hyderabad (Knowledge City, Dallas Center, Madhapur), combining EBG's enterprise infrastructure and franchise governance with 25+ years of Ayurvedic clinical heritage.",
                },
              },
            ],
          },
        ],
      },
      home: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'WebPage',
            '@id': `${origin}/#webpage`,
            url: `${origin}/`,
            name: meta.title,
            description: meta.description,
            isPartOf: { '@id': `${origin}/#website` },
            about: { '@id': `${origin}/#organization` },
            inLanguage: 'en-IN',
          },
        ],
      },
    };

    scriptEl.textContent = JSON.stringify(schemaByRoute[route]);
  }, [route]);

  return null;
};
