import { useRef, useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import { useSectionReveal, useSectionScrollProgress } from '../hooks/useSectionMotion';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-advance',
    question: 'लग्न किंवा कार्यक्रमाच्या तारखेसाठी किती दिवस आधी बुकिंग करावे?',
    answer:
      'नाशिक आणि पिंपळगाव बसवंत परिसरातील लग्नसराईच्या प्रमुख मुहूर्ताच्या तारखांसाठी किमान ४ ते ८ आठवडे आधी बुकिंग करणे उत्तम राहते. तात्काळ तारीख तपासण्यासाठी किंवा बुकिंगसाठी हेमंत कावळे यांना +91 7796319647 वर संपर्क साधा.',
  },
  {
    id: 'faq-before-after',
    question: 'सजावटीपूर्वीचे आणि सजावटीनंतरचे (Before & After) प्रत्यक्ष फोटो पाहता येतील का?',
    answer:
      'होय! आमच्या वेबसाईटवरील कोणत्याही "Before & After" व्हाट्सअप बटनावर क्लिक केल्यास तुम्हाला आमच्या प्रत्यक्ष कामाचे सजावटीपूर्वीचे आणि नंतरचे फोटो थेट व्हाट्सअपवर पाठवले जातील.',
  },
  {
    id: 'faq-customization',
    question: 'फुलांचे रंग, मंडपाची रचना आणि लायटिंग थीम आमच्या पसंतीनुसार बदलता येते का?',
    answer:
      'नक्कीच! तुमच्या लॉन किंवा मंगल कार्यालयाची जागा, पोशाखांचे रंग आणि कार्यक्रमाची वेळ लक्षात घेऊन आम्ही पारंपरिक झेंडू-मोगरा मंडपापासून आधुनिक रॉयल ब्लू आणि पेस्टल थीमपर्यंत प्रत्येक सजावट खास डिझाईन करतो.',
  },
  {
    id: 'faq-areas',
    question: 'पिंपळगाव आणि नाशिक शहराबाहेर इतर ठिकाणी तुमची सेवा उपलब्ध आहे का?',
    answer:
      'पिंपळगाव बसवंत, मुखेड फाटा आणि नाशिक शहरातील सर्व लॉन्स व हॉटेल्ससोबतच आमची टीम निफाड, इगतपुरी, सिन्नर, ओझर, शिर्डी, पुणे आणि आजूबाजूच्या संपूर्ण महाराष्ट्रभर कार्यक्रम व्यवस्थापन आणि सजावटीची सेवा देते.',
  },
  {
    id: 'faq-booking-process',
    question: 'ऑनलाईन बुकिंग फॉर्म भरल्यानंतर पुढील प्रक्रिया काय असते?',
    answer:
      'फॉर्म सबमिट केल्यानंतर तुम्ही वेबसाईटवरच राहता आणि तुम्हाला बुकिंग रेफरन्स पावती मिळते. तसेच तुमच्या कार्यक्रमाची माहिती आमच्या टीमकडे (+91 7796319647) पोहोचते आणि आम्ही जागेची पाहणी व डिझाईन चर्चेसाठी संपर्क साधतो.',
  },
  {
    id: 'faq-callback',
    question: 'इन्स्टंट कॉल बॅक विनंती (Instant Call Back) किती वेळात काम करते?',
    answer:
      'संपर्क विभागात तुमचे नाव आणि मोबाईल नंबर दिल्यास तुमची विनंती तात्काळ नोंदवली जाते आणि आमचे टीम सदस्य लवकरच तुम्हाला कॉल करून संपूर्ण माहिती देतात.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const scrollProgress = useSectionScrollProgress(sectionRef);
  const revealed = useSectionReveal(sectionRef);

  const glowShiftY = Number(((scrollProgress - 0.5) * 48).toFixed(1));
  const spineProgress = Math.min(1, Math.max(0.08, scrollProgress * 1.15));

  return (
    <section
      ref={sectionRef}
      id="faq"
      className="relative overflow-hidden bg-gradient-to-b from-[#1d1007] via-[#2b1709] to-[#04121f] py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${glowShiftY}px, 0)` }}
        className="pointer-events-none absolute -left-24 top-16 h-80 w-80 rounded-full bg-amber-500/14 blur-3xl transition-transform duration-150 ease-out"
      />
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${-glowShiftY}px, 0)` }}
        className="pointer-events-none absolute right-0 bottom-12 h-72 w-72 rounded-full bg-orange-500/12 blur-3xl transition-transform duration-150 ease-out"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-6 lg:px-10">
        <div
          className="mb-10 text-center transition-all duration-700 ease-out"
          style={{
            opacity: revealed ? 1 : 0,
            transform: revealed ? 'translate3d(0, 0, 0)' : 'translate3d(0, 22px, 0)',
          }}
        >
          <p className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.22em] text-amber-300 uppercase">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>नेहमी विचारले जाणारे प्रश्न</span>
          </p>
          <h2 className="text-balance mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            ग्राहकांच्या सामान्य प्रश्नांची उत्तरे
          </h2>
          <p className="mt-2.5 text-sm text-amber-100/80">
            बुकिंग प्रक्रिया, सजावट कस्टमायझेशन, सेवा क्षेत्र आणि कॉलबॅक सुविधेबद्दल सर्व महत्त्वाची माहिती.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-9">
          {/* Vertical Golden Scroll-Progress Spine */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 bottom-2 left-1.5 w-[2px] rounded-full bg-amber-500/15 sm:left-2.5"
          >
            <div
              style={{ transform: `scaleY(${spineProgress})` }}
              className="h-full w-full origin-top rounded-full bg-gradient-to-b from-amber-300 via-orange-400 to-rose-400 shadow-[0_0_12px_rgba(251,191,36,0.55)] transition-transform duration-150 ease-out"
            />
            <span
              style={{ top: `${Math.round(spineProgress * 100)}%` }}
              className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-300 shadow-[0_0_16px_rgba(251,191,36,0.95)] ring-4 ring-amber-400/20 transition-[top] duration-150 ease-out"
            />
          </div>

          <div className="space-y-3.5">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  style={{
                    opacity: revealed ? 1 : 0,
                    transform: revealed
                      ? 'perspective(900px) translate3d(0, 0, 0) rotateX(0deg)'
                      : 'perspective(900px) translate3d(0, 26px, 0) rotateX(6deg)',
                    transitionDelay: `${idx * 75}ms`,
                  }}
                  className={`overflow-hidden rounded-2xl border bg-[#1b0f08]/85 backdrop-blur-xl shadow-lg transition-all duration-500 ${
                    isOpen
                      ? 'border-amber-300/60 shadow-[0_12px_36px_rgba(245,158,11,0.16)]'
                      : 'border-amber-400/25 hover:border-amber-300/45'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${item.id}-panel`}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left focus-visible:outline-2 focus-visible:outline-amber-300"
                  >
                    <span className="font-display text-base font-bold text-white sm:text-lg">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-amber-300 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="animate-faq-reveal border-t border-amber-400/15 px-6 pt-4 pb-5 text-sm leading-relaxed text-amber-50/90"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
