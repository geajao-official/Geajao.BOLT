import { useEffect, useState } from 'react';
import { Download, ShieldCheck, Smartphone } from 'lucide-react';

const APK_URL =
  'https://drive.google.com/file/d/1jHSRdEpqDCWXDj63yAV5hr3EvujIIKRv/view?usp=drivesdk';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => setReady(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="dl-page relative flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-white px-5 py-10 text-slate-600 selection:bg-sky-100">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap');
        .dl-page{font-family:'Manrope',system-ui,sans-serif;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}
        @keyframes dl-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes dl-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}
        .dl-float{animation:dl-float 8s ease-in-out infinite}
        .dl-rise{animation:dl-rise .7s cubic-bezier(.2,.75,.25,1) both}
        .dl-delay-1{animation-delay:.1s}.dl-delay-2{animation-delay:.2s}
        .dl-card{
          background:rgba(255,255,255,.95);
          border:1px solid rgba(226,232,240,.9);
          box-shadow:0 20px 60px rgba(15,23,42,.08),inset 0 1px 0 rgba(255,255,255,.9);
          backdrop-filter:blur(18px);
        }
        .dl-btn{
          background:linear-gradient(110deg,#38bdf8,#2563eb 55%,#38bdf8);
          background-size:200% 100%;
          animation:dl-shimmer 7s linear infinite;
          box-shadow:0 14px 34px rgba(37,99,235,.32),inset 0 1px 0 rgba(255,255,255,.35);
          transition:filter .3s ease,transform .3s ease;
        }
        @keyframes dl-shimmer{0%{background-position:0% 50%}100%{background-position:200% 50%}}
        .dl-btn:hover{filter:brightness(1.07);transform:translateY(-2px)}
        .dl-btn:active{transform:scale(.98)}
        @media(prefers-reduced-motion:reduce){
          .dl-float,.dl-rise,.dl-btn{animation:none!important}
        }
      `}</style>

      {/* Soft blue accents on white */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="dl-float absolute -left-24 top-[-6rem] h-80 w-80 rounded-full bg-sky-100/70 blur-[90px]" />
        <div className="dl-float absolute -right-24 bottom-[-6rem] h-96 w-96 rounded-full bg-blue-50/80 blur-[100px]" style={{ animationDelay: '-4s' }} />
      </div>

      <main className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
        {/* Logo badge */}
        <div className="dl-rise mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-sky-100 bg-white shadow-lg shadow-blue-500/10">
          <Smartphone size={36} className="text-blue-600" />
        </div>

        <h1
          className={`dl-rise dl-delay-1 mb-3 text-4xl font-extrabold tracking-tight text-slate-800 transition-all duration-700 sm:text-5xl ${ready ? 'opacity-100' : 'opacity-0'}`}
        >
          Cholo Geajai
        </h1>
        <p className="dl-rise dl-delay-1 mb-10 text-sm font-medium text-slate-500 sm:text-base">
          Download the app for Android
        </p>

        <a
          href={APK_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="dl-btn dl-rise dl-delay-2 inline-flex w-full items-center justify-center gap-3 rounded-full px-8 py-4 text-base font-bold text-white sm:w-auto sm:min-w-72"
        >
          <Download size={20} />
          Download APK
        </a>

        <div className="dl-rise dl-delay-2 mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck size={14} className="text-sky-500" /> Safe &amp; verified
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Smartphone size={14} className="text-sky-500" /> Android
          </span>
        </div>
      </main>

      <footer className="relative z-10 mt-16 text-center">
        <p className="text-xs text-slate-400">© 2026 Geajao · A Mukhosh Initiative</p>
      </footer>
    </div>
  );
}
