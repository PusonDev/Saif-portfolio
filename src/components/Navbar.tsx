"use client";

import React, { useState, useEffect } from "react";
import { portfolioData } from "@/data/portfolioData";
import { ZenVQLanguageDock } from "./ZenVQLanguageDock";
import { ScrollTimeline } from "./ScrollTimeline";
import { Menu, X, ArrowUpRight, Download, ExternalLink } from "lucide-react";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    handleScroll(); // a page that is loaded again can already stand in the middle
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const close = (e: KeyboardEvent) => { if (e.key === "Escape") setMobileMenuOpen(false); };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [mobileMenuOpen]);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith("#")) {
      e.preventDefault();
      const id = href.replace(/^#/, "");
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
      if (window.location.hash) {
        window.history.replaceState(null, "", window.location.pathname);
      }
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 flex justify-center px-3 sm:px-6 pt-2.5 sm:pt-3 transition-all duration-300">
      <nav
        className={`relative w-full max-w-6xl h-12 sm:h-14 transition-all duration-300 rounded-full px-3.5 sm:px-6 flex items-center justify-between gap-4 border ${
          isScrolled
            ? "bar-paper border-border-strong shadow-lg"
            : "bar-paper border-border-subtle"
        }`}
      >
        <ScrollTimeline />
        {/* Brand Wordmark + Universal Return Gateway */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
              if (window.location.hash) {
                history.replaceState(null, "", window.location.pathname);
              }
            }}
            className="flex items-baseline gap-1.5 group notranslate cursor-pointer shrink-0 whitespace-nowrap"
            translate="no"
          >
            <span className="font-serif text-lg sm:text-2xl tracking-tight text-ink-primary">
              Saif<span className="text-accent">.</span>
            </span>
            <span className="hidden 2xl:inline-block font-mono text-[11px] text-ink-muted uppercase tracking-wider whitespace-nowrap">
              {portfolioData.profile.role}
            </span>
          </a>

          {/* Quiet Universal Return Gateway to zenvq.com */}
          <a
            href="https://zenvq.com"
            target="_blank"
            rel="noreferrer"
            aria-label="Return to ZenVQ parent network"
            className="hidden lg:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider text-ink-muted hover:text-ink-primary bg-surface-2 border border-border-subtle transition-colors notranslate whitespace-nowrap shrink-0"
            translate="no"
          >
            <span>← zenvq.com</span>
          </a>
        </div>

        {/* Center Desktop Navigation Links */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6">
          {portfolioData.navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="text-xs font-mono tracking-wider text-ink-secondary hover:text-ink-primary transition-colors duration-200 uppercase cursor-pointer whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Right Action Controls */}
        <div
          dir="ltr"
          data-zenvq-nav-anchor="true"
          className="flex items-center gap-1.5 sm:gap-2 shrink-0"
        >
          {/* Unified Language & Theme Dock */}
          <ZenVQLanguageDock variant="header" />

          {/* Resume PDF Download */}
          <a
            href={portfolioData.profile.resumePdfUrl}
            download="MD-SAIFUDDIN-Resume.pdf"
            className="hidden lg:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider border border-border-subtle bg-surface-2 hover:border-border-strong text-ink-secondary hover:text-ink-primary transition-colors font-medium whitespace-nowrap shrink-0"
          >
            <Download className="w-3 h-3 text-accent shrink-0" />
            <span>CV</span>
          </a>

          {/* Start Project CTA */}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="hidden sm:inline-flex items-center gap-1 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider bg-cta-bg text-cta-text hover:opacity-90 transition-opacity duration-200 font-medium shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Start Project</span>
            <ArrowUpRight className="w-3 h-3 shrink-0" />
          </a>

          {/* Mobile & Tablet Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            type="button"
            aria-label="Menu"
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-8 h-8 rounded-full border border-border-subtle bg-surface-2 flex items-center justify-center text-ink-primary cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile & Tablet Slide-down Navigation Menu */}
      {mobileMenuOpen && (
        <div className="layer-menu lg:hidden fixed top-20 left-3 right-3 z-40 rounded-2xl border border-border-strong p-5 shadow-md flex flex-col gap-4">
          {/* Every place is a layer: its bar grows on the timeline, one after the other */}
          <div className="layer-menu-rows">
            {portfolioData.navigation.map((item, i) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                style={{ "--i": i } as React.CSSProperties}
              >
                {item.label}
                <i aria-hidden="true" />
              </a>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2.5">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="py-2.5 px-4 rounded-xl bg-cta-bg text-cta-text text-xs font-mono uppercase tracking-wider font-medium flex items-center justify-center gap-1.5 shadow-sm"
            >
              <span>Start Project</span>
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
            </a>

            <a
              href={portfolioData.profile.resumePdfUrl}
              download="MD-SAIFUDDIN-Resume.pdf"
              className="py-2.5 px-4 rounded-xl border border-border-subtle bg-surface-2 text-xs font-mono uppercase tracking-wider text-ink-primary flex items-center justify-center gap-2"
            >
              <Download className="w-3.5 h-3.5 text-accent" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href="https://zenvq.com"
              target="_blank"
              rel="noreferrer"
              className="py-2 text-xs font-mono uppercase tracking-wider text-ink-secondary text-center notranslate"
              translate="no"
            >
              Part of ZenVQ ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
