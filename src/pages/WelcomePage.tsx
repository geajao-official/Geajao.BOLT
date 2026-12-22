import { useEffect, useState } from 'react';
import {
  ArrowRight, BookOpen, Heart, Instagram, Mail, MessageCircle, Share2,
  Shield, UserPlus, Users, Compass, Sparkles,
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import Logo from '@/components/Logo';

interface WelcomePageProps {
  onGetIn: () => void;
}

const CONTACT_EMAIL = 'geajao.official@gmail.com';
const CONTACT_INSTAGRAM = '_.Mukhosh._';
const CONTACT_INSTAGRAM_URL =
  'https://www.instagram.com/_.mukhosh._?utm_source=ig_web_button_share_sheet&fqnt=ZDNlZDc0MzIxNw==';

type Card = {
  icon: typeof Users;
  title: string;
  text: string;
};

const GUIDE_STEPS: Card[] = [
  {
    icon: UserPlus,
    title: '1. Create your account',
    text: 'Sign up with your email and a username. Pick a password you remember.',
  },
  {
    icon: Shield,
    title: '2. Get verified',
    text: 'Submit your ID for a quick check. Once approved, the whole community opens up.',
  },
  {
    icon: Compass,
    title: '3. Find your friends',
    text: 'Discover fellow cadets and send friend requests from the Friends page.',
  },
  {
    icon: Share2,
    title: '4. Share & chat',
    text: 'Post moments on the feed, react, comment, and message friends privately.',
  },
];

const FEATURES: Card[] = [
  {
    icon: Users,
    title: 'Find your people',
    text: 'Discover fellow cadets and build your circle.',
  },
  {
    icon: BookOpen,
    title: 'Share your moments',
    text: 'Post updates, photos, and memories on the feed.',
  },
  {
    icon: MessageCircle,
    title: 'Chat privately',
    text: 'Message friends and groups in real time.',
  },
  {
    icon: Heart,
    title: 'React & support',
    text: 'Like, love, and cheer on your community.',
  },
];

export default function WelcomePage({ onGetIn }: WelcomePageProps) {
  const [photos, setPhotos] = useState<string[]>([]);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchPhotos = async () => {
      try {
        const { data, error } = await supabase
          .from('slideshow_photos')
          .select('photo_url')
          .eq('is_active', true)
          .order('display_order', { ascending: true });
        if (error) throw error;
        if (!cancelled && data?.length) setPhotos(data.map((p) => p.photo_url));
      } catch {
        // Slideshow is optional; the page works without it.
      }
    };
    fetchPhotos();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (photos.length <= 1) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setSlide((s) => (s + 1) % photos.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [photos.length]);

  const hasPhotos = photos.length > 0;

  return (
    <div className="lc-page relative flex min-h-screen flex-col overflow-x-clip bg-gradient-to-b from-white via-sky-50 to-blue-100 text-slate-700 selection:bg-sky-200">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        .lc-page{font-family:'Manrope',system-ui,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
        @keyframes lc-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes lc-rise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}
        @keyframes lc-shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
        @keyframes lc-ripple{0%{transform:translate(-50%,-50%) scale(.6);opacity:.5}100%{transform:translate(-50%,-50%) scale(1.8);opacity:0}}
        .lc-float{animation:lc-float 7s ease-in-out infinite}
        .lc-rise{animation:lc-rise .7s cubic-bezier(.2,.75,.25,1) both}
        .lc-delay-1{animation-delay:.08s}.lc-delay-2{animation-delay:.16s}.lc-delay-3{animation-delay:.24s}
        .lc-glass{
          background:linear-gradient(150deg,rgba(255,255,255,.88),rgba(255,255,255,.6));
          border:1px solid rgba(255,255,255,.9);
          box-shadow:0 10px 40px rgba(56,120,190,.10),inset 0 1px 0 rgba(255,255,255,.9);
          backdrop-filter:blur(18px);
        }
        .lc-glass-hover{transition:transform .3s ease,box-shadow .3s ease,border-color .3s ease}
        .lc-glass-hover:hover{transform:translateY(-4px);box-shadow:0 18px 50px rgba(56,120,190,.16);border-color:rgba(147,197,253,.9)}
        .lc-cta{
          position:relative;overflow:hidden;
          background:linear-gradient(110deg,#38bdf8,#2563eb 55%,#38bdf8);
          background-size:200% 100%;
          animation:lc-shimmer 7s linear infinite;
          box-shadow:0 12px 30px rgba(37,99,235,.30),inset 0 1px 0 rgba(255,255,255,.35);
          transition:filter .3s ease,transform .3s ease;
        }
        .lc-cta:hover{filter:brightness(1.07);transform:translateY(-2px)}
        .lc-cta:active{transform:scale(.98)}
        .lc-ripple{
          position:absolute;left:50%;top:50%;border-radius:9999px;
          border:1.5px solid rgba(56,189,248,.45);
          transform:translate(-50%,-50%) scale(.6);
          animation:lc-ripple 4.5s ease-out infinite;pointer-events:none;
        }
        @media(prefers-reduced-motion:reduce){
          .lc-float,.lc-rise,.lc-cta,.lc-ripple{animation:none!important}
        }
      `}</style>

      {/* Soft liquid background blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="lc-float absolute -left-24 top-[-6rem] h-80 w-80 rounded-full bg-sky-200/60 blur-[90px]" />
        <div className="lc-float absolute right-[-8rem] top-[18%] h-96 w-96 rounded-full bg-blue-200/50 blur-[100px]" style={{ animationDelay: '-3s' }} />
        <div className="lc-float absolute bottom-[-6rem] left-[28%] h-80 w-80 rounded-full bg-cyan-100/70 blur-[90px]" style={{ animationDelay: '-5s' }} />
      </div>

      {/* Community photo slideshow, lightly tinted into the background */}
      {hasPhotos && (
        <div className="pointer-events-none absolute inset-0" aria-label="Featured community photos">
          {photos.map((url, idx) => (
            <div
              key={`${url}-${idx}`}
              className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
              style={{ opacity: idx === slide ? 0.14 : 0 }}
              aria-hidden={idx !== slide}
            >
              <img src={url} alt={`Community showcase ${idx + 1}`} decoding="async" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-sky-50/60 to-blue-100/70" />
            </div>
          ))}
        </div>
      )}

      {/* Header */}
      <header className="relative z-10 mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-2xl border border-sky-100 bg-white/80 shadow-sm">
            <Logo className="h-9 w-9" />
          </div>
          <div className="text-left">
            <p className="text-[15px] font-extrabold leading-none text-slate-800 sm:text-base">Geajao</p>
            <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.22em] text-sky-500">.CADETS.</p>
          </div>
        </div>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-500 md:flex">
          <a href="#guide" className="transition hover:text-blue-600">User guide</a>
          <a href="#features" className="transition hover:text-blue-600">Features</a>
          <a href="#contact" className="transition hover:text-blue-600">Contact</a>
        </nav>
        <button
          onClick={onGetIn}
          className="inline-flex items-center gap-2 rounded-full border border-sky-200 bg-white/80 px-4 py-2.5 text-xs font-semibold text-blue-600 shadow-sm transition hover:border-sky-300 hover:bg-white sm:text-sm"
        >
          Sign in <ArrowRight size={15} />
        </button>
      </header>

      {/* Hero */}
      <main className="relative z-10 mx-auto w-full max-w-6xl flex-1 px-5 pt-10 sm:px-8">
        <section className="lc-rise mx-auto max-w-2xl text-center">
          <div className="lc-glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10px] font-semibold uppercase tracking-[.22em] text-sky-600 sm:text-xs">
            <Sparkles size={13} className="text-sky-500" />
            A community built for cadets
          </div>
          <h1 className="mb-4 text-5xl font-extrabold tracking-tight text-slate-800 sm:text-6xl">
            Cholo{' '}
            <span className="bg-gradient-to-r from-sky-400 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Geajai.
            </span>
          </h1>
          <p lang="bn" className="mb-5 text-xl font-bold text-sky-600 sm:text-2xl">চলো গ্যাজাই</p>
          <p className="mx-auto mb-8 max-w-xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
            Your own corner of the internet to meet fellow cadets, share moments, and keep your circle close. Simple, clean, and made for you.
          </p>
          <div className="lc-rise lc-delay-1 relative mb-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <button
              onClick={onGetIn}
              className="lc-cta inline-flex w-full max-w-xs items-center justify-center gap-3 rounded-full px-7 py-3.5 text-base font-bold text-white sm:w-auto sm:min-w-56"
            >
              Join the community
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/25">
                <ArrowRight size={17} />
              </span>
            </button>
            <a
              href="#guide"
              className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold text-slate-600 transition hover:text-blue-600"
            >
              How it works <ArrowRight size={15} />
            </a>
            <span className="lc-ripple hidden sm:block" style={{ width: 240, height: 240 }} />
          </div>
          <div className="lc-rise lc-delay-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-500">
            <span className="inline-flex items-center gap-2"><Shield size={14} className="text-sky-500" /> Verified community</span>
            <span className="inline-flex items-center gap-2"><Users size={14} className="text-sky-500" /> Made for cadets</span>
            <span className="inline-flex items-center gap-2"><Heart size={14} className="text-sky-500" /> Find your circle</span>
          </div>
        </section>

        {/* User guide */}
        <section id="guide" className="lc-rise lc-delay-2 mx-auto mt-16 max-w-5xl scroll-mt-24 sm:mt-20">
          <div className="mb-8 text-center">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.3em] text-sky-500">User guide</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">How it works</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">Four simple steps to get started. No confusion, no clutter.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDE_STEPS.map(({ icon: Icon, title, text }) => (
              <article key={title} className="lc-glass lc-glass-hover rounded-3xl p-5 text-left">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 text-blue-600">
                  <Icon size={21} />
                </div>
                <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-slate-500">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="lc-rise lc-delay-2 mx-auto mt-16 max-w-5xl scroll-mt-24 sm:mt-20">
          <div className="mb-8 text-center">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.3em] text-sky-500">Features</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-slate-800 sm:text-4xl">Everything in one place</h2>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-500">All the important things, kept simple.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map(({ icon: Icon, title, text }) => (
              <article key={title} className="lc-glass lc-glass-hover rounded-3xl p-5 text-left">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-100 to-blue-100 text-blue-600">
                  <Icon size={21} />
                </div>
                <h3 className="text-sm font-bold text-slate-800">{title}</h3>
                <p className="mt-1.5 text-[13px] leading-6 text-slate-500">{text}</p>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="lc-rise lc-delay-3 mx-auto mb-20 mt-16 max-w-3xl scroll-mt-24 sm:mt-20">
          <div className="lc-glass rounded-[2rem] p-7 text-center sm:p-9">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[.3em] text-sky-500">Contact</p>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-800 sm:text-3xl">Need help? Talk to us.</h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
              Questions, feedback, or trouble signing in? Reach out any time.
            </p>
            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <a
                href={CONTACT_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="lc-glass-hover flex items-center gap-3 rounded-2xl border border-sky-100 bg-white/80 p-4 text-left shadow-sm transition hover:border-sky-300"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-400 to-blue-500 text-white">
                  <Instagram size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400">Instagram</span>
                  <span className="block truncate text-sm font-bold text-slate-800">{CONTACT_INSTAGRAM}</span>
                </span>
                <ArrowRight size={16} className="ml-auto shrink-0 text-sky-400" />
              </a>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="lc-glass-hover flex items-center gap-3 rounded-2xl border border-sky-100 bg-white/80 p-4 text-left shadow-sm transition hover:border-sky-300"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-400 text-white">
                  <Mail size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-semibold uppercase tracking-[.18em] text-slate-400">Email</span>
                  <span className="block truncate text-sm font-bold text-slate-800">{CONTACT_EMAIL}</span>
                </span>
                <ArrowRight size={16} className="ml-auto shrink-0 text-sky-400" />
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-sky-100/80 bg-white/60 backdrop-blur-md">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-3 px-5 py-7 text-center sm:flex-row sm:justify-between sm:text-left">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white shadow-sm">
              <Logo className="h-7 w-7" />
            </div>
            <p className="text-xs text-slate-500">© 2026 Geajao · A Mukhosh Initiative</p>
          </div>
          <nav className="flex items-center gap-5 text-xs font-medium text-slate-500">
            <a href="#guide" className="transition hover:text-blue-600">User guide</a>
            <a href="#contact" className="transition hover:text-blue-600">Contact</a>
          </nav>
          <p className="text-xs text-slate-500">
            Specially Dedicated to <span className="font-bold text-slate-700">50th-CCR</span>
            {' '}and{' '}
            <span className="font-bold text-slate-700">2024 Batch-CC</span>
          </p>
        </div>
      </footer>
    </div>
  );
}
