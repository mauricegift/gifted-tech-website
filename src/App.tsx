import { useEffect, useState } from "react";
import {
  BrowserRouter, Routes, Route, NavLink, Link, Navigate, useLocation,
} from "react-router-dom";
import {
  Menu, X, ArrowRight, ArrowUpRight, CreditCard, Download, Smartphone,
  Code2, Gift, Database, Coins, Mail, Phone, MapPin, Github, Instagram,
  Twitter, MessageCircle, Server, Globe, Bot, Wrench, CheckCircle2,
} from "lucide-react";

const EMAIL = "maurice@gifted.co.ke";
const PHONE_DISPLAY = "+254 715 206 562";
const PHONE_TEL = "+254715206562";
const WHATSAPP_CHANNEL = "https://whatsapp.com/channel/0029Vb3hlgX5kg7G0nFggl0Y";

type Product = {
  name: string; tag: string; desc: string; url: string; cta: string;
  icon: React.ReactNode; meta: string;
};

const products: Product[] = [
  {
    name: "Gifted Pay", tag: "Payments",
    desc: "M-Pesa payment infrastructure for Kenyan businesses: payment links, apps and transaction tracking from one dashboard.",
    url: "https://pay.gifted.co.ke", cta: "Open Gifted Pay",
    icon: <CreditCard size={22} />, meta: "Live product",
  },
  {
    name: "yt-dl", tag: "Open source API",
    desc: "Cookie-free YouTube downloader API and web tool. Video with sound plus separate audio, quality options, streaming and download links, per-IP rate limiting.",
    url: "https://yt.gifted.co.ke", cta: "Try the downloader",
    icon: <Download size={22} />, meta: "v1.8.0 · MIT licensed",
  },
  {
    name: "MediaPulse", tag: "Android app",
    desc: "Stream, download and play media offline on Android. YouTube and TikTok support, quality selection, library and background playback.",
    url: "https://github.com/mauricegift/media-pulse/releases/latest/download/app-release.apk",
    cta: "Download the APK", icon: <Smartphone size={22} />, meta: "Android · free",
  },
  {
    name: "mcow API", tag: "Developer API",
    desc: "A Cloudflare Worker API powering search and audio features in MediaPulse, built for speed at the edge.",
    url: "https://mcow.gifted.eu.cc", cta: "View the API",
    icon: <Code2 size={22} />, meta: "Cloudflare Workers",
  },
  {
    name: "Free Proxies", tag: "Open data",
    desc: "A continuously validated list of free HTTP and SOCKS proxies from around the world, updated automatically and published on GitHub.",
    url: "https://github.com/mauricegift/free-proxies", cta: "Get the list",
    icon: <Database size={22} />, meta: "Updated automatically",
  },
  {
    name: "Free Spotify Token", tag: "Open data",
    desc: "A fresh anonymous Spotify web-player token, refreshed automatically and published for developers who need one quickly.",
    url: "https://github.com/mauricegift/free-spotify-token", cta: "Get the token",
    icon: <Coins size={22} />, meta: "Updated automatically",
  },
  {
    name: "Christmas Greetings", tag: "Seasonal",
    desc: "A shareable Christmas greeting page with music, a countdown and your name in lights. Send one to family and friends.",
    url: "https://xmas.solnets.tech", cta: "Open a greeting",
    icon: <Gift size={22} />, meta: "Shareable link",
  },
];

const services = [
  {
    icon: <Globe size={22} />, name: "Websites and web apps",
    desc: "Fast, responsive sites and dashboards that work well on the phones your customers actually use.",
    points: ["Business and product websites", "Dashboards and admin panels", "APIs and integrations"],
  },
  {
    icon: <CreditCard size={22} />, name: "M-Pesa and payments",
    desc: "Payment links, checkout flows and transaction tracking, informed by running Gifted Pay in production.",
    points: ["M-Pesa Daraja integration", "Payment links and invoices", "Reconciliation and reporting"],
  },
  {
    icon: <Smartphone size={22} />, name: "Android apps",
    desc: "Native Kotlin Android apps, from media tools to business utilities, shipped as signed releases.",
    points: ["Kotlin development", "Offline-first design", "Release and update plumbing"],
  },
  {
    icon: <Bot size={22} />, name: "Bots and automation",
    desc: "WhatsApp and Telegram bots, scrapers and background updaters that keep data fresh without manual work.",
    points: ["Chat bots", "Scheduled data pipelines", "Alerts and notifications"],
  },
  {
    icon: <Server size={22} />, name: "Hosting and DevOps",
    desc: "Servers, domains, DNS and deployments set up properly, with monitoring so you hear about problems first.",
    points: ["VPS and cloud setup", "Domains and DNS", "CI, backups and monitoring"],
  },
  {
    icon: <Wrench size={22} />, name: "Fixes and revamps",
    desc: "An old site or a broken feature? We audit what you have, fix what matters and modernise the rest.",
    points: ["Site audits and speed fixes", "Content and design refresh", "Migration off dead hosting"],
  },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

const nav = [
  { to: "/", label: "Home" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
];

function Logo() {
  return (
    <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Gifted Tech home">
      <span className="grid place-items-center w-9 h-9 rounded-lg bg-teal-700 text-white font-bold text-lg">G</span>
      <span className="leading-tight">
        <span className="block font-bold text-slate-900">Gifted Tech</span>
        <span className="block text-xs text-slate-500">gifted.co.ke</span>
      </span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => { document.body.style.overflow = ""; window.removeEventListener("keydown", onKey); };
  }, [open]);
  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-md text-sm font-medium ${isActive ? "text-teal-800 bg-teal-50" : "text-slate-700 hover:text-slate-950 hover:bg-slate-100"}`;
  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        <Logo />
        <nav className="hidden md:flex items-center gap-1" aria-label="Main">
          {nav.map((n) => <NavLink key={n.to} to={n.to} end={n.to === "/"} className={linkCls}>{n.label}</NavLink>)}
          <a href="https://pay.gifted.co.ke" className="ml-2 px-4 py-2 rounded-md bg-slate-900 text-white text-sm font-medium hover:bg-slate-700">
            Gifted Pay
          </a>
        </nav>
        <button
          className="md:hidden p-2 -mr-2 text-slate-800" aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open} onClick={() => setOpen(!open)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {open && (
        <div className="md:hidden fixed inset-0 top-16 z-40">
          <div className="absolute inset-0 bg-slate-950/40" onClick={() => setOpen(false)} />
          <nav className="absolute right-0 top-0 h-full w-72 max-w-[85vw] bg-white shadow-xl p-4 flex flex-col gap-1" aria-label="Mobile">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} end={n.to === "/"}
                className={({ isActive }) => `px-3 py-3 rounded-md font-medium ${isActive ? "text-teal-800 bg-teal-50" : "text-slate-800 hover:bg-slate-100"}`}>
                {n.label}
              </NavLink>
            ))}
            <a href="https://pay.gifted.co.ke" className="mt-3 px-3 py-3 rounded-md bg-slate-900 text-white font-medium text-center">
              Open Gifted Pay
            </a>
            <p className="mt-auto px-3 text-sm text-slate-500">
              <a className="underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
          </nav>
        </div>
      )}
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="text-white font-bold text-lg">Gifted Tech</p>
          <p className="mt-3 text-sm leading-relaxed">
            Software products and services from Kenya: payments, media tools,
            APIs and open-source utilities that people actually use.
          </p>
          <div className="mt-4 flex gap-3">
            <a aria-label="GitHub" className="hover:text-white" href="https://github.com/mauricegift"><Github size={20} /></a>
            <a aria-label="Instagram" className="hover:text-white" href="https://instagram.com/gifted_.space"><Instagram size={20} /></a>
            <a aria-label="Twitter / X" className="hover:text-white" href="https://x.com/GiftedMauriceKe"><Twitter size={20} /></a>
            <a aria-label="WhatsApp channel" className="hover:text-white" href={WHATSAPP_CHANNEL}><MessageCircle size={20} /></a>
          </div>
        </div>
        <div>
          <p className="text-white font-semibold">Products</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-white" href="https://pay.gifted.co.ke">Gifted Pay</a></li>
            <li><a className="hover:text-white" href="https://yt.gifted.co.ke">yt-dl downloader</a></li>
            <li><a className="hover:text-white" href="https://github.com/mauricegift/media-pulse">MediaPulse</a></li>
            <li><a className="hover:text-white" href="https://mcow.gifted.eu.cc">mcow API</a></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold">Company</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><Link className="hover:text-white" to="/services">Services</Link></li>
            <li><Link className="hover:text-white" to="/about">About</Link></li>
            <li><Link className="hover:text-white" to="/contact">Contact</Link></li>
            <li><Link className="hover:text-white" to="/privacy-policy">Privacy policy</Link></li>
            <li><Link className="hover:text-white" to="/terms-of-service">Terms of service</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-white font-semibold">Contact</p>
          <ul className="mt-3 space-y-2.5 text-sm">
            <li className="flex gap-2"><MapPin size={16} className="mt-0.5 shrink-0" /> Moi University, Annex Campus, Eldoret, Kenya</li>
            <li className="flex gap-2"><Mail size={16} className="mt-0.5 shrink-0" /> <a className="hover:text-white break-all" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            <li className="flex gap-2"><Phone size={16} className="mt-0.5 shrink-0" /> <a className="hover:text-white" href={`tel:${PHONE_TEL}`}>{PHONE_DISPLAY}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 text-sm text-slate-400 flex flex-wrap gap-2 justify-between">
          <span>© {new Date().getFullYear()} Gifted Tech. All rights reserved.</span>
          <span>Built in Kenya.</span>
        </div>
      </div>
    </footer>
  );
}

function ProductCard({ p }: { p: Product }) {
  return (
    <article className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col hover:border-teal-600 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <span className="grid place-items-center w-11 h-11 rounded-lg bg-teal-50 text-teal-800">{p.icon}</span>
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">{p.tag}</span>
      </div>
      <h3 className="mt-4 text-lg font-bold text-slate-900">{p.name}</h3>
      <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{p.desc}</p>
      <p className="mt-3 text-xs text-slate-500">{p.meta}</p>
      <a href={p.url} className="mt-4 inline-flex items-center gap-1.5 font-medium text-teal-800 hover:text-teal-600">
        {p.cta} <ArrowUpRight size={16} />
      </a>
    </article>
  );
}

function SectionHead({ kicker, title, sub }: { kicker: string; title: string; sub?: string }) {
  return (
    <div className="max-w-2xl">
      <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{kicker}</p>
      <h2 className="mt-2 text-3xl font-bold text-slate-900">{title}</h2>
      {sub && <p className="mt-3 text-slate-600 leading-relaxed">{sub}</p>}
    </div>
  );
}

function Home() {
  return (
    <>
      <section className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="min-w-0">
            <p className="text-teal-300 font-semibold text-sm uppercase tracking-wide">Gifted Tech · Eldoret, Kenya</p>
            <h1 className="mt-4 text-4xl sm:text-5xl font-bold leading-tight">
              Payments, media tools and APIs, built and run in Kenya.
            </h1>
            <p className="mt-5 text-slate-300 text-lg leading-relaxed">
              We ship products people use every day — from Gifted Pay for M-Pesa
              payments to open-source downloaders and Android apps — and we build
              the same quality of software for clients.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="inline-flex items-center gap-2 px-5 py-3 rounded-md bg-teal-600 font-medium hover:bg-teal-500">
                See our products <ArrowRight size={18} />
              </Link>
              <Link to="/contact" className="inline-flex items-center gap-2 px-5 py-3 rounded-md border border-slate-600 font-medium hover:bg-slate-800">
                Start a project
              </Link>
            </div>
          </div>
          <div className="grid gap-3 min-w-0">
            {products.slice(0, 4).map((p) => (
              <a key={p.name} href={p.url} className="flex items-center gap-4 min-w-0 overflow-hidden bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-teal-500 transition-colors">
                <span className="grid place-items-center w-11 h-11 rounded-lg bg-slate-800 text-teal-300 shrink-0">{p.icon}</span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{p.name}</span>
                  <span className="block text-sm text-slate-400 truncate">{p.meta} · {p.tag}</span>
                </span>
                <ArrowUpRight size={18} className="ml-auto shrink-0 text-slate-400" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <SectionHead kicker="Products" title="Live and in use"
          sub="Every product below is running in production right now. Click through and try them." />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.slice(0, 6).map((p) => <ProductCard key={p.name} p={p} />)}
        </div>
        <Link to="/products" className="mt-8 inline-flex items-center gap-2 font-medium text-teal-800 hover:text-teal-600">
          All products <ArrowRight size={18} />
        </Link>
      </section>

      <section className="bg-white border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
          <SectionHead kicker="Services" title="We build for clients too"
            sub="The same team behind our products takes on client work: websites, payments, Android apps, bots and hosting." />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <article key={s.name} className="border border-slate-200 rounded-xl p-6">
                <span className="grid place-items-center w-11 h-11 rounded-lg bg-teal-50 text-teal-800">{s.icon}</span>
                <h3 className="mt-4 font-bold text-slate-900">{s.name}</h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-slate-900 rounded-2xl px-6 py-10 sm:p-12 text-white grid lg:grid-cols-[1fr_auto] gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold">Have a project in mind?</h2>
            <p className="mt-3 text-slate-300 leading-relaxed max-w-xl">
              Tell us what you are building. We reply with honest advice, a clear
              scope and a price — no template sales talk.
            </p>
          </div>
          <Link to="/contact" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-md bg-teal-600 font-medium hover:bg-teal-500 justify-center">
            Talk to us <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </>
  );
}

function Products() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <SectionHead kicker="Products" title="What we run"
        sub="Live products, open-source tools and data feeds maintained by Gifted Tech. All links below were verified working." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.name} p={p} />)}
      </div>
      <div className="mt-12 bg-white border border-slate-200 rounded-xl p-6 sm:p-8">
        <h3 className="text-xl font-bold text-slate-900">Open source</h3>
        <p className="mt-2 text-slate-600 leading-relaxed max-w-2xl">
          Much of our work is public on GitHub, including the yt-dl downloader,
          MediaPulse and the data updaters behind Free Proxies and Free Spotify
          Token. Issues and pull requests are welcome.
        </p>
        <a href="https://github.com/mauricegift" className="mt-4 inline-flex items-center gap-2 font-medium text-teal-800 hover:text-teal-600">
          <Github size={18} /> github.com/mauricegift
        </a>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <SectionHead kicker="Services" title="What we can build for you"
        sub="Practical software services, priced and scoped clearly before we start. If we are not the right fit, we will say so." />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <article key={s.name} className="bg-white border border-slate-200 rounded-xl p-6">
            <span className="grid place-items-center w-11 h-11 rounded-lg bg-teal-50 text-teal-800">{s.icon}</span>
            <h3 className="mt-4 text-lg font-bold text-slate-900">{s.name}</h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">{s.desc}</p>
            <ul className="mt-4 space-y-2">
              {s.points.map((pt) => (
                <li key={pt} className="flex gap-2 text-sm text-slate-700">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-teal-700" /> {pt}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {[
          ["1. Tell us the goal", "A short message is enough: what you need, who it is for, and any deadline."],
          ["2. Get a clear scope", "We reply with what we will build, what it costs and how long it takes."],
          ["3. Ship and support", "We launch it, hand over the keys, and stay available for fixes and improvements."],
        ].map(([t, d]) => (
          <div key={t} className="bg-slate-900 text-white rounded-xl p-6">
            <h3 className="font-bold">{t}</h3>
            <p className="mt-2 text-sm text-slate-300 leading-relaxed">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <SectionHead kicker="About" title="A small Kenyan team that ships" />
      <div className="mt-8 grid lg:grid-cols-2 gap-10">
        <div className="space-y-5 text-slate-700 leading-relaxed">
          <p>
            Gifted Tech is a software studio based in Eldoret, Kenya, led by
            Maurice. We build and operate our own products — Gifted Pay for
            M-Pesa payments, the yt-dl downloader API, the MediaPulse Android
            app and a set of open-source tools — and we take on client projects
            in the same areas.
          </p>
          <p>
            Running our own products keeps us honest: we deal with real users,
            real payments and real uptime every day, so client work gets the
            same care. We prefer simple, fast software that works on modest
            phones and connections, clear pricing, and code you own at the end.
          </p>
          <p>
            A lot of our work is open source. You can see what we build, and how
            we build it, on GitHub.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <a href="https://github.com/mauricegift" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md bg-slate-900 text-white font-medium hover:bg-slate-700">
              <Github size={18} /> GitHub
            </a>
            <Link to="/contact" className="inline-flex items-center gap-2 px-4 py-2.5 rounded-md border border-slate-300 font-medium hover:bg-white">
              Contact us
            </Link>
          </div>
        </div>
        <div className="grid gap-4 content-start">
          {[
            ["Based in", "Eldoret, Kenya — working with clients anywhere."],
            ["Focus", "Payments, media tools, APIs, Android and automation."],
            ["Approach", "Ship small, measure with real users, improve in the open."],
            ["Products live", "Gifted Pay, yt-dl, MediaPulse, mcow and more."],
          ].map(([k, v]) => (
            <div key={k} className="bg-white border border-slate-200 rounded-xl p-5">
              <p className="text-sm font-semibold uppercase tracking-wide text-teal-700">{k}</p>
              <p className="mt-1.5 text-slate-700">{v}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const mailto = `mailto:${EMAIL}?subject=${encodeURIComponent(subject || "Project enquiry")}&body=${encodeURIComponent(`Hi Gifted Tech,\n\n${message}\n\n— ${name}`)}`;
  const inputCls = "w-full rounded-md border border-slate-300 bg-white px-3.5 py-3 text-base sm:text-sm focus:outline-none focus:ring-2 focus:ring-teal-600 focus:border-teal-600";
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
      <SectionHead kicker="Contact" title="Talk to us"
        sub="Email is best for project enquiries. For quick questions, call or use our WhatsApp channel." />
      <div className="mt-10 grid lg:grid-cols-2 gap-10">
        <div className="space-y-4">
          {[
            { icon: <Mail size={20} />, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
            { icon: <Phone size={20} />, label: "Phone", value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}` },
            { icon: <MessageCircle size={20} />, label: "WhatsApp channel", value: "Follow Gifted Tech updates", href: WHATSAPP_CHANNEL },
            { icon: <MapPin size={20} />, label: "Location", value: "Moi University, Annex Campus, Eldoret, Kenya" },
          ].map((c) => (
            <div key={c.label} className="bg-white border border-slate-200 rounded-xl p-5 flex gap-4">
              <span className="grid place-items-center w-11 h-11 rounded-lg bg-teal-50 text-teal-800 shrink-0">{c.icon}</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold uppercase tracking-wide text-slate-500">{c.label}</p>
                {c.href
                  ? <a href={c.href} className="font-medium text-slate-900 hover:text-teal-700 break-all">{c.value}</a>
                  : <p className="font-medium text-slate-900">{c.value}</p>}
              </div>
            </div>
          ))}
          <div className="flex gap-3 px-1 pt-1">
            <a aria-label="GitHub" className="text-slate-600 hover:text-slate-950" href="https://github.com/mauricegift"><Github size={22} /></a>
            <a aria-label="Instagram" className="text-slate-600 hover:text-slate-950" href="https://instagram.com/gifted_.space"><Instagram size={22} /></a>
            <a aria-label="Twitter / X" className="text-slate-600 hover:text-slate-950" href="https://x.com/GiftedMauriceKe"><Twitter size={22} /></a>
          </div>
        </div>
        <form className="bg-white border border-slate-200 rounded-xl p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = mailto; }}>
          <h3 className="text-lg font-bold text-slate-900">Send an enquiry</h3>
          <p className="text-sm text-slate-500">This opens your email app with the message ready to send. Nothing is stored on this site.</p>
          <div>
            <label htmlFor="c-name" className="block text-sm font-medium text-slate-700 mb-1.5">Your name</label>
            <input id="c-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
          </div>
          <div>
            <label htmlFor="c-subject" className="block text-sm font-medium text-slate-700 mb-1.5">Subject</label>
            <input id="c-subject" className={inputCls} value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="e.g. Website for my business" />
          </div>
          <div>
            <label htmlFor="c-message" className="block text-sm font-medium text-slate-700 mb-1.5">Message</label>
            <textarea id="c-message" className={inputCls} rows={6} value={message} onChange={(e) => setMessage(e.target.value)}
              placeholder="What are you building, and what do you need from us?" required />
          </div>
          <button type="submit" className="w-full sm:w-auto inline-flex justify-center items-center gap-2 px-6 py-3 rounded-md bg-teal-700 text-white font-medium hover:bg-teal-600">
            <Mail size={18} /> Send via email
          </button>
        </form>
      </div>
    </section>
  );
}

function Legal({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
      <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
      <p className="mt-2 text-sm text-slate-500">Last updated: 20 December 2026</p>
      <div className="mt-8 space-y-6 text-slate-700 leading-relaxed [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:mb-2">
        {children}
      </div>
    </section>
  );
}

function Privacy() {
  return (
    <Legal title="Privacy policy">
      <div>
        <h2>This website</h2>
        <p>gifted.co.ke is a static information site. It does not require an account, does not set advertising cookies, and does not collect personal data through forms — the contact form simply opens your own email app.</p>
      </div>
      <div>
        <h2>When you contact us</h2>
        <p>If you email or call us, we use the details you share only to reply and, if we work together, to deliver the project. We do not sell personal data.</p>
      </div>
      <div>
        <h2>Our products</h2>
        <p>Products linked from this site (such as Gifted Pay, yt-dl and MediaPulse) have their own terms and privacy practices, described on their own pages. Payment data in Gifted Pay is processed to provide the payment service.</p>
      </div>
      <div>
        <h2>Hosting logs</h2>
        <p>Our hosting providers may keep standard server logs (IP address, browser type, pages requested) for security and reliability, retained for a limited period.</p>
      </div>
      <div>
        <h2>Questions</h2>
        <p>Email <a className="text-teal-800 underline" href={`mailto:${EMAIL}`}>{EMAIL}</a> and we will help.</p>
      </div>
    </Legal>
  );
}

function Terms() {
  return (
    <Legal title="Terms of service">
      <div>
        <h2>Using this site</h2>
        <p>This site describes Gifted Tech products and services. Content is provided for information and may change without notice. Product-specific terms apply when you use a product such as Gifted Pay.</p>
      </div>
      <div>
        <h2>Client work</h2>
        <p>Project scope, price, timeline and ownership are agreed in writing before work starts. Unless agreed otherwise, you own the deliverables you paid for once payment is complete.</p>
      </div>
      <div>
        <h2>Open source</h2>
        <p>Open-source projects linked here are provided under their stated licences (for example, yt-dl is MIT licensed) and without warranty.</p>
      </div>
      <div>
        <h2>Liability</h2>
        <p>We work hard to keep our products available and accurate, but we cannot guarantee uninterrupted service. To the extent permitted by law, Gifted Tech is not liable for indirect losses arising from use of this site.</p>
      </div>
      <div>
        <h2>Contact</h2>
        <p>Questions about these terms: <a className="text-teal-800 underline" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>
      </div>
    </Legal>
  );
}

function NotFound() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-24 text-center">
      <p className="text-6xl font-bold text-slate-300">404</p>
      <h1 className="mt-4 text-2xl font-bold text-slate-900">Page not found</h1>
      <p className="mt-3 text-slate-600">The page you are looking for has moved or no longer exists.</p>
      <Link to="/" className="mt-8 inline-flex items-center gap-2 px-5 py-3 rounded-md bg-teal-700 text-white font-medium hover:bg-teal-600">
        Back to home <ArrowRight size={18} />
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-slate-50 font-sans">
        <Header />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/projects" element={<Navigate to="/products" replace />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/privacy-policy" element={<Privacy />} />
            <Route path="/terms-of-service" element={<Terms />} />
            <Route path="/blogs" element={<Navigate to="/products" replace />} />
            <Route path="/blogs/:id" element={<Navigate to="/products" replace />} />
            <Route path="/pricing" element={<Navigate to="/services" replace />} />
            <Route path="/login" element={<Navigate to="/" replace />} />
            <Route path="/register" element={<Navigate to="/" replace />} />
            <Route path="/dashboard" element={<Navigate to="/" replace />} />
            <Route path="/profile" element={<Navigate to="/" replace />} />
            <Route path="/forgot-password" element={<Navigate to="/" replace />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
