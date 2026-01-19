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

const BuildingMaterials = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);

  // Navigation mapping for dropdown items
  const navigationMap = {
    "Agro-Testing": "/testing/agro-testing",
    "Construction & Building Material Testing": "/testing/building-materials",
    "Geotechnical Works": "/testing/geotechnical-works",
    "Geophysical Works": "/testing/geophysical-works",
    "Environmental Testing": "/testing/environmental-testing",
    "Water Testing": "/testing/water",
    "Food Testing": "/testing/food-testing",
  };

  const handleNavigation = (item) => {
    const route = navigationMap[item];
    if (route) {
      navigate(route);
    }
  };

  // Scroll to top on component mount
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const services = {
    testing: { title: "Testing Services", items: ["Agro-Testing", "Construction & Building Material Testing", "Geotechnical Works", "Geophysical Works", "Environmental Testing", "Water Testing", "Food Testing"] },
    consulting: { title: "Consulting Services", items: ["Geotechnical", "Environmental"] },
    software: { title: "Software Services", items: ["AI Implementation"] },
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <Helmet>
        <title>Construction & Building Material Testing | Ziksir</title>
      </Helmet>

      <Navbar className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur-md">
        <NavBody>
          <button onClick={() => navigate("/")} className="text-2xl sm:text-3xl font-bold text-primary font-open-sans">
            ziksir
          </button>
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
                <div className={`absolute top-full left-0 pt-2 transition-all duration-200 ${openDropdown === key ? "opacity-100 visible" : "opacity-0 invisible pointer-events-none"}`}>
                  <div className="min-w-[240px] bg-background border border-border rounded-xl shadow-xl py-2">
                    {service.items.map((item, idx) => (
                      <button
                        key={idx}
                        type="button"
                        className="w-full text-left px-4 py-2 text-xs sm:text-sm text-foreground hover:bg-accent/10 hover:text-accent transition"
                        onClick={() => handleNavigation(item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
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
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-orange-50 via-amber-50 to-red-100 overflow-hidden">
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
            className="absolute top-10 left-10 w-96 h-96 bg-gradient-to-br from-orange-300/30 to-red-300/30 rounded-full mix-blend-multiply filter blur-3xl"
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
            className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-br from-amber-200/40 to-yellow-200/40 rounded-full mix-blend-multiply filter blur-3xl"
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
            className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-br from-red-200/25 to-orange-300/25 rounded-full mix-blend-multiply filter blur-3xl"
          />
        </div>

        <div className="max-w-4xl mx-auto relative z-10">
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
            className="bg-white/90 backdrop-blur-md rounded-2xl border border-orange-200/50 shadow-2xl p-8 sm:p-12"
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
                🏗️
              </span>
              <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent">
                Construction & Building Material Testing
              </h1>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-muted-foreground leading-relaxed">
                Ziksir provides comprehensive construction and building material testing services to ensure the safety, strength, and durability of infrastructure projects. As an independent testing partner, we support builders, engineers, and developers by evaluating material quality and compliance with national and international standards.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                Our advanced testing solutions help assess raw materials, concrete mixes, and structural components, ensuring reliable performance throughout the construction lifecycle. Through precise analysis and expert validation, we contribute to safer construction practices and long-lasting structures.
              </p>

              <p className="text-lg text-muted-foreground leading-relaxed">
                For more information about our services,{" "}
                <button
                  onClick={() => navigate("/building-materials-details")}
                  className="text-primary hover:text-primary/80 font-semibold underline transition"
                >
                  Click here
                </button>
              </p>

              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="text-2xl">🧪</span>
                    Our Services Include:
                  </h3>
                  <ul className="space-y-3 text-foreground">
                    <li className="flex gap-3 items-center">
                      <span className="text-orange-600 text-lg">✓</span>
                      <span>Cement, Steel & Aggregate Testing</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-orange-600 text-lg">✓</span>
                      <span>Concrete & RCC Testing</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-orange-600 text-lg">✓</span>
                      <span>Soil & Foundation Testing</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-orange-600 text-lg">✓</span>
                      <span>Bricks, Blocks & Tiles Testing</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-orange-600 text-lg">✓</span>
                      <span>Non-Destructive Testing (NDT)</span>
                    </li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
                    <span className="text-2xl">🎯</span>
                    Benefits:
                  </h3>
                  <ul className="space-y-3 text-foreground">
                    <li className="flex gap-3 items-center">
                      <span className="text-red-600 text-lg">✓</span>
                      <span>Structural Safety & Reliability</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-red-600 text-lg">✓</span>
                      <span>Standards & Code Compliance</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-red-600 text-lg">✓</span>
                      <span>Quality Assurance</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-red-600 text-lg">✓</span>
                      <span>Risk Reduction</span>
                    </li>
                    <li className="flex gap-3 items-center">
                      <span className="text-red-600 text-lg">✓</span>
                      <span>Expert Technical Support</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="bg-gradient-to-r from-orange-50 to-red-50 border-l-4 border-orange-600 rounded-lg p-6 mt-8">
                <h3 className="font-semibold text-foreground mb-2 flex items-center gap-2">
                  <span className="text-2xl">📞</span>
                  Contact Us
                </h3>
                <p className="text-muted-foreground">
                  Ready to ensure your construction materials meet quality standards? Contact our team for comprehensive testing services.
                </p>
              </div>

              <button
                onClick={() => navigate("/auth")}
                className="w-full px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-lg hover:from-orange-700 hover:to-red-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
              >
                Request Testing
              </button>
            </div>
          </div>
        </div>

        {/* Decorative construction elements */}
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
            🧱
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
            🏗️
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-orange-700 to-red-700 text-primary-foreground py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="font-sans text-2xl sm:text-3xl font-bold text-white mb-4">
                ziksir
              </div>
              <p className="text-white/90 font-open-sans text-sm sm:text-base">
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
              <ul className="space-y-2 text-white/90 font-open-sans text-xs sm:text-sm">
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
              <ul className="space-y-2 text-white/90 font-open-sans text-xs sm:text-sm">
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
              <ul className="space-y-2 text-white/90 font-open-sans text-xs sm:text-sm">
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
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-white/90 font-open-sans text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} ziksir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BuildingMaterials;
