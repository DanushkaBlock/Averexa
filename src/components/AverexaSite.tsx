'use client';

import { useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Linkedin,
  Mail,
  Menu,
  X,
} from 'lucide-react';
import {
  ASSETS,
  CLIENT_NOTES,
  FORM_JURISDICTION_OPTIONS,
  GROUP_METRICS,
  JURISDICTIONS,
  PRACTICES,
  PROCESS_STEPS,
} from '../data/averexaData';
import { useDeskClocks } from '../hooks/useDeskClocks';
import { ResilientImage } from './ResilientImage';
import { LegalModal, type LegalTopic } from './LegalModal';

function AverexaLogoMark() {
  return (
    <svg
      width="30"
      height="30"
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      <rect x="1" y="1" width="30" height="30" stroke="#0F1C18" strokeWidth="1.25" />
      <path
        d="M9.5 23.5L16 8.5L22.5 23.5M12 18.2H20"
        stroke="#0F1C18"
        strokeWidth="1.5"
        strokeLinecap="square"
      />
    </svg>
  );
}

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#jurisdictions', label: 'Jurisdictions' },
  { href: '#approach', label: 'Approach' },
  { href: '#company', label: 'Company' },
  { href: '#contact', label: 'Contact' },
];

export function AverexaSite() {
  const clocks = useDeskClocks();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activePracticeId, setActivePracticeId] = useState(PRACTICES[0].id);
  const [activeNoteIndex, setActiveNoteIndex] = useState(0);
  const [legalTopic, setLegalTopic] = useState<LegalTopic>(null);

  // Contact form state
  const [fullName, setFullName] = useState('');
  const [company, setCompany] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [selectedPractice, setSelectedPractice] = useState(PRACTICES[0].title);
  const [selectedJurisdictions, setSelectedJurisdictions] = useState<string[]>([
    'United Kingdom',
    'Dubai, UAE',
  ]);
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const activePractice =
    PRACTICES.find((p) => p.id === activePracticeId) ?? PRACTICES[0];
  const activeNote = CLIENT_NOTES[activeNoteIndex];

  const scrollToElement = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id.replace('#', ''));
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleDiscussPractice = (practiceTitle: string) => {
    setSelectedPractice(practiceTitle);
    setSubmittedRef(null);
    scrollToElement('contact');
  };

  const handleSelectJurisdictionCard = (formOption: string) => {
    setSelectedJurisdictions((prev) => {
      const cleaned = prev.filter((item) => item !== 'Not sure yet');
      return cleaned.includes(formOption) ? cleaned : [...cleaned, formOption];
    });
    setSubmittedRef(null);
    scrollToElement('contact');
  };

  const toggleJurisdiction = (option: string) => {
    setSelectedJurisdictions((prev) => {
      if (option === 'Not sure yet') {
        return prev.includes('Not sure yet') ? [] : ['Not sure yet'];
      }
      const withoutUnsure = prev.filter((item) => item !== 'Not sure yet');
      if (withoutUnsure.includes(option)) {
        return withoutUnsure.filter((item) => item !== option);
      }
      return [...withoutUnsure, option];
    });
  };

  const handlePrevNote = () => {
    setActiveNoteIndex((prev) => (prev === 0 ? CLIENT_NOTES.length - 1 : prev - 1));
  };

  const handleNextNote = () => {
    setActiveNoteIndex((prev) => (prev === CLIENT_NOTES.length - 1 ? 0 : prev + 1));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = workEmail.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName) {
      setFormError('Please enter your full name so a senior lead can address your reply.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid work email address.');
      return;
    }
    if (trimmedMessage.length < 8) {
      setFormError('Please share a few lines outlining what you need.');
      return;
    }

    const code = `AVX-${new Date().getFullYear().toString().slice(-2)}${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(code);
  };

  const resetForm = () => {
    setFullName('');
    setCompany('');
    setWorkEmail('');
    setMessage('');
    setFormError(null);
    setSubmittedRef(null);
  };

  const dxbStatus = clocks.uae?.status ?? 'Open';
  const lonStatus = clocks.uk?.status ?? 'Open';
  const nycStatus = clocks.usa?.status ?? 'Closing';

  return (
    <div id="top" className="min-h-screen bg-[#F5F3EE] text-[#141D1A] overflow-x-clip">
      {/* Top Global Jurisdiction & Live Clock Strip (non-sticky so mobile sticky height stays minimal) */}
      <div className="bg-[#0F1C18] text-[#B8C2BD] border-b border-[#1D302A]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 py-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1.5">
          <p className="font-mono text-[9.5px] sm:text-[10px] tracking-[0.15em] uppercase text-[#9AA8A2] truncate">
            Registered in USA · United Kingdom · UAE · Sri Lanka
          </p>
          <div className="flex items-center gap-3.5 sm:gap-5 font-mono text-[10px] tracking-[0.06em] tabular-nums overflow-x-auto no-scrollbar">
            {JURISDICTIONS.map((j) => (
              <span key={j.id} className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0">
                <span className="text-[#7D8E87]">{j.tickerCode}</span>
                <span className="text-[#F5F3EE] font-medium">
                  {clocks[j.id]?.shortTime ?? '--:--'}
                </span>
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Sticky Navigation Header (3-Zone Top Bar Contract) */}
      <header className="sticky top-0 z-40 bg-[#F5F3EE]/95 backdrop-blur-sm border-b border-[#DEDAD0]">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              scrollToElement('top');
            }}
            className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C85028]"
          >
            <AverexaLogoMark />
            <span className="flex flex-col leading-none">
              <span className="text-[13px] font-semibold tracking-[0.2em] text-[#0F1C18]">
                AVEREXA
              </span>
              <span className="font-mono text-[8.5px] tracking-[0.24em] text-[#5C6460] mt-1">
                GLOBAL
              </span>
            </span>
          </a>

          {/* Zone 2: 5 Clean Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-[13px] font-medium text-[#3D4642]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToElement(link.href);
                }}
                className="hover:text-[#0F1C18] underline-offset-4 hover:underline decoration-[#C85028] transition-colors whitespace-nowrap shrink-0 py-1"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToElement('contact');
              }}
              className="hidden sm:inline-flex items-center gap-3 bg-[#0F1C18] hover:bg-[#192D27] text-[#F5F3EE] pl-4 pr-1.5 py-1.5 text-[12px] font-medium transition-colors whitespace-nowrap shrink-0 min-h-[40px]"
            >
              <span>Start a conversation</span>
              <span className="w-7 h-7 bg-[#C85028] text-white inline-flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden w-11 h-11 inline-flex items-center justify-center border border-[#DEDAD0] text-[#0F1C18] hover:bg-[#EFECE5] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-[#DEDAD0] bg-[#F5F3EE] px-5 py-5 space-y-4">
            <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E4E0D6]">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement(link.href);
                  }}
                  className="py-3 min-h-[44px] flex items-center justify-between text-[15px] font-medium text-[#141D1A] hover:text-[#C85028]"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="w-4 h-4 text-[#8C9490]" />
                </a>
              ))}
            </nav>
            <div className="pt-2">
              <button
                type="button"
                onClick={() => scrollToElement('contact')}
                className="w-full min-h-[48px] bg-[#0F1C18] text-[#F5F3EE] px-4 py-3 text-[13px] font-medium flex items-center justify-between cursor-pointer"
              >
                <span>Start a conversation</span>
                <span className="w-7 h-7 bg-[#C85028] text-white inline-flex items-center justify-center">
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10 pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Hero Left Column */}
            <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
              <div>
                <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
                  <span className="w-1.5 h-1.5 bg-[#C85028] shrink-0" aria-hidden="true" />
                  <p className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5C6460]">
                    A Multi-Jurisdiction Business Group
                  </p>
                </div>

                <h1 className="font-serif text-[40px] sm:text-[54px] lg:text-[60px] xl:text-[66px] leading-[1.03] tracking-[-0.02em] font-normal text-[#141D1A] max-w-[14ch]">
                  Business across borders,{' '}
                  <em className="italic font-normal text-[#C85028]">handled properly.</em>
                </h1>

                <p className="mt-6 sm:mt-7 text-[15px] sm:text-[16px] leading-[1.65] text-[#4C5551] max-w-[500px]">
                  Averexa Global operates registered entities in the United States, the United
                  Kingdom, Dubai and Sri Lanka — so trade, banking, compliance and people move with
                  you, not against you.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
                  <button
                    type="button"
                    onClick={() => scrollToElement('services')}
                    className="min-h-[46px] px-6 py-3 bg-[#C85028] hover:bg-[#B24420] text-white text-[13px] font-medium inline-flex items-center gap-3 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>Explore our services</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollToElement('jurisdictions')}
                    className="min-h-[46px] inline-flex items-center text-[13px] font-medium text-[#141D1A] border-b border-[#141D1A] hover:text-[#C85028] hover:border-[#C85028] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    Where we&apos;re registered
                  </button>
                </div>
              </div>

              {/* Hero Bottom 3-Column Meta Row */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 sm:gap-6 border-t border-[#DEDAD0] pt-6 mt-10 lg:mt-14">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#7A827E]">
                    Practices
                  </p>
                  <p className="text-[13px] font-medium text-[#141D1A] mt-1">
                    Seven, one engagement lead
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#7A827E]">
                    Coverage
                  </p>
                  <p className="text-[13px] font-medium text-[#141D1A] mt-1">
                    America · Europe · MENA · Asia
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.15em] text-[#7A827E]">
                    Response
                  </p>
                  <p className="text-[13px] font-medium text-[#141D1A] mt-1">
                    Within one business day
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Right Column: Architectural Dubai Skyline + Desk Activity Overlay */}
            <div className="lg:col-span-5 min-w-0">
              <div className="relative w-full aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-full lg:min-h-[520px] overflow-hidden bg-[#15232C]">
                <ResilientImage
                  src={ASSETS.heroDubaiTower}
                  alt="Modern financial district towers in Dubai at dusk"
                  fallbackLabel="Dubai · 25.2048° N, 55.2708° E"
                  className="w-full h-full object-cover"
                />

                {/* Measured contrast scrim for coordinates */}
                <div
                  className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div
                  className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/55 via-black/15 to-transparent pointer-events-none"
                  aria-hidden="true"
                />

                {/* Coordinates Top Right */}
                <p className="absolute top-4 right-4 font-mono text-[10px] tracking-[0.12em] text-white/90 tabular-nums">
                  25.2048° N, 55.2708° E
                </p>

                {/* Live Desk Activity Inset Card */}
                <div className="absolute bottom-4 left-4 right-4 sm:right-auto sm:w-[276px] bg-[#F5F3EE] border border-[#DEDAD0] p-4 shadow-sm">
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E3DFD5]">
                    <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#6B7470]">
                      Desk Activity
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#1D5C3E]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1D7A4E]" aria-hidden="true" />
                      Live
                    </span>
                  </div>

                  <ul className="divide-y divide-[#E7E3DA] mt-1 text-[12px]">
                    <li className="py-2 flex items-center justify-between gap-3">
                      <span className="font-medium text-[#141D1A] truncate">
                        Trade finance — DXB
                      </span>
                      <span className="font-mono text-[10.5px] text-[#5C6460] shrink-0">
                        {dxbStatus}
                      </span>
                    </li>
                    <li className="py-2 flex items-center justify-between gap-3">
                      <span className="font-medium text-[#141D1A] truncate">
                        Account onboarding — LON
                      </span>
                      <span className="font-mono text-[10.5px] text-[#5C6460] shrink-0">
                        {lonStatus}
                      </span>
                    </li>
                    <li className="pt-2 pb-0.5 flex items-center justify-between gap-3">
                      <span className="font-medium text-[#141D1A] truncate">
                        Cyber review — NYC
                      </span>
                      <span className="font-mono text-[10.5px] text-[#5C6460] shrink-0">
                        {nycStatus}
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-COLUMN REGISTERED ENTITY STRIP */}
        <section
          aria-label="Registered entities"
          className="border-y border-[#DEDAD0] bg-[#F5F3EE]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#DEDAD0]">
              {JURISDICTIONS.map((entity) => (
                <button
                  key={entity.id}
                  type="button"
                  onClick={() => scrollToElement('jurisdictions')}
                  className="py-5 sm:px-5 first:sm:pl-0 last:lg:pr-0 text-left group hover:bg-[#EFECE5]/60 transition-colors cursor-pointer"
                >
                  <span className="block font-mono text-[10px] tracking-[0.16em] text-[#858D89]">
                    {entity.code}
                  </span>
                  <span className="block text-[13.5px] font-semibold text-[#141D1A] mt-1 group-hover:text-[#C85028] transition-colors">
                    {entity.entityName}
                  </span>
                  <span className="block text-[12px] text-[#666F6B] mt-0.5">
                    {entity.regionSubtitle}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* (01) — THE GROUP */}
        <section id="company" className="py-16 sm:py-20 lg:py-24 bg-[#F5F3EE]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7A827E]">
                  (01) — The Group
                </p>
              </div>

              <div className="lg:col-span-9 min-w-0">
                <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.16] tracking-[-0.015em] font-normal text-[#141D1A] max-w-[26ch]">
                  We started with a simple observation: growing companies don&apos;t need seven
                  different advisors in four time zones. They need{' '}
                  <em className="italic font-normal text-[#C85028]">one partner</em> who already
                  has the licences, the relationships and the local desk.
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 mt-10 sm:mt-12 items-start">
                  <div className="md:col-span-5">
                    <div className="aspect-[4/3] overflow-hidden bg-[#E5E1D8]">
                      <ResilientImage
                        src={ASSETS.groupBoardroom}
                        alt="Averexa Global engagement leads collaborating around a conference table"
                        fallbackLabel="Averexa Local Desks"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-7 flex flex-col justify-between">
                    <p className="text-[14.5px] sm:text-[15px] leading-[1.7] text-[#4C5551]">
                      Each Averexa entity is locally registered and staffed. A client in Colombo
                      sourcing for a buyer in London works with the same engagement lead from first
                      call to final invoice — with our Dubai and US desks brought in only when the
                      work demands it.
                    </p>

                    {/* 2x2 Hairline Metric Grid */}
                    <div className="grid grid-cols-2 border-t border-l border-[#DEDAD0] mt-8">
                      {GROUP_METRICS.map((metric) => (
                        <div
                          key={metric.label}
                          className="border-r border-b border-[#DEDAD0] p-4 sm:p-5 bg-[#F5F3EE]"
                        >
                          <p className="font-serif text-[32px] sm:text-[38px] leading-none text-[#141D1A] tabular-nums">
                            {metric.value}
                            {'suffix' in metric && metric.suffix ? (
                              <sup className="text-[18px] sm:text-[20px] ml-0.5 font-serif">
                                {metric.suffix}
                              </sup>
                            ) : null}
                          </p>
                          <p className="text-[11.5px] sm:text-[12px] text-[#666F6B] mt-2">
                            {metric.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* (02) — SERVICES (DARK EVERGREEN SECTION) */}
        <section
          id="services"
          className="py-16 sm:py-20 lg:py-24 bg-[#0F1C18] text-[#F5F3EE]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            {/* Section Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end pb-10 sm:pb-12 border-b border-[#243832]">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8A9A94] mb-4">
                  (02) — Services
                </p>
                <h2 className="font-serif text-[34px] sm:text-[44px] lg:text-[50px] leading-[1.08] font-normal tracking-[-0.015em]">
                  Seven practices.
                  <br />
                  <em className="italic font-normal text-[#D6633B]">One accountable lead.</em>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] sm:text-[15px] leading-[1.65] text-[#A8B5B0] max-w-[420px] lg:ml-auto">
                  Engage a single practice or combine several. Every mandate is scoped, priced and
                  reported against the same framework.
                </p>
              </div>
            </div>

            {/* Interactive 7-Practice List + Spotlight */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mt-6 lg:mt-10 items-start">
              {/* Left: 7 Interactive Rows */}
              <div className="lg:col-span-7 divide-y divide-[#243832] border-b border-[#243832]">
                {PRACTICES.map((practice) => {
                  const isActive = practice.id === activePractice.id;
                  return (
                    <div key={practice.id}>
                      <button
                        type="button"
                        onClick={() => setActivePracticeId(practice.id)}
                        aria-expanded={isActive}
                        className="w-full py-5 sm:py-6 flex items-start justify-between gap-4 text-left group cursor-pointer transition-colors"
                      >
                        <div className="flex items-start gap-4 sm:gap-6 min-w-0">
                          <span
                            className={`font-mono text-[11px] pt-1.5 tabular-nums shrink-0 transition-colors ${
                              isActive ? 'text-[#D6633B]' : 'text-[#6D7E78] group-hover:text-[#A8B5B0]'
                            }`}
                          >
                            {practice.number}
                          </span>
                          <div className="min-w-0">
                            <h3
                              className={`font-serif text-[21px] sm:text-[24px] leading-[1.2] font-normal transition-colors ${
                                isActive
                                  ? 'text-[#D6633B]'
                                  : 'text-[#F5F3EE] group-hover:text-[#E59E84]'
                              }`}
                            >
                              {practice.title}
                            </h3>
                            <p className="text-[13px] sm:text-[13.5px] leading-[1.55] text-[#8E9E98] mt-1.5 max-w-[46ch]">
                              {practice.summary}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`w-9 h-9 shrink-0 inline-flex items-center justify-center border transition-colors mt-0.5 ${
                            isActive
                              ? 'bg-[#C85028] border-[#C85028] text-white'
                              : 'border-[#2D443D] text-[#A8B5B0] group-hover:border-[#5D7C72] group-hover:text-white'
                          }`}
                        >
                          {isActive ? (
                            <ArrowUpRight className="w-4 h-4" />
                          ) : (
                            <ArrowRight className="w-4 h-4" />
                          )}
                        </span>
                      </button>

                      {/* Mobile Inline Detail Drawer (visible below lg so mobile tap shows detail immediately) */}
                      {isActive && (
                        <div className="lg:hidden pb-6 pl-8 sm:pl-10">
                          <div className="border border-[#243832] bg-[#14231E] overflow-hidden">
                            <div className="relative aspect-[16/10] overflow-hidden bg-[#1A2D27]">
                              <ResilientImage
                                src={practice.image}
                                alt={practice.imageAlt}
                                fallbackLabel={practice.title}
                                className="w-full h-full object-cover"
                              />
                              <span className="absolute top-3 left-3 bg-[#0F1C18]/90 text-[#F5F3EE] font-mono text-[10px] tracking-[0.12em] px-2.5 py-1 tabular-nums">
                                {practice.number} / 07
                              </span>
                            </div>
                            <div className="p-4 sm:p-5">
                              <p className="text-[13.5px] leading-[1.65] text-[#C6D1CC]">
                                {practice.detailDescription}
                              </p>
                              <p className="font-mono text-[10.5px] text-[#8A9A94] mt-3">
                                Desks: {practice.primaryDesks}
                              </p>
                              <button
                                type="button"
                                onClick={() => handleDiscussPractice(practice.title)}
                                className="mt-4 inline-flex items-center gap-2 text-[12.5px] font-medium text-[#F5F3EE] border-b border-[#D6633B] pb-1 min-h-[40px] cursor-pointer"
                              >
                                <span>Discuss this practice</span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#D6633B]" />
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Right: Desktop Sticky Practice Spotlight Card */}
              <div className="hidden lg:block lg:col-span-5 lg:sticky lg:top-24">
                <div className="bg-[#14231E] border border-[#243832]">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#1B2D27]">
                    <ResilientImage
                      src={activePractice.image}
                      alt={activePractice.imageAlt}
                      fallbackLabel={activePractice.title}
                      className="w-full h-full object-cover transition-opacity duration-200"
                    />
                    <span className="absolute top-3.5 left-3.5 bg-[#0F1C18]/90 text-[#F5F3EE] font-mono text-[10px] tracking-[0.14em] px-2.5 py-1 tabular-nums">
                      {activePractice.number} / 07
                    </span>
                  </div>

                  <div className="p-7">
                    <h3 className="font-serif text-[26px] leading-tight text-[#F5F3EE] font-normal">
                      {activePractice.title}
                    </h3>
                    <p className="mt-3 text-[14px] leading-[1.68] text-[#B5C1BC]">
                      {activePractice.detailDescription}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#243832] space-y-2">
                      {activePractice.deliverables.map((item) => (
                        <p key={item} className="text-[12.5px] text-[#8E9E98] flex items-center gap-2">
                          <span className="w-1 h-1 bg-[#D6633B] shrink-0" aria-hidden="true" />
                          <span>{item}</span>
                        </p>
                      ))}
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#243832] flex items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => handleDiscussPractice(activePractice.title)}
                        className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F5F3EE] hover:text-[#D6633B] border-b border-[#D6633B] pb-1 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>Discuss this practice</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                      <span className="font-mono text-[10px] text-[#7D8E87] truncate">
                        {activePractice.primaryDesks}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* (03) — HOW WE WORK */}
        <section id="approach" className="py-16 sm:py-20 lg:py-24 bg-[#F5F3EE]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
              <div className="lg:col-span-3">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7A827E]">
                  (03) — How We Work
                </p>
              </div>
              <div className="lg:col-span-9">
                <h2 className="font-serif text-[28px] sm:text-[36px] lg:text-[42px] leading-[1.15] tracking-[-0.015em] font-normal text-[#141D1A] max-w-[25ch]">
                  No retainers you forget about. A scoped mandate, a named lead, and a report at
                  every gate.
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#DEDAD0] mt-10 sm:mt-12">
              {PROCESS_STEPS.map((item) => (
                <article
                  key={item.step}
                  className="bg-[#FAF9F6] border-r border-b border-[#DEDAD0] p-6 sm:p-7 flex flex-col justify-between min-h-[210px]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 pb-4 border-b border-[#E8E4DB]">
                      <span className="font-mono text-[10.5px] tracking-[0.12em] text-[#C85028]">
                        {item.step}
                      </span>
                      <span className="font-mono text-[10px] text-[#858D89]">
                        {item.duration}
                      </span>
                    </div>
                    <h3 className="font-serif text-[22px] text-[#141D1A] font-normal mt-5">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] leading-[1.65] text-[#555E5A] mt-3">
                      {item.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* (04) — JURISDICTIONS (FOUR DESKS, ONE CLOCK) */}
        <section
          id="jurisdictions"
          className="py-16 sm:py-20 lg:py-24 bg-[#EFECE5] border-y border-[#DEDAD0]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
              <div className="lg:col-span-7">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#7A827E] mb-3.5">
                  (04) — Jurisdictions
                </p>
                <h2 className="font-serif text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.08] font-normal text-[#141D1A]">
                  Four desks, <em className="italic font-normal text-[#C85028]">one clock.</em>
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#555E5A] max-w-[390px] lg:ml-auto">
                  Each entity is locally registered and staffed, so contracts, invoices and filings
                  sit where they belong.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-10 sm:mt-12">
              {JURISDICTIONS.map((desk) => {
                const isFeatured = Boolean(desk.featured);
                const liveTime = clocks[desk.id]?.fullTime ?? '--:--:--';
                return (
                  <button
                    key={desk.id}
                    type="button"
                    onClick={() => handleSelectJurisdictionCard(desk.formOption)}
                    className={`text-left p-6 flex flex-col justify-between min-h-[250px] border transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer ${
                      isFeatured
                        ? 'bg-[#0F1C18] text-[#F5F3EE] border-[#0F1C18]'
                        : 'bg-[#FAF9F6] text-[#141D1A] border-[#DEDAD0] hover:border-[#B8B2A6]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 font-mono text-[9.5px] tracking-[0.14em] uppercase">
                        <span className={isFeatured ? 'text-[#8FA09A]' : 'text-[#858D89]'}>
                          {desk.countryLabel}
                        </span>
                        <span className={isFeatured ? 'text-[#73847E]' : 'text-[#979E9A]'}>
                          {desk.utcOffsetLabel}
                        </span>
                      </div>

                      <h3
                        className={`font-serif text-[28px] sm:text-[30px] font-normal mt-4 leading-tight ${
                          isFeatured ? 'text-[#F5F3EE]' : 'text-[#141D1A]'
                        }`}
                      >
                        {desk.city}
                      </h3>

                      <p
                        className={`font-mono text-[17px] sm:text-[18px] tracking-[0.04em] mt-1.5 tabular-nums ${
                          isFeatured ? 'text-[#D6633B]' : 'text-[#3F4844]'
                        }`}
                      >
                        {liveTime}
                      </p>
                    </div>

                    <div
                      className={`pt-5 mt-8 border-t ${
                        isFeatured ? 'border-[#243832]' : 'border-[#E6E2D8]'
                      }`}
                    >
                      <p
                        className={`text-[12px] font-medium ${
                          isFeatured ? 'text-[#A8B5B0]' : 'text-[#6D7571]'
                        }`}
                      >
                        {desk.entityName}
                      </p>
                      <p
                        className={`text-[12.5px] leading-[1.5] mt-1 ${
                          isFeatured ? 'text-[#F5F3EE]' : 'text-[#141D1A]'
                        }`}
                      >
                        {desk.practices}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* CLIENT NOTE / TESTIMONIAL SECTION */}
        <section id="client-note" className="py-16 sm:py-20 lg:py-24 bg-[#F5F3EE]">
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              {/* Portrait Column */}
              <div className="lg:col-span-5">
                <div className="relative aspect-[4/4.3] sm:aspect-[16/11] lg:aspect-[4/4.4] overflow-hidden bg-[#E5E1D8]">
                  <ResilientImage
                    src={activeNote.portrait}
                    alt={activeNote.portraitAlt}
                    fallbackLabel={activeNote.organization}
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute bottom-0 right-0 bg-[#C85028] text-white font-mono text-[10px] uppercase tracking-[0.16em] px-4 py-2">
                    Client Note
                  </span>
                </div>
              </div>

              {/* Editorial Quote Column */}
              <div className="lg:col-span-7 flex flex-col justify-between min-w-0">
                <div>
                  <span
                    className="block font-serif text-[52px] leading-none text-[#C85028] select-none -mb-2"
                    aria-hidden="true"
                  >
                    &ldquo;
                  </span>
                  <blockquote className="font-serif text-[25px] sm:text-[31px] lg:text-[34px] leading-[1.28] font-normal text-[#141D1A]">
                    {activeNote.quote}
                  </blockquote>
                </div>

                <div className="mt-10 pt-6 border-t border-[#DEDAD0] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 rounded-full overflow-hidden border border-[#DEDAD0] shrink-0 bg-[#E5E1D8]">
                      <ResilientImage
                        src={activeNote.portrait}
                        alt={activeNote.role}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[13.5px] font-semibold text-[#141D1A] truncate">
                        {activeNote.role}
                      </p>
                      <p className="text-[12.5px] text-[#666F6B] truncate">
                        {activeNote.organization}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-[11px] text-[#7A827E] mr-2 tabular-nums">
                      0{activeNoteIndex + 1} / 0{CLIENT_NOTES.length}
                    </span>
                    <button
                      type="button"
                      onClick={handlePrevNote}
                      aria-label="Previous client note"
                      className="w-11 h-11 inline-flex items-center justify-center border border-[#DEDAD0] bg-[#FAF9F6] text-[#141D1A] hover:border-[#141D1A] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextNote}
                      aria-label="Next client note"
                      className="w-11 h-11 inline-flex items-center justify-center bg-[#0F1C18] text-[#F5F3EE] hover:bg-[#C85028] transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* (05) — CONTACT SECTION (DARK EVERGREEN) */}
        <section
          id="contact"
          className="py-16 sm:py-20 lg:py-24 bg-[#0F1C18] text-[#F5F3EE]"
        >
          <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
              {/* Left Direct Desk Details */}
              <div className="lg:col-span-5">
                <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#8A9A94] mb-4">
                  (05) — Contact
                </p>
                <h2 className="font-serif text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.06] font-normal">
                  Tell us where you&apos;re{' '}
                  <em className="italic font-normal text-[#D6633B]">headed.</em>
                </h2>
                <p className="mt-5 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#A8B5B0] max-w-[380px]">
                  A senior lead replies within one business day, from the desk closest to your time
                  zone.
                </p>

                <dl className="mt-10 border-t border-[#243832] divide-y divide-[#243832] text-[13.5px]">
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#8A9A94]">General</dt>
                    <dd>
                      <a
                        href="mailto:hello@averexaglobal.com"
                        className="font-medium text-[#F5F3EE] hover:text-[#D6633B] transition-colors"
                      >
                        hello@averexaglobal.com
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#8A9A94]">Dubai desk</dt>
                    <dd>
                      <a
                        href="tel:+97140000000"
                        className="font-mono text-[13px] text-[#F5F3EE] hover:text-[#D6633B] transition-colors tabular-nums"
                      >
                        +971 55 227 886
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#8A9A94]">London desk</dt>
                    <dd>
                      <a
                        href="tel:+442000000000"
                        className="font-mono text-[13px] text-[#F5F3EE] hover:text-[#D6633B] transition-colors tabular-nums"
                      >
                        +44 78 8862 3168
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#8A9A94]">New York desk</dt>
                    <dd>
                      <a
                        href="tel:+442000000000"
                        className="font-mono text-[13px] text-[#F5F3EE] hover:text-[#D6633B] transition-colors tabular-nums"
                      >
                        +1 78 6887 7468
                      </a>
                    </dd>
                  </div>
                  <div className="py-4 flex items-center justify-between gap-4">
                    <dt className="text-[#8A9A94]">Colombo desk</dt>
                    <dd>
                      <a
                        href="tel:+442000000000"
                        className="font-mono text-[13px] text-[#F5F3EE] hover:text-[#D6633B] transition-colors tabular-nums"
                      >
                        +94 77 968 0078
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Right Ivory Form Surface */}
              <div className="lg:col-span-7">
                <div className="bg-[#F5F3EE] text-[#141D1A] p-6 sm:p-8 lg:p-10">
                  {submittedRef ? (
                    <div className="py-6 space-y-5">
                      <div className="w-11 h-11 bg-[#0F1C18] text-[#F5F3EE] inline-flex items-center justify-center">
                        <Check className="w-5 h-5 text-[#D6633B]" />
                      </div>
                      <div>
                        <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-[#666F6B]">
                          Enquiry Logged · Ref {submittedRef}
                        </p>
                        <h3 className="font-serif text-[28px] text-[#141D1A] mt-1.5">
                          Thank you, {fullName.trim()}.
                        </h3>
                        <p className="text-[14.5px] leading-[1.65] text-[#4C5551] mt-2">
                          Your brief for <span className="font-medium text-[#141D1A]">{selectedPractice}</span>{' '}
                          has been routed to our regional engagement desk. Expect a direct reply at{' '}
                          <span className="font-medium text-[#141D1A]">{workEmail.trim()}</span> within
                          one business day.
                        </p>
                      </div>

                      {selectedJurisdictions.length > 0 && (
                        <div className="border-t border-[#DEDAD0] pt-4 text-[12.5px] text-[#5C6460]">
                          Jurisdictions noted:{' '}
                          <span className="text-[#141D1A] font-medium">
                            {selectedJurisdictions.join(' · ')}
                          </span>
                        </div>
                      )}

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={resetForm}
                          className="min-h-[44px] px-5 py-2.5 bg-[#0F1C18] text-[#F5F3EE] text-[13px] font-medium hover:bg-[#1E332C] transition-colors cursor-pointer"
                        >
                          Submit another enquiry
                        </button>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleFormSubmit} noValidate className="space-y-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="averexa-full-name"
                            className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2"
                          >
                            Full Name
                          </label>
                          <input
                            id="averexa-full-name"
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            placeholder="Jane Perera"
                            autoComplete="name"
                            className="w-full min-h-[44px] bg-transparent border-b border-[#CFCAC0] focus:border-[#0F1C18] py-2 text-[14px] text-[#141D1A] placeholder:text-[#9AA09C] outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="averexa-company"
                            className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2"
                          >
                            Company
                          </label>
                          <input
                            id="averexa-company"
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Company name"
                            autoComplete="organization"
                            className="w-full min-h-[44px] bg-transparent border-b border-[#CFCAC0] focus:border-[#0F1C18] py-2 text-[14px] text-[#141D1A] placeholder:text-[#9AA09C] outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="averexa-email"
                            className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2"
                          >
                            Work Email
                          </label>
                          <input
                            id="averexa-email"
                            type="email"
                            value={workEmail}
                            onChange={(e) => setWorkEmail(e.target.value)}
                            placeholder="you@company.com"
                            autoComplete="email"
                            className="w-full min-h-[44px] bg-transparent border-b border-[#CFCAC0] focus:border-[#0F1C18] py-2 text-[14px] text-[#141D1A] placeholder:text-[#9AA09C] outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label
                            htmlFor="averexa-practice"
                            className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2"
                          >
                            Practice
                          </label>
                          <select
                            id="averexa-practice"
                            value={selectedPractice}
                            onChange={(e) => setSelectedPractice(e.target.value)}
                            className="w-full min-h-[44px] bg-transparent border-b border-[#CFCAC0] focus:border-[#0F1C18] py-2 text-[14px] text-[#141D1A] outline-none transition-colors cursor-pointer"
                          >
                            {PRACTICES.map((p) => (
                              <option key={p.id} value={p.title}>
                                {p.title}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      {/* Multi-Select Jurisdiction Filter Controls */}
                      <div>
                        <span className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2.5">
                          Jurisdiction(s)
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {FORM_JURISDICTION_OPTIONS.map((option) => {
                            const selected = selectedJurisdictions.includes(option);
                            return (
                              <button
                                key={option}
                                type="button"
                                onClick={() => toggleJurisdiction(option)}
                                aria-pressed={selected}
                                className={`min-h-[38px] px-3.5 py-2 text-[12px] font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                                  selected
                                    ? 'bg-[#0F1C18] text-[#F5F3EE] border-[#0F1C18]'
                                    : 'bg-[#FAF9F6] text-[#3D4642] border-[#D5D0C6] hover:border-[#0F1C18]'
                                }`}
                              >
                                {option}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="averexa-message"
                          className="block font-mono text-[10px] uppercase tracking-[0.15em] text-[#666F6B] mb-2"
                        >
                          What do you need?
                        </label>
                        <textarea
                          id="averexa-message"
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="A few lines is plenty."
                          className="w-full bg-transparent border-b border-[#CFCAC0] focus:border-[#0F1C18] py-2 text-[14px] text-[#141D1A] placeholder:text-[#9AA09C] outline-none transition-colors resize-y"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="text-[12.5px] font-medium text-[#A83816] bg-[#C85028]/10 border border-[#C85028]/30 px-3.5 py-2.5"
                        >
                          {formError}
                        </p>
                      )}

                      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                        <p className="text-[11.5px] leading-[1.5] text-[#6E7672] max-w-[260px]">
                          We&apos;ll only use your details to respond to this enquiry.
                        </p>
                        <button
                          type="submit"
                          className="min-h-[46px] px-6 py-3 bg-[#C85028] hover:bg-[#B24420] text-white text-[13px] font-medium inline-flex items-center justify-center gap-3 transition-colors cursor-pointer whitespace-nowrap shrink-0"
                        >
                          <span>Send enquiry</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* QUIET INSTITUTIONAL FOOTER */}
      <footer className="bg-[#F5F3EE] border-t border-[#DEDAD0] pt-14 pb-10">
        <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12">
            <div className="md:col-span-4 space-y-5">
              <p className="text-[13px] leading-[1.65] text-[#555E5A] max-w-[290px]">
                Averexa Global is a group of locally registered companies in the USA, UK, UAE and
                Sri Lanka.
              </p>
              <div className="flex items-center gap-2">
                <a
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement('contact');
                  }}
                  aria-label="Connect on LinkedIn"
                  className="w-9 h-9 border border-[#DEDAD0] inline-flex items-center justify-center text-[#3D4642] hover:border-[#0F1C18] hover:text-[#0F1C18] transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                </a>
                <a
                  href="mailto:hello@averexaglobal.com"
                  aria-label="Email Averexa Global"
                  className="w-9 h-9 border border-[#DEDAD0] inline-flex items-center justify-center text-[#3D4642] hover:border-[#0F1C18] hover:text-[#0F1C18] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#858D89] mb-4">
                Practices
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-[13px] text-[#3D4642]">
                {PRACTICES.map((p) => (
                  <li key={p.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePracticeId(p.id);
                        scrollToElement('services');
                      }}
                      className="hover:text-[#C85028] transition-colors text-left cursor-pointer"
                    >
                      {p.shortTitle}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#858D89] mb-4">
                Company
              </p>
              <ul className="space-y-2.5 text-[13px] text-[#3D4642]">
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToElement('company')}
                    className="hover:text-[#C85028] transition-colors cursor-pointer"
                  >
                    About the group
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToElement('jurisdictions')}
                    className="hover:text-[#C85028] transition-colors cursor-pointer"
                  >
                    Jurisdictions
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToElement('approach')}
                    className="hover:text-[#C85028] transition-colors cursor-pointer"
                  >
                    Approach
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => scrollToElement('contact')}
                    className="hover:text-[#C85028] transition-colors cursor-pointer"
                  >
                    Contact
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 border-t border-[#DEDAD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[12px] text-[#7A827E]">
            <p>© 2026 Averexa Global. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setLegalTopic('privacy')}
                className="hover:text-[#141D1A] transition-colors cursor-pointer"
              >
                Privacy
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('terms')}
                className="hover:text-[#141D1A] transition-colors cursor-pointer"
              >
                Terms
              </button>
              <button
                type="button"
                onClick={() => setLegalTopic('entities')}
                className="hover:text-[#141D1A] transition-colors cursor-pointer"
              >
                Legal entities
              </button>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />
    </div>
  );
}
