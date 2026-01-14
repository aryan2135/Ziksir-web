import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
import { gsap } from "gsap";
import {
  Navbar,
  NavBody,
  MobileNav,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
  NavbarButton,
  NavbarLogo,
} from "@/components/ui/resizable-navbar";

const Logo = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-2xl sm:text-3xl font-bold text-primary font-open-sans"
  >
    ziksir
  </button>
);

const EnvironmentalTesting = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const services = {
    testing: { title: "Testing Services", items: ["Agro-Testing", "Building Materials", "Environmental Testing"] },
    consulting: { title: "Consulting Services", items: ["Geotechnical", "Environmental"] },
    software: { title: "Software Services", items: ["AI Implementation"] },
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <Helmet>
        <title>Environmental Testing & Analysis | Ziksir</title>
        <meta
          name="description"
          content="R&D-driven environmental testing services including air quality, water analysis, soil testing, and industrial emission monitoring."
        />
      </Helmet>

      <Navbar className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur-md">
        <NavBody>
          <NavbarLogo>
            <Logo onClick={() => navigate("/")} />
          </NavbarLogo>
          <div className="hidden lg:flex flex-1 items-center justify-center">
            {Object.entries(services).map(([key, service]) => (
              <div
                key={key}
                className="relative group"
                onMouseEnter={() => setOpenDropdown(key)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full hover:bg-accent/10 hover:text-primary transition">
                  {service.title}
                </button>
              </div>
            ))}
          </div>
          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo>
                <Logo onClick={() => navigate("/")} />
              </NavbarLogo>
              <MobileNavToggle />
            </MobileNavHeader>
          </MobileNav>
        </NavBody>
      </Navbar>

      {/* Enhanced Hero Section with GSAP Animations */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 30,
                  x: 25,
                  duration: 7,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                });
              }
            }}
            className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-br from-green-300/30 to-emerald-300/30 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: -25,
                  x: -30,
                  duration: 9,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 2,
                });
              }
            }}
            className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-teal-200/40 to-cyan-200/40 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 20,
                  x: 10,
                  duration: 8,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 4,
                });
              }
            }}
            className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-lime-200/25 to-green-300/25 rounded-full mix-blend-multiply filter blur-3xl"
          />
        </div>

        <div className="max-w-5xl mx-auto relative z-10">
          <button
            onClick={() => navigate("/testing")}
            ref={(el) => {
              if (el) {
                gsap.fromTo(
                  el,
                  { opacity: 0, x: -20 },
                  { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
                );
              }
            }}
            className="mb-8 text-primary hover:text-primary/80 transition flex items-center gap-2"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Testing Services
          </button>

          <div
            ref={(el) => {
              if (el) {
                gsap.fromTo(
                  el,
                  { opacity: 0, y: 30 },
                  { opacity: 1, y: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
                );
              }
            }}
            className="bg-white/90 backdrop-blur-md rounded-2xl border border-green-200/50 shadow-2xl p-8 sm:p-12"
          >
            <div className="flex items-center gap-4 mb-8">
              <span
                ref={(el) => {
                  if (el) {
                    gsap.fromTo(
                      el,
                      { opacity: 0, scale: 0, rotation: -180 },
                      { opacity: 1, scale: 1, rotation: 0, duration: 0.8, ease: "back.out(1.7)", delay: 0.4 }
                    );
                  }
                }}
                className="text-6xl"
              >
                🌍
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Environmental Testing & Analysis
              </h1>
            </div>

            <p className="text-sm text-muted-foreground italic mb-6">
              (R&D-Driven Scientific Services by Ziksir)
            </p>

            <div className="space-y-8">
              {/* Introduction */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  📌 Introduction to Environmental Testing
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Environmental Testing is a scientific process that involves systematic analysis, monitoring, and evaluation of environmental components to assess their impact on human health, ecosystems, and climate systems. At Ziksir, Environmental Testing is approached through advanced Research & Development (R&D) methodologies to generate accurate, reproducible, and actionable insights.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  Our services are designed to support innovation, compliance, sustainability, and environmental protection through data-driven research.
                </p>
                <p className="text-lg text-muted-foreground leading-relaxed mt-4">
                  For more detailed information about our environmental testing services,{" "}
                  <button
                    onClick={() => navigate("/environmental-testing-details")}
                    className="text-primary hover:text-primary/80 font-semibold underline transition"
                  >
                    Click here
                  </button>
                </p>
              </section>

              {/* Scope */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  🔬 Scope of Environmental Testing at Ziksir
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Ziksir's Environmental Testing services integrate experimental research, analytical science, and applied engineering to study environmental pollution and degradation.
                </p>
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6 border-l-4 border-green-600">
                  <p className="font-semibold text-foreground mb-3">Key domains include:</p>
                  <ul className="space-y-2 text-foreground">
                    <li className="flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>Atmospheric (Air) Pollution Testing</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>Water Quality Analysis</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>Soil & Sediment Testing</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>Industrial Emission & Effluent Analysis</span>
                    </li>
                    <li className="flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>Environmental Impact & Risk Assessment</span>
                    </li>
                  </ul>
                </div>
              </section>

              {/* R&D Approach */}
              <section>
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  🧠 R&D-Centric Approach at Ziksir
                </h2>
                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  What differentiates Ziksir is our research-first philosophy.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-green-50 rounded-lg p-4 border-l-4 border-green-600">
                    <p className="text-foreground font-medium">✔ Experimental design & validation</p>
                  </div>
                  <div className="bg-emerald-50 rounded-lg p-4 border-l-4 border-emerald-600">
                    <p className="text-foreground font-medium">✔ Advanced analytical techniques</p>
                  </div>
                  <div className="bg-teal-50 rounded-lg p-4 border-l-4 border-teal-600">
                    <p className="text-foreground font-medium">✔ Data modeling & interpretation</p>
                  </div>
                  <div className="bg-cyan-50 rounded-lg p-4 border-l-4 border-cyan-600">
                    <p className="text-foreground font-medium">✔ Innovation-driven testing frameworks</p>
                  </div>
                </div>
                <p className="text-lg font-semibold text-foreground mt-6 text-center">
                  Environmental Testing at Ziksir is not just measurement — it is scientific discovery.
                </p>
              </section>

              {/* Why Choose Ziksir */}
              <section className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 rounded-lg p-6">
                <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                  🌍 Why Choose Ziksir?
                </h2>
                <ul className="space-y-3 text-foreground">
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold text-xl">✓</span>
                    <span><strong>R&D-focused Environmental Expertise</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold text-xl">✓</span>
                    <span><strong>Scientifically validated methodologies</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold text-xl">✓</span>
                    <span><strong>Innovation-driven testing solutions</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold text-xl">✓</span>
                    <span><strong>Commitment to environmental sustainability</strong></span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-green-600 font-bold text-xl">✓</span>
                    <span><strong>Future-ready research frameworks</strong></span>
                  </li>
                </ul>
              </section>

              {/* CTA */}
              <div className="bg-blue-50 rounded-lg p-6 mt-8">
                <h3 className="font-semibold text-foreground mb-2">Ready to start your environmental testing journey?</h3>
                <p className="text-muted-foreground mb-4">
                  Contact our team of environmental scientists and R&D experts to discuss your testing needs.
                </p>
              </div>

              <button
                onClick={() => navigate("/auth")}
                className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
              >
                Request Environmental Testing
              </button>
            </div>
          </div>
        </div>

        {/* Decorative environmental elements */}
        <div className="absolute bottom-10 left-10 opacity-10 pointer-events-none">
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: -15,
                  rotation: 5,
                  duration: 4,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                });
              }
            }}
            className="text-9xl"
          >
            🌿
          </div>
        </div>
        <div className="absolute top-20 right-20 opacity-10 pointer-events-none">
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 15,
                  rotation: -5,
                  duration: 5,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 1,
                });
              }
            }}
            className="text-8xl"
          >
            🌍
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <button
                onClick={() => navigate("/")}
                className="font-sans text-2xl sm:text-3xl font-bold text-white mb-4 hover:text-white/90 transition"
              >
                ziksir
              </button>
              <p className="text-primary-foreground/90 font-open-sans text-sm sm:text-base">
                Connecting researchers with the infrastructure they need to advance science.
              </p>
              {/* Social Media Icons */}
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-white/80 transition"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram text-2xl"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/yourcompany"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-white/80 transition"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin text-2xl"></i>
                </a>
                <a
                  href="https://www.facebook.com/yourpage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-white/80 transition"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook text-2xl"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white text-sm sm:text-base">
                Product
              </h4>
              <ul className="space-y-2 text-primary-foreground/90 font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="/#features" className="hover:text-white transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white text-sm sm:text-base">
                Company
              </h4>
              <ul className="space-y-2 text-primary-foreground/90 font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="/#contact" className="hover:text-white transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-white text-sm sm:text-base">
                Support
              </h4>
              <ul className="space-y-2 text-primary-foreground/90 font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Status
                  </a>
                </li>
                <li>
                  <a href="/#" className="hover:text-white transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-primary-foreground/90 font-open-sans text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} ziksir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default EnvironmentalTesting;
