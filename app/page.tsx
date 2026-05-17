"use client";
import { useEffect, useRef, useState } from "react";

export default function Home() {
  const [scrolled, setScrolled] = useState(false);
  const [showContact, setShowContact] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setShowContact(false);
      setFormData({ name: "", email: "", phone: "", message: "" });
    }, 2500);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Intersection observer for scroll-in animations
  const observerRef = useRef<IntersectionObserver | null>(null);
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            (e.target as HTMLElement).style.opacity = "1";
            (e.target as HTMLElement).style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );
    document.querySelectorAll(".animate-up").forEach((el, i) => {
      const el_ = el as HTMLElement;
      el_.style.opacity = "0";
      el_.style.transform = "translateY(24px)";
      el_.style.transition = `opacity 0.5s ${i * 0.07}s, transform 0.5s ${i * 0.07}s`;
      observerRef.current?.observe(el_);
    });
    return () => observerRef.current?.disconnect();
  }, []);

  const programs = [
    { icon: "💻", duration: "12 Weeks", title: "Web Development", desc: "Master React, Node.js, databases, and deployment. Build three real portfolio projects by graduation." },
    { icon: "📊", duration: "16 Weeks", title: "Data Science & AI", desc: "From statistics to ML models. Learn Python, TensorFlow, and data storytelling with hands-on datasets." },
    { icon: "🎨", duration: "10 Weeks", title: "UI/UX Design", desc: "Design systems, Figma prototyping, user research, and accessibility. Build a portfolio that gets you hired." },
    { icon: "☁️", duration: "14 Weeks", title: "Cloud & DevOps", desc: "AWS, Docker, CI/CD pipelines, and infrastructure as code. Prepare for top cloud certifications." },
    { icon: "📱", duration: "12 Weeks", title: "Mobile Development", desc: "React Native and Flutter for cross-platform apps. Ship your own app to the store before you finish." },
    { icon: "🔐", duration: "16 Weeks", title: "Cybersecurity", desc: "Ethical hacking, network defense, and compliance frameworks. Earn globally recognized certifications." },
  ];

  const testimonials = [
    { initials: "RS", name: "Rahul Sharma", role: "Frontend Engineer at Zomato", text: "The Web Dev program changed my career completely. Within 6 weeks of graduating I had three job offers. The mentors genuinely care about your growth." },
    { initials: "PP", name: "Priya Patel", role: "ML Engineer at Razorpay", text: "The Data Science curriculum is incredibly practical. I'm now working on ML models in production at a top fintech startup. Couldn't have done it without JGU." },
    { initials: "AK", name: "Amit Kumar", role: "Senior UX Designer at CRED", text: "The UI/UX Design track gave me a portfolio that speaks for itself. I landed a senior designer role at a product company and my salary doubled." },
  ];

  const marqueeItems = ["Web Development", "Data Science", "UI/UX Design", "Machine Learning", "Cloud Computing", "Cybersecurity", "Digital Marketing", "Mobile Development"];

  return (
    <main className="bg-[#F8F6F0] text-[#0B1437] overflow-x-hidden font-sans">

      {/* ── GOOGLE FONTS ── */}
      {/* Add to your globals.css or layout.tsx:
          @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
      */}

      {/* ── NAVBAR ── */}
      <nav className={`fixed top-0 w-full z-50 px-[5vw] py-5 flex justify-between items-center transition-all duration-300 ${scrolled ? "bg-[#0B1437]/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
        <a href="#" className="flex items-center gap-3 no-underline">
          <div className="w-10 h-10 bg-[#E8B84B] rounded-lg flex items-center justify-center font-bold text-[#0B1437] text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
            JG
          </div>
          <span className="text-white font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>JG University</span>
        </a>
        <ul className="hidden md:flex gap-10 list-none">
          {["About", "Programs", "Testimonials", "Contact"].map((item) => (
            <li key={item}>
              <a href={`#${item.toLowerCase()}`} className="text-white/80 no-underline text-sm font-medium tracking-wide hover:text-[#E8B84B] transition-colors duration-200 relative group">
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#E8B84B] transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        <button onClick={() => setShowContact(true)} className="bg-[#E8B84B] text-[#0B1437] px-5 py-2.5 rounded-full font-semibold text-sm hover:bg-[#f5d07a] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E8B84B]/40 transition-all duration-200 cursor-pointer border-0">
          Apply Now →
        </button>
      </nav>

      {/* ── HERO ── */}
      <section id="hero" className="min-h-screen bg-[#0B1437] flex items-center relative overflow-hidden px-[5vw] pt-32 pb-24">
        {/* Background circles */}
        <div className="absolute w-[600px] h-[600px] rounded-full bg-[#E8B84B] opacity-[0.07] -top-48 -right-36 pointer-events-none" />
        <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-500 opacity-[0.07] -bottom-24 -left-24 pointer-events-none" />
        <div className="absolute w-48 h-48 rounded-full bg-[#E8B84B] opacity-[0.07] bottom-1/4 right-1/4 animate-bounce pointer-events-none" style={{ animationDuration: "6s" }} />

        <div className="max-w-6xl mx-auto w-full flex justify-between items-center gap-16 flex-col md:flex-row">
          {/* Left content */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#E8B84B]/15 border border-[#E8B84B]/35 text-[#E8B84B] px-4 py-1.5 rounded-full text-xs font-semibold tracking-[0.06em] uppercase mb-6 animate-[fadeUp_0.8s_0.1s_both]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8B84B] inline-block" />
              Admissions Open 2026
            </div>
            <h1 className="text-[clamp(2.8rem,6vw,5rem)] font-black leading-[1.1] text-white mb-6" style={{ fontFamily: "'Playfair Display', serif" }}>
              Shape Your Future<br />
              With <em className="text-[#E8B84B] not-italic">Modern</em><br />
              Education
            </h1>
            <p className="text-lg text-white/60 max-w-lg leading-relaxed mb-10 font-light">
              Learn industry-ready skills through expert mentors, practical projects, and a curriculum designed for tomorrow&apos;s careers.
            </p>
            <div className="flex gap-4 flex-wrap">
              <a href="#programs" className="bg-[#E8B84B] text-[#0B1437] px-8 py-3.5 rounded-full font-semibold text-base hover:bg-[#f5d07a] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#E8B84B]/40 transition-all duration-200 inline-flex items-center gap-2">
                Explore Programs →
              </a>
              <a href="#about" className="text-white px-8 py-3.5 rounded-full font-medium text-base border border-white/30 hover:border-white hover:bg-white/10 transition-all duration-200">
                Our Story
              </a>
            </div>
            <div className="flex gap-12 mt-16 pt-10 border-t border-white/10 flex-wrap">
              {[["12K+", "Alumni Worldwide"], ["94%", "Placement Rate"], ["50+", "Industry Partners"]].map(([num, label]) => (
                <div key={label}>
                  <div className="text-[2.2rem] font-black text-[#E8B84B]" style={{ fontFamily: "'Playfair Display', serif" }}>{num}</div>
                  <div className="text-xs text-white/50 uppercase tracking-widest mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right cards */}
          <div className="flex flex-col gap-4 max-w-sm w-full shrink-0">
            {[
              { icon: "💻", title: "Web Development", sub: "12-week intensive", fill: 82, color: "rgba(232,184,75,0.15)" },
              { icon: "📊", title: "Data Science", sub: "16-week program", fill: 70, color: "rgba(59,130,246,0.15)" },
            ].map((card) => (
              <div key={card.title} className="bg-white/[0.07] backdrop-blur-md border border-white/[0.12] rounded-2xl p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xl shrink-0" style={{ background: card.color }}>
                    {card.icon}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{card.title}</div>
                    <div className="text-xs text-white/50">{card.sub}</div>
                  </div>
                </div>
                <div className="h-1 rounded-full bg-white/10 overflow-hidden">
                  <div className="h-full rounded-full bg-[#E8B84B] transition-all duration-1000" style={{ width: `${card.fill}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MARQUEE ── */}
      <div className="bg-[#E8B84B] py-3.5 overflow-hidden">
        <div className="flex gap-12 whitespace-nowrap animate-[marquee_20s_linear_infinite]" style={{ animation: "marquee 20s linear infinite" }}>
          {[...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className="font-semibold text-sm text-[#0B1437] tracking-wide flex items-center gap-3 after:content-['✦'] after:text-[0.6rem]">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 px-[5vw] bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
          {/* Image column */}
          <div className="relative hidden md:block">
            <div className="w-full rounded-2xl aspect-[4/5] bg-gradient-to-br from-[#0B1437] to-[#112060] flex items-center justify-center overflow-hidden relative">
              <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.5'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/svg%3E\")" }} />
              <span className="text-[6rem] opacity-20 select-none">🎓</span>
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#E8B84B] rounded-2xl px-6 py-4 text-center shadow-xl shadow-[#E8B84B]/35">
              <div className="text-3xl font-black text-[#0B1437]" style={{ fontFamily: "'Playfair Display', serif" }}>15+</div>
              <div className="text-[0.7rem] font-semibold text-[#0B1437]/70 uppercase tracking-wide">Years of Excellence</div>
            </div>
          </div>

          {/* Text column */}
          <div>
            <div className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[#E8B84B] mb-3">Who We Are</div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-[1.2] text-[#0B1437] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
              Empowering minds,<br />building careers.
            </h2>
            <p className="text-base text-slate-500 max-w-xl leading-relaxed font-light mb-8">
              JG University bridges the gap between education and industry. We focus on practical, project-based learning guided by professionals who have built real products.
            </p>
            <div className="flex flex-col gap-5">
              {[
                ["Industry-first curriculum", "Co-designed with 50+ partner companies to match real hiring needs."],
                ["Expert mentors", "Every program is taught by practitioners, not just academics."],
                ["Career support", "From resume reviews to mock interviews and placement assistance."],
                ["Flexible learning", "Online, hybrid, and on-campus options tailored to your schedule."],
              ].map(([title, desc]) => (
                <div key={title} className="animate-up flex gap-4 items-start">
                  <div className="w-2 h-2 rounded-full bg-[#E8B84B] shrink-0 mt-1.5" />
                  <div className="text-sm text-slate-500 leading-relaxed">
                    <strong className="text-[#0B1437] font-semibold">{title}</strong> — {desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ── */}
      <section id="programs" className="py-24 px-[5vw] bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-14 gap-8 flex-wrap">
            <div>
              <div className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[#E8B84B] mb-3">What We Offer</div>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-[1.2] text-[#0B1437]" style={{ fontFamily: "'Playfair Display', serif" }}>
                Programs built<br />for the real world.
              </h2>
            </div>
            <p className="text-base text-slate-500 max-w-xs leading-relaxed font-light">
              Each program is structured around outcomes — skills you can use from day one.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {programs.map((prog) => (
              <div key={prog.title} className="animate-up group bg-white rounded-2xl p-8 border border-slate-200 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-[#0B1437]/15 hover:border-transparent hover:bg-[#0B1437] transition-all duration-300 cursor-pointer relative overflow-hidden">
                <div className="w-13 h-13 rounded-xl flex items-center justify-center text-2xl mb-6 bg-[#F8F6F0] group-hover:bg-[#F8F6F0]/10 transition-colors">
                  {prog.icon}
                </div>
                <div className="text-xs tracking-widest uppercase font-semibold text-slate-400 group-hover:text-white/50 mb-2 transition-colors">{prog.duration}</div>
                <h3 className="text-xl font-bold text-[#0B1437] group-hover:text-white mb-3 transition-colors" style={{ fontFamily: "'Playfair Display', serif" }}>
                  {prog.title}
                </h3>
                <p className="text-sm text-slate-500 group-hover:text-white/70 leading-relaxed transition-colors">{prog.desc}</p>
                <div className="w-9 h-9 rounded-full bg-[#F8F6F0] group-hover:bg-[#E8B84B] flex items-center justify-center text-base mt-6 transition-all duration-300">
                  →
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" className="py-24 px-[5vw] bg-[#0B1437]">
        <div className="max-w-6xl mx-auto">
          <div className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[#E8B84B] mb-3">Success Stories</div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-black leading-[1.2] text-white mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
            What our graduates say.
          </h2>
          <p className="text-base text-white/50 font-light mb-14">Real outcomes from real students who took the leap.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="animate-up bg-white/[0.06] border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:-translate-y-1 transition-all duration-300">
                <div className="flex gap-1 mb-5">
                  {Array(5).fill(0).map((_, i) => <span key={i} className="text-[#E8B84B] text-base">★</span>)}
                </div>
                <p className="text-white/80 text-sm leading-[1.75] italic mb-6">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#E8B84B] flex items-center justify-center font-bold text-sm text-[#0B1437] shrink-0">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold text-white text-sm">{t.name}</div>
                    <div className="text-xs text-white/40">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section id="contact" className="py-24 px-[5vw] bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto">
          <div className="bg-[#0B1437] rounded-[28px] p-[clamp(3rem,6vw,5rem)] text-center relative overflow-hidden max-w-4xl mx-auto">
            <div className="absolute w-[500px] h-[500px] rounded-full bg-[#E8B84B] opacity-[0.07] -top-48 -right-36 pointer-events-none" />
            <div className="absolute w-[300px] h-[300px] rounded-full bg-blue-500 opacity-[0.07] -bottom-24 -left-20 pointer-events-none" />
            <div className="relative z-10">
              <div className="text-[0.75rem] font-semibold tracking-[0.12em] uppercase text-[#E8B84B] mb-4">Ready?</div>
              <h2 className="text-[clamp(2rem,4vw,3rem)] font-black text-white mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                Start your journey today.
              </h2>
              <p className="text-white/55 max-w-md mx-auto mb-10 text-base leading-relaxed font-light">
                Admissions are open for the 2026 cohort. Limited seats — apply early and secure your spot.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <a href="#programs" className="bg-[#E8B84B] text-[#0B1437] px-8 py-3.5 rounded-full font-semibold text-base hover:bg-[#f5d07a] hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#E8B84B]/40 transition-all duration-200">
                  Browse Programs →
                </a>
                <button
                    onClick={() => setShowContact(true)}
                    className="text-white/80 px-8 py-3.5 rounded-full font-medium text-base border border-white/30 hover:border-white hover:bg-white/10 transition-all duration-200 cursor-pointer bg-transparent"
                  >
                    Contact Us
                  </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0B1437] px-[5vw] pt-16 pb-8 border-t border-white/[0.07]">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-9 h-9 bg-[#E8B84B] rounded-lg flex items-center justify-center font-bold text-[#0B1437]" style={{ fontFamily: "'Playfair Display', serif" }}>JG</div>
              <span className="text-white font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>JG University</span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed font-light max-w-[240px]">
              Empowering the next generation of tech professionals through industry-aligned education since 2010.
            </p>
          </div>
          {[
            { heading: "Programs", links: ["Web Development", "Data Science", "UI/UX Design", "Cloud & DevOps"] },
            { heading: "University", links: ["About Us", "Success Stories", "Admissions", "Faculty"] },
            { heading: "Contact", links: ["jguni.in", "info@jguni.in", "Pune, Maharashtra"] },
          ].map((col) => (
            <div key={col.heading}>
              <h5 className="text-white/90 text-sm font-semibold mb-5 tracking-wide">{col.heading}</h5>
              <ul className="flex flex-col gap-3">
                {col.links.map((link) => (
                  <li key={link}><a href="#" className="text-white/40 no-underline text-xs hover:text-[#E8B84B] transition-colors duration-200">{link}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="max-w-6xl mx-auto pt-8 border-t border-white/[0.07] flex justify-between items-center flex-wrap gap-3">
          <span className="text-white/30 text-xs">© 2026 <span className="text-[#E8B84B]">JG University</span>. All rights reserved.</span>
          <span className="text-white/30 text-xs">Built with ❤ in India</span>
        </div>
      </footer>

      {/* ── CONTACT MODAL ── */}
      {showContact && (
        <div
          className="fixed inset-0 z-[200] flex items-center justify-center p-4"
          style={{ background: "rgba(11,20,55,0.75)", backdropFilter: "blur(6px)" }}
          onClick={(e) => { if (e.target === e.currentTarget) setShowContact(false); }}
        >
          <div className="bg-white rounded-3xl w-full max-w-md shadow-2xl overflow-hidden animate-[fadeUp_0.3s_both]">
            {/* Modal header */}
            <div className="bg-[#0B1437] px-8 py-6 flex justify-between items-start">
              <div>
                <div className="text-[0.7rem] font-semibold tracking-[0.12em] uppercase text-[#E8B84B] mb-1">Get In Touch</div>
                <h3 className="text-white font-black text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Contact Us
                </h3>
              </div>
              <button
                onClick={() => setShowContact(false)}
                className="text-white/40 hover:text-white transition-colors text-2xl leading-none mt-0.5"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            {/* Modal body */}
            <div className="px-8 py-7">
              {submitted ? (
                <div className="text-center py-8">
                  <div className="text-5xl mb-4">🎉</div>
                  <h4 className="text-[#0B1437] font-black text-xl mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
                    Message Sent!
                  </h4>
                  <p className="text-slate-500 text-sm">We&apos;ll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1437] mb-1.5 tracking-wide uppercase">Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0B1437] placeholder-slate-400 focus:outline-none focus:border-[#E8B84B] focus:ring-2 focus:ring-[#E8B84B]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1437] mb-1.5 tracking-wide uppercase">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0B1437] placeholder-slate-400 focus:outline-none focus:border-[#E8B84B] focus:ring-2 focus:ring-[#E8B84B]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1437] mb-1.5 tracking-wide uppercase">Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0B1437] placeholder-slate-400 focus:outline-none focus:border-[#E8B84B] focus:ring-2 focus:ring-[#E8B84B]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B1437] mb-1.5 tracking-wide uppercase">Message</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Tell us about your goals or questions..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm text-[#0B1437] placeholder-slate-400 focus:outline-none focus:border-[#E8B84B] focus:ring-2 focus:ring-[#E8B84B]/20 transition-all resize-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full bg-[#E8B84B] text-[#0B1437] py-3.5 rounded-full font-bold text-sm hover:bg-[#f5d07a] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#E8B84B]/40 transition-all duration-200 mt-1"
                  >
                    Send Message →
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Marquee keyframe — add to globals.css */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=DM+Sans:wght@300;400;500;600&display=swap');
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        body { font-family: 'DM Sans', sans-serif; }
      `}</style>
    </main>
  );
}