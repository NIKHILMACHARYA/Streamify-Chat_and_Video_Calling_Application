import { Link } from "react-router";
import {
  ShipWheelIcon,
  MessageSquareIcon,
  VideoIcon,
  UsersIcon,
  ZapIcon,
  ShieldCheckIcon,
  StarIcon,
  ArrowRightIcon,
  CheckIcon,
  GlobeIcon,
  SparklesIcon,
  MicIcon,
} from "lucide-react";
import FloatingLines from "../components/FloatingLines";



/* ─── Fake Chat Mockup ─────────────────────────────────── */
const ChatMockup = () => (
  <div
    className="w-full max-w-sm rounded-3xl overflow-hidden shadow-2xl border border-white/10"
    style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}
  >
    {/* Header */}
    <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
      <div className="w-9 h-9 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
        A
      </div>
      <div className="flex-1">
        <p className="font-semibold text-sm text-white">Aiko Tanaka</p>
        <p className="text-xs text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block animate-pulse" /> Online
        </p>
      </div>
      <div className="w-7 h-7 rounded-full bg-violet-500/20 border border-violet-500/30 flex items-center justify-center">
        <VideoIcon className="size-3.5 text-violet-400" />
      </div>
    </div>

    {/* Messages */}
    <div className="p-4 space-y-3 min-h-[220px]">
      <div className="flex items-end gap-2">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
        <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-3 py-2 max-w-[78%]">
          <p className="text-xs text-white/80">こんにちは！How's your Spanish practice? 🇯🇵</p>
        </div>
      </div>
      <div className="flex items-end gap-2 flex-row-reverse">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 flex-shrink-0" />
        <div className="rounded-2xl rounded-br-sm px-3 py-2 max-w-[78%]" style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)" }}>
          <p className="text-xs text-white">¡Muy bien! Kanji is still tough though 😅</p>
        </div>
      </div>
      <div className="flex items-end gap-2">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
        <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-3 py-2 max-w-[78%]">
          <p className="text-xs text-white/80">Let's video call later! I'll help 🎉</p>
        </div>
      </div>
      {/* Typing */}
      <div className="flex items-end gap-2">
        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-500 to-indigo-500 flex-shrink-0" />
        <div className="bg-white/10 border border-white/10 rounded-2xl rounded-bl-sm px-3 py-2">
          <div className="flex gap-1 items-center h-4">
            {[0, 150, 300].map((d) => (
              <span key={d} className="w-1.5 h-1.5 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: `${d}ms` }} />
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Input bar */}
    <div className="flex items-center gap-2 px-4 py-3 border-t border-white/10">
      <div className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-xs text-white/30">
        Type a message…
      </div>
      <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)" }}>
        <ArrowRightIcon className="size-4 text-white" />
      </div>
    </div>
  </div>
);

/* ─── Fake Video Mockup ────────────────────────────────── */
const VideoMockup = () => (
  <div className="w-full rounded-3xl overflow-hidden shadow-2xl border border-white/10" style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(24px)" }}>
    <div className="relative h-52 bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: "radial-gradient(circle at 30% 40%, rgba(124,58,237,0.3) 0%, transparent 55%), radial-gradient(circle at 80% 65%, rgba(236,72,153,0.3) 0%, transparent 55%)" }} />
      <div className="relative z-10 flex flex-col items-center gap-2">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500 to-blue-500 ring-4 ring-cyan-400/30 flex items-center justify-center text-xl font-bold text-white shadow-lg shadow-cyan-500/30">
          S
        </div>
        <p className="text-white text-sm font-semibold">Sofia Rossi</p>
        <span className="text-xs text-emerald-400 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse inline-block" /> Connected · 04:32
        </span>
      </div>
      {/* Self PiP */}
      <div className="absolute bottom-3 right-3 w-20 h-14 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-700 border border-white/20 flex items-center justify-center shadow-lg">
        <div className="w-7 h-7 rounded-full bg-white/20 flex items-center justify-center text-white font-bold text-sm">Y</div>
      </div>
      {/* Live badge */}
      <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500/80 backdrop-blur-sm text-white text-xs font-bold px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" /> LIVE
      </div>
    </div>
    {/* Controls */}
    <div className="flex items-center justify-center gap-4 py-4 px-5">
      <button className="w-11 h-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
        <MicIcon className="size-4 text-white" />
      </button>
      <button className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center hover:bg-red-600 transition-colors shadow-lg shadow-red-500/40">
        <svg className="size-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" /></svg>
      </button>
      <button className="w-11 h-11 rounded-full bg-white/10 border border-white/10 flex items-center justify-center hover:bg-white/20 transition-colors">
        <VideoIcon className="size-4 text-white" />
      </button>
    </div>
  </div>
);

/* ─── Feature card ─────────────────────────────────────── */
const FeatureCard = ({ icon: Icon, title, desc, gradient }) => (
  <div
    className="group rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
    style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}
  >
    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-lg`}>
      <Icon className="size-6 text-white" />
    </div>
    <h3 className="font-bold text-lg mb-2 text-white">{title}</h3>
    <p className="text-white/50 text-sm leading-relaxed">{desc}</p>
  </div>
);

/* ─── Main Page ────────────────────────────────────────── */
const LandingPage = () => {
  return (
    <div className="min-h-screen overflow-x-hidden" style={{ background: "#030303" }}>

      {/* ── Floating Lines WebGL Background ── */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", filter: "blur(2px)" }}>
        <FloatingLines
          linesGradient={["#a78bfa", "#f472b6", "#22d3ee", "#a78bfa"]}
          enabledWaves={["top", "middle", "bottom"]}
          lineCount={[8, 10, 12]}
          lineDistance={[29.5, 29.5, 29.5]}
          bendRadius={5.5}
          bendStrength={-0.5}
          animationSpeed={0.8}
          interactive={true}
          parallax={true}
          parallaxStrength={0.15}
          mixBlendMode="screen"
        />
      </div>

      {/* ── Soft dark vignette over the lines ── */}
      <div style={{ position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none", background: "radial-gradient(ellipse at 50% 40%, rgba(3,3,3,0.45) 0%, rgba(3,3,3,0.82) 100%)" }} />

      {/* ── All Page Content (above canvas) ── */}
      <div style={{ position: "relative", zIndex: 1 }}>

      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 border-b border-white/[0.08]" style={{ background: "rgba(3,3,3,0.75)", backdropFilter: "blur(20px)" }}>
        <div className="container mx-auto max-w-6xl px-5 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShipWheelIcon className="size-8 text-violet-400" />
            <span className="text-2xl font-bold font-mono tracking-wider" style={{ background: "linear-gradient(90deg,#a78bfa,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Streamify
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden sm:flex items-center text-sm text-white/60 hover:text-white px-4 py-2 rounded-full transition-colors">
              Log In
            </Link>
            <Link
              to="/signup"
              className="flex items-center gap-1.5 text-sm font-semibold text-white px-5 py-2 rounded-full transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", boxShadow: "0 0 20px rgba(124,58,237,0.4)" }}
            >
              Get Started <ArrowRightIcon className="size-3.5" />
            </Link>
          </div>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-20 pb-32 px-5">
        {/* Glowing orbs */}
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.18) 0%, transparent 70%)" }} />
        <div className="absolute top-20 right-0 w-[400px] h-[400px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)" }} />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)" }} />

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12">

            {/* Left */}
            <div className="flex-1 text-center lg:text-left">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold text-violet-300 px-4 py-2 rounded-full mb-6 border"
                style={{ background: "rgba(124,58,237,0.12)", borderColor: "rgba(124,58,237,0.3)" }}
              >
                <SparklesIcon className="size-3.5" />
                Real-time Language Exchange Platform
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight tracking-tight mb-6 text-white">
                Connect. Chat.
                <br />
                <span style={{ background: "linear-gradient(90deg,#a78bfa,#f472b6,#22d3ee)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  Learn Together.
                </span>
              </h1>

              <p className="text-white/50 text-lg leading-relaxed mb-10 max-w-lg mx-auto lg:mx-0">
                Meet language partners from around the world. Practice through real-time chat and HD video calls — all in one beautifully crafted app.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
                <Link
                  to="/signup"
                  className="flex items-center justify-center gap-2 text-white font-semibold px-8 py-3.5 rounded-full transition-all hover:opacity-90 hover:scale-105 text-sm"
                  style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", boxShadow: "0 0 30px rgba(124,58,237,0.45)" }}
                >
                  Start for Free <ArrowRightIcon className="size-4" />
                </Link>
                <Link
                  to="/login"
                  className="flex items-center justify-center gap-2 text-white/70 font-semibold px-8 py-3.5 rounded-full border border-white/15 hover:border-white/30 hover:text-white transition-all text-sm"
                  style={{ background: "rgba(255,255,255,0.04)" }}
                >
                  Log In
                </Link>
              </div>

              {/* Social proof */}
              <div className="flex flex-col sm:flex-row items-center gap-4 mt-10 justify-center lg:justify-start">
                <div className="flex -space-x-3">
                  {["from-violet-500 to-indigo-500","from-pink-500 to-rose-500","from-cyan-500 to-blue-500","from-emerald-500 to-teal-500"].map((g, i) => (
                    <div key={i} className={`w-9 h-9 rounded-full bg-gradient-to-br ${g} ring-2 ring-black flex items-center justify-center text-white font-bold text-xs`}>
                      {["A","M","K","S"][i]}
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center gap-1 text-yellow-400">
                    {[...Array(5)].map((_, i) => <StarIcon key={i} className="size-3.5 fill-current" />)}
                  </div>
                  <p className="text-white/40 text-xs mt-0.5">Loved by 10,000+ learners worldwide</p>
                </div>
              </div>
            </div>

            {/* Right: Mockups */}
            <div className="flex-1 flex items-center justify-center w-full max-w-md lg:max-w-none">
              <div className="relative w-full max-w-[400px]">
                <div className="relative z-10">
                  <ChatMockup />
                </div>
                <div className="absolute -bottom-10 -right-4 sm:-right-10 z-20 w-56 scale-90 origin-bottom-right drop-shadow-2xl">
                  <VideoMockup />
                </div>
                {/* Floating: languages */}
                <div className="absolute -top-4 -left-4 sm:-left-8 z-30 rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 border border-white/10" style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)" }}>
                  <GlobeIcon className="size-4 text-violet-400" />
                  <div>
                    <p className="text-xs font-bold text-white">50+ Languages</p>
                    <p className="text-xs text-white/40">Available now</p>
                  </div>
                </div>
                {/* Floating: online */}
                <div className="absolute top-1/2 -right-2 sm:-right-10 z-30 rounded-2xl px-3 py-2 shadow-xl flex items-center gap-2 border border-white/10" style={{ background: "rgba(255,255,255,0.06)", backdropFilter: "blur(16px)" }}>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <div>
                    <p className="text-xs font-bold text-white">2,400+ Online</p>
                    <p className="text-xs text-white/40">Right now</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-12 border-y border-white/[0.06]" style={{ background: "rgba(255,255,255,0.02)" }}>
        <div className="container mx-auto max-w-5xl px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "10K+", label: "Active Users" },
              { value: "50+",  label: "Languages"    },
              { value: "1M+",  label: "Messages Sent"},
              { value: "98%",  label: "Satisfaction" },
            ].map((s) => (
              <div key={s.label}>
                <p className="text-3xl sm:text-4xl font-extrabold" style={{ background: "linear-gradient(90deg,#a78bfa,#f472b6)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
                  {s.value}
                </p>
                <p className="text-white/40 text-sm mt-1">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 px-5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(124,58,237,0.08) 0%, transparent 70%)" }} />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-violet-400">Everything You Need</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              Built for language learners
            </h2>
            <p className="text-white/40 mt-3 max-w-xl mx-auto text-sm">
              Everything you need to connect with native speakers and accelerate your journey.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <FeatureCard icon={MessageSquareIcon} title="Real-Time Chat"    desc="Instant messaging with emoji support, read receipts, and a beautiful interface that makes conversations flow naturally."  gradient="from-violet-500 to-indigo-500" />
            <FeatureCard icon={VideoIcon}         title="HD Video Calls"    desc="Crystal-clear video calling powered by Stream. Practice speaking with native speakers face to face from anywhere."       gradient="from-pink-500 to-rose-500"    />
            <FeatureCard icon={GlobeIcon}         title="50+ Languages"     desc="From Spanish to Japanese, Swahili to Mandarin — find a partner for any language you're learning or teaching."          gradient="from-cyan-500 to-blue-500"    />
            <FeatureCard icon={UsersIcon}         title="Smart Matching"    desc="Our algorithm connects you with the perfect exchange partner based on what you speak and what you want to learn."       gradient="from-emerald-500 to-teal-500" />
            <FeatureCard icon={ZapIcon}           title="Instant Connect"   desc="No waiting. Send a request, get accepted, start chatting in seconds. Your next conversation is one click away."         gradient="from-orange-500 to-amber-500" />
            <FeatureCard icon={ShieldCheckIcon}   title="Safe & Private"    desc="Your conversations stay private. Robust moderation and reporting tools keep the community friendly and safe."          gradient="from-fuchsia-500 to-purple-500"/>
          </div>
        </div>
      </section>

      {/* ── How It Works ── */}
      <section className="py-24 px-5 border-y border-white/[0.06]" style={{ background: "rgba(255,255,255,0.015)" }}>
        <div className="container mx-auto max-w-5xl">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-pink-400">Simple Process</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">Up and running in minutes</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { step: "01", title: "Create Your Profile",  desc: "Sign up and tell us your native language and what you're learning. Add a bio and a profile picture.",              gradient: "from-violet-500 to-indigo-500" },
              { step: "02", title: "Find Your Match",      desc: "Browse recommended partners. Smart matching shows people who speak what you're learning.",                        gradient: "from-pink-500 to-rose-500"    },
              { step: "03", title: "Start Learning",       desc: "Chat in real time or jump on an HD video call. Learn together and grow faster than you ever thought possible.",   gradient: "from-cyan-500 to-blue-500"    },
            ].map((s) => (
              <div key={s.step} className="flex flex-col items-center text-center gap-4">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${s.gradient} flex items-center justify-center text-white font-extrabold text-xl shadow-lg`} style={{ boxShadow: "0 0 24px rgba(124,58,237,0.35)" }}>
                  {s.step}
                </div>
                <h3 className="font-bold text-lg text-white">{s.title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="py-24 px-5 relative overflow-hidden">
        <div className="absolute bottom-0 right-0 w-[500px] h-[400px] pointer-events-none" style={{ background: "radial-gradient(ellipse, rgba(236,72,153,0.08) 0%, transparent 70%)" }} />
        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="text-center mb-14">
            <p className="text-xs font-semibold uppercase tracking-widest mb-3 text-cyan-400">Testimonials</p>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">What our learners say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: "Maria Gonzalez", role: "Learning Japanese 🇯🇵", text: "Streamify completely changed how I practice Japanese. My partner Aiko and I video call every day. My Japanese improved 10× faster than any app!", gradient: "from-pink-500 to-rose-500",     initial: "M" },
              { name: "Luca Bianchi",   role: "Learning English 🇬🇧",  text: "The video quality is amazing and chat feels so natural. Found three great English partners in my first week. Highly recommend to anyone serious!",   gradient: "from-cyan-500 to-blue-500",    initial: "L" },
              { name: "Yuna Kim",       role: "Learning Spanish 🇪🇸",  text: "I love how easy it is to find people who match what I'm learning. The interface is gorgeous and everything just works. 10/10 experience.",           gradient: "from-emerald-500 to-teal-500", initial: "Y" },
            ].map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-6 border border-white/10 hover:border-white/20 hover:-translate-y-1 transition-all duration-300"
                style={{ background: "rgba(255,255,255,0.04)", backdropFilter: "blur(12px)" }}
              >
                <div className="flex items-center gap-1 text-yellow-400 mb-4">
                  {[...Array(5)].map((_, i) => <StarIcon key={i} className="size-4 fill-current" />)}
                </div>
                <p className="text-white/55 text-sm leading-relaxed mb-6">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.gradient} flex items-center justify-center text-white font-bold`}>
                    {t.initial}
                  </div>
                  <div>
                    <p className="font-semibold text-sm text-white">{t.name}</p>
                    <p className="text-xs text-white/40">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 px-5">
        <div className="container mx-auto max-w-4xl">
          <div
            className="relative overflow-hidden rounded-3xl p-10 sm:p-16 text-center border border-white/10"
            style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.25) 0%, rgba(219,39,119,0.25) 50%, rgba(6,182,212,0.15) 100%)", backdropFilter: "blur(20px)", boxShadow: "0 0 80px rgba(124,58,237,0.2), inset 0 0 80px rgba(219,39,119,0.05)" }}
          >
            {/* Decoration blobs */}
            <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.3) 0%, transparent 70%)" }} />
            <div className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full pointer-events-none" style={{ background: "radial-gradient(circle, rgba(236,72,153,0.3) 0%, transparent 70%)" }} />

            <div className="relative z-10">
              <span
                className="inline-flex items-center gap-1.5 text-white/80 text-xs font-semibold px-3 py-1.5 rounded-full mb-5 border border-white/20"
                style={{ background: "rgba(255,255,255,0.1)" }}
              >
                <ZapIcon className="size-3" /> Free to get started
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
                Ready to start your language journey?
              </h2>
              <p className="text-white/50 mb-8 max-w-lg mx-auto text-sm">
                Join thousands of learners already connecting, chatting, and calling with native speakers every day.
              </p>
              <Link
                to="/signup"
                className="inline-flex items-center gap-2 text-white font-bold px-10 py-3.5 rounded-full text-sm transition-all hover:opacity-90 hover:scale-105"
                style={{ background: "linear-gradient(135deg,#7c3aed,#db2777)", boxShadow: "0 0 40px rgba(124,58,237,0.5)" }}
              >
                Create Free Account <ArrowRightIcon className="size-4" />
              </Link>
              <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 text-white/40 text-xs">
                {["No credit card required", "Free forever plan", "Cancel anytime"].map((t) => (
                  <span key={t} className="flex items-center gap-1.5 justify-center">
                    <CheckIcon className="size-3.5 text-white/60" /> {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="border-t border-white/[0.06] py-10 px-5">
        <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-4 text-white/30 text-sm">
          <div className="flex items-center gap-2">
            <ShipWheelIcon className="size-5 text-violet-400" />
            <span className="font-semibold text-white/50">Streamify</span>
          </div>
          <p>© {new Date().getFullYear()} Streamify. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy","Terms","Contact"].map((l) => (
              <span key={l} className="hover:text-white/70 cursor-pointer transition-colors">{l}</span>
            ))}
          </div>
        </div>
      </footer>
      </div>{/* end content wrapper */}
    </div>
  );
};

export default LandingPage;
