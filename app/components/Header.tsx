"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const navLinks = [
    { label: "Home", href: "/#home" },
    { label: "Tentang Kami", href: "/#about" },
    { label: "Fitur & Modul", href: "/#features" },
    { label: "Integrasi", href: "/#integration" },
    { label: "Mengapa Kami", href: "/#why-choose-us" },
    { label: "Paket & Kerja Sama", href: "/#pricing" },
    { label: "Klien & Mitra", href: "/#clients" },
    { label: "FAQ", href: "/#faq" },
    { label: "Whitelabel", href: "/whitelabel" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "py-2" : "py-4"
        }`}
      >
        {/* Floating Pill Container - Fluid */}
        <div className={`w-full transition-all duration-500 ${scrolled ? "px-4 sm:px-6 lg:px-10" : "px-4 sm:px-6 lg:px-12"}`}>
          <nav
            className={`relative flex justify-between items-center h-16 px-5 lg:px-8 rounded-full transition-all duration-500 ${
              scrolled
                ? "bg-surface/90 backdrop-blur-2xl shadow-lg shadow-black/5 border border-border/80"
                : "bg-surface/50 backdrop-blur-xl border border-border/30"
            }`}
          >
            {/* Logo */}
            <Link href="/#home" className="flex items-center space-x-3 group shrink-0">
              <div className="relative w-10 h-10 flex items-center justify-center bg-white/80 rounded-xl p-1 shadow-sm border border-border/50 group-hover:scale-105 transition-transform duration-300">
                <img
                  src="/logo%20dk.png"
                  alt="SIMRS.ID Logo"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-xl font-extrabold text-foreground tracking-tight hidden sm:block">
                <span className="text-primary">SIMRS</span>
                <span className="text-accent">.ID</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-0.5 xl:space-x-1">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className="relative px-2.5 xl:px-3 py-2 text-xs xl:text-sm font-semibold text-foreground/75 hover:text-primary rounded-full hover:bg-primary/5 transition-all duration-300 group whitespace-nowrap"
                >
                  {link.label}
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-accent rounded-full transition-all duration-300 group-hover:w-5"></span>
                </Link>
              ))}

              {/* CTA Button */}
              <div className="pl-2 xl:pl-3 shrink-0">
                <Link
                  href="/#contact"
                  className="inline-flex items-center px-5 py-2.5 text-xs xl:text-sm font-bold text-white bg-gradient-to-r from-primary to-primary-light rounded-full shadow-md shadow-primary/25 hover:from-accent hover:to-accent-light transition-all duration-300 hover:shadow-lg hover:shadow-accent/40 hover:-translate-y-0.5 hover:scale-105 whitespace-nowrap"
                >
                  <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Hubungi Kami
                </Link>
              </div>
            </div>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden relative w-10 h-10 rounded-full bg-surface-dim border border-border flex items-center justify-center transition-all hover:bg-primary/10 hover:border-primary/30"
              aria-label="Toggle menu"
            >
              <div className="flex flex-col items-center justify-center w-5 h-5">
                <span className={`block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-[3px]" : ""}`}></span>
                <span className={`block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300 mt-1 ${mobileOpen ? "opacity-0" : ""}`}></span>
                <span className={`block h-0.5 w-5 bg-foreground rounded-full transition-all duration-300 mt-1 ${mobileOpen ? "-rotate-45 -translate-y-[7px]" : ""}`}></span>
              </div>
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 z-40 transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/40 backdrop-blur-sm"
          onClick={() => setMobileOpen(false)}
        ></div>

        {/* Menu Panel */}
        <div
          className={`absolute top-24 left-4 right-4 bg-surface/95 backdrop-blur-2xl rounded-3xl border border-border/50 shadow-2xl p-6 transition-all duration-500 ${
            mobileOpen ? "translate-y-0 opacity-100" : "-translate-y-8 opacity-0"
          }`}
        >
          <div className="flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center px-4 py-3 text-base font-semibold text-foreground/80 hover:text-primary hover:bg-primary/5 rounded-2xl transition-all duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>

          <div className="mt-4 pt-4 border-t border-border/50">
            <Link
              href="/#contact"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full px-6 py-3.5 text-base font-bold text-white bg-gradient-to-r from-primary to-primary-light rounded-2xl shadow-md shadow-primary/25 hover:from-accent hover:to-accent-light transition-all duration-300"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              Hubungi Kami
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
