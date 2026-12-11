import React from 'react';
import {
  ArrowRight,
  CalendarCheck,
  CalendarSearch,
  HelpCircle,
  Images,
  MapPin,
  MessageCircle,
  PhoneCall,
} from 'lucide-react';
import {
  BusinessContactConfig,
  buildBeforeAfterWhatsAppUrl,
  buildWhatsAppEnquiryUrl,
} from '../config/business';
import { resolveAssetUrl } from '../utils/assets';

interface FeaturesSectionProps {
  config: BusinessContactConfig;
}

interface PremiumFeatureItem {
  number: string;
  title: string;
  marathiSummary: string;
  englishSubtitle: string;
  ctaLabel: string;
  href: string;
  external?: boolean;
  icon: React.ComponentType<{ className?: string }>;
}

export function FeaturesSection({ config }: FeaturesSectionProps) {
  const premiumFeatures: PremiumFeatureItem[] = [
    {
      number: '01',
      title: 'Online Booking System',
      englishSubtitle: 'Instant Web Request & Auto WhatsApp Alert',
      marathiSummary: 'ग्राहक वेबसाईटवरून कार्यक्रमाची बुकिंग विनंती करू शकतील',
      ctaLabel: 'Open Booking Form',
      href: '#booking',
      icon: CalendarCheck,
    },
    {
      number: '02',
      title: 'Direct WhatsApp Enquiry',
      englishSubtitle: 'One-Tap Chat With Hemant Kawale',
      marathiSummary: 'एका क्लिक मध्ये व्हाट्सअप वर चौकशी करता येईल',
      ctaLabel: 'Chat on WhatsApp',
      href: buildWhatsAppEnquiryUrl(config.whatsappNumber),
      external: true,
      icon: MessageCircle,
    },
    {
      number: '03',
      title: 'Date Availability Checker',
      englishSubtitle: 'Live Calendar Slot Verification',
      marathiSummary: 'ग्राहकांना त्यांचा कार्यक्रमाची तारीख उपलब्ध आहे की नाही हे कळेल',
      ctaLabel: 'Check Event Date',
      href: '#booking',
      icon: CalendarSearch,
    },
    {
      number: '04',
      title: 'Google Maps Location',
      englishSubtitle: 'Pimpalgaon, Mukhed Phata Studio Pin',
      marathiSummary: 'ऑफिस किंवा स्टुडिओचे लोकेशन गुगल वर पाहता येतील',
      ctaLabel: 'View Studio Map',
      href: '#contact',
      icon: MapPin,
    },
    {
      number: '05',
      title: 'Before & After Gallery Provide',
      englishSubtitle: 'Venue Transformation Photos on WhatsApp',
      marathiSummary: 'सजावटी पूर्वी आणि सजावटी नंतरचे फोटो तुम्हाला व्हाट्सअप वर भेटले जातील',
      ctaLabel: 'Request Before & After',
      href: buildBeforeAfterWhatsAppUrl(config.whatsappNumber),
      external: true,
      icon: Images,
    },
    {
      number: '06',
      title: 'FAQ Section',
      englishSubtitle: 'Clear Answers for Every Celebration',
      marathiSummary: 'ग्राहकांच्या सामान्य प्रश्नांची उत्तरे',
      ctaLabel: 'Read Answers',
      href: '#faq',
      icon: HelpCircle,
    },
    {
      number: '07',
      title: 'Instant Call Back Request',
      englishSubtitle: 'Name & Mobile Priority Callback',
      marathiSummary: 'ग्राहक नाव आणि नंबर देऊन कॉल ची विनंती करू शकतील',
      ctaLabel: 'Request Callback',
      href: '#callback-request',
      icon: PhoneCall,
    },
  ];

  const cardThemes = [
    {
      bar: 'from-pink-400 via-rose-500 to-red-600',
      iconBox: 'border-rose-400/40 bg-gradient-to-br from-pink-500/20 to-red-700/30 text-rose-300',
      subtitle: 'text-rose-300',
      cta: 'text-rose-300 hover:text-white',
    },
    {
      bar: 'from-emerald-400 via-green-500 to-teal-500',
      iconBox: 'border-emerald-400/40 bg-gradient-to-br from-emerald-500/20 to-teal-700/30 text-emerald-300',
      subtitle: 'text-emerald-300',
      cta: 'text-emerald-300 hover:text-white',
    },
    {
      bar: 'from-cyan-400 via-sky-500 to-blue-600',
      iconBox: 'border-sky-400/40 bg-gradient-to-br from-cyan-500/20 to-blue-700/30 text-sky-300',
      subtitle: 'text-sky-300',
      cta: 'text-sky-300 hover:text-white',
    },
    {
      bar: 'from-indigo-400 via-violet-500 to-purple-600',
      iconBox: 'border-violet-400/40 bg-gradient-to-br from-indigo-500/20 to-purple-700/30 text-violet-300',
      subtitle: 'text-violet-300',
      cta: 'text-violet-300 hover:text-white',
    },
    {
      bar: 'from-teal-400 via-emerald-500 to-green-600',
      iconBox: 'border-teal-400/40 bg-gradient-to-br from-teal-500/20 to-emerald-700/30 text-teal-300',
      subtitle: 'text-teal-300',
      cta: 'text-teal-300 hover:text-white',
    },
    {
      bar: 'from-amber-400 via-yellow-500 to-orange-500',
      iconBox: 'border-amber-400/40 bg-gradient-to-br from-amber-500/20 to-orange-700/30 text-amber-300',
      subtitle: 'text-amber-300',
      cta: 'text-amber-300 hover:text-white',
    },
    {
      bar: 'from-orange-400 via-amber-500 to-yellow-500',
      iconBox: 'border-orange-400/40 bg-gradient-to-br from-orange-500/20 to-amber-700/30 text-orange-300',
      subtitle: 'text-orange-300',
      cta: 'text-orange-300 hover:text-white',
    },
  ];

  return (
    <section
      id="features"
      className="relative overflow-hidden bg-gradient-to-b from-[#240614] via-[#4a0b24] to-[#1a081d] py-20 lg:py-28"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <img
          src={resolveAssetUrl('/src/assets/images/portfolio_royal_mandap_1796735236194.jpg')}
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-[0.09] saturate-110"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#240614]/92 via-[#4a0b24]/84 to-[#1a081d]" />
      </div>

      {/* Smooth Pink + Red Ambient Orbs for Slide 2 Fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-32 h-96 w-96 rounded-full bg-pink-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none right-0 bottom-20 absolute h-96 w-96 rounded-full bg-red-600/18 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold tracking-[0.22em] text-amber-300 uppercase">
              Premium Digital Experience
            </p>
            <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Premium Features Built for Effortless Event Planning
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-rose-100/85">
            Everything families and event planners need—from live date verification and online
            booking to direct WhatsApp Before &amp; After transformations.
          </p>
        </div>

        <div
          data-testid="premium-features-grid"
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12"
        >
          {premiumFeatures.map((feat, idx) => {
            const Icon = feat.icon;
            const theme = cardThemes[idx % cardThemes.length];
            const spanClass = idx < 4 ? 'lg:col-span-3' : 'lg:col-span-4';
            return (
              <div
                key={feat.number}
                className={`blue-glass-card group relative flex flex-col justify-between rounded-2xl p-6 transition-all duration-200 hover:-translate-y-1 ${spanClass}`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${theme.bar} opacity-85 group-hover:opacity-100`}
                />

                <div>
                  <div className="mb-4 flex items-center justify-between">
                    <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl border shadow-inner ${theme.iconBox}`}>
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-bold tracking-widest text-rose-200/75 tabular-nums">
                      {feat.number}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-white">
                    {feat.title}
                  </h3>
                  <p className={`mt-1 text-xs font-medium ${theme.subtitle}`}>
                    {feat.englishSubtitle}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-rose-50/90">
                    {feat.marathiSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-rose-400/20">
                  <a
                    href={feat.href}
                    target={feat.external ? '_blank' : undefined}
                    rel={feat.external ? 'noopener noreferrer' : undefined}
                    className={`inline-flex items-center gap-1.5 text-xs font-bold tracking-wide transition-colors ${theme.cta}`}
                  >
                    <span>{feat.ctaLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
