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

const TestingServices = () => {
  const navigate = useNavigate();
  const [openDropdown, setOpenDropdown] = useState(null);
  const servicesGridRef = React.useRef(null);

  // Scroll to top on component mount
  React.useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  // Scroll to services grid on mount (secondary scroll after initial top scroll)
  React.useEffect(() => {
    if (servicesGridRef.current) {
      servicesGridRef.current.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }, []);

  const testingServices = [
    {
      id: "agro-testing",
      title: "Agro-Testing",
      description: "Comprehensive agricultural product testing and quality assurance",
      icon: "🌾",
      color: "from-green-500 to-emerald-500",
    },
    {
      id: "building-materials",
      title: "Construction & Building Material Testing",
      description: "Comprehensive testing services for construction materials, ensuring safety and compliance",
      icon: "🏗️",
      color: "from-orange-500 to-red-500",
    },
    {
      id: "geotechnical-works",
      title: "Geotechnical Works",
      description: "Soil analysis and geotechnical engineering services",
      icon: "⛏️",
      color: "from-yellow-500 to-orange-500",
    },
    {
      id: "geophysical-works",
      title: "Geophysical Works",
      description: "Subsurface investigation and geophysical surveys",
      icon: "📡",
      color: "from-blue-500 to-cyan-500",
    },
    {
      id: "environmental-testing",
      title: "Environmental Testing",
      description: "Environmental quality and pollution testing",
      icon: "🌍",
      color: "from-green-500 to-teal-500",
    },
    {
      id: "water",
      title: "Water Testing",
      description: "Water quality analysis and potability testing",
      icon: "💧",
      color: "from-blue-400 to-blue-600",
    },
    {
      id: "food-testing",
      title: "Food Testing",
      description: "Food safety and nutritional analysis",
      icon: "🍎",
      color: "from-red-500 to-pink-500",
    },
  ];

  const services = {
    testing: {
      title: "Testing Services",
      items: testingServices.map(s => s.title),
    },
    consulting: {
      title: "Consulting Services",
      items: ["Geotechnical Consultancies", "Environmental Impact Assessment", "Structural Audit"],
    },
    software: {
      title: "Software Services",
      items: ["AI Implementation"],
    },
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <Helmet>
        <title>Testing Services | Ziksir</title>
        <meta
          name="description"
          content="Comprehensive testing services including agro-testing, building materials, environmental, and more."
        />
      </Helmet>

      {/* Navbar */}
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
                <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-neutral-700 dark:text-neutral-200 hover:bg-accent/10 hover:text-primary transition">
                  <span>{service.title}</span>
                </button>
                <div
                  className={`absolute top-full left-0 pt-2 transition-all duration-200 ${openDropdown === key
                    ? "opacity-100 visible"
                    : "opacity-0 invisible pointer-events-none"
                    }`}
                >
                  <div className="min-w-[240px] bg-background border border-border rounded-xl shadow-xl py-2">
                    {service.items.map((item, idx) => (
                      <button
                        key={idx}
                        className="w-full text-left px-4 py-2 text-xs sm:text-sm text-foreground hover:bg-accent/10 transition"
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <NavbarButton onClick={() => navigate("/auth")}>
              Login
            </NavbarButton>
          </div>

          <MobileNav>
            <MobileNavHeader>
              <NavbarLogo>
                <Logo onClick={() => navigate("/")} />
              </NavbarLogo>
              <MobileNavToggle />
            </MobileNavHeader>
            <MobileNavMenu>
              {Object.entries(services).map(([key, service]) => (
                <div key={key} className="space-y-2">
                  <div className="px-4 py-2 font-semibold text-foreground">
                    {service.title}
                  </div>
                  {service.items.map((item, idx) => (
                    <button
                      key={idx}
                      className="w-full text-left px-6 py-1.5 text-sm text-muted-foreground hover:text-foreground transition"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              ))}
              <NavbarButton
                onClick={() => navigate("/auth")}
                className="mt-4 w-[calc(100%-2rem)]"
              >
                Login
              </NavbarButton>
            </MobileNavMenu>
          </MobileNav>
        </NavBody>
      </Navbar>

      {/* Hero Section with GSAP Animations */}
      <section className="relative pt-24 sm:pt-32 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-blue-50 to-violet-100 overflow-hidden">
        {/* Back to Services Button */}
        <div className="max-w-7xl mx-auto relative z-20 mb-8">
          <button
            onClick={() => navigate("/services")}
            className="text-primary hover:text-primary/80 transition flex items-center gap-2 font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Services
          </button>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 30,
                  x: 20,
                  duration: 8,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                });
              }
            }}
            className="absolute top-0 left-0 w-80 h-80 bg-gradient-to-br from-green-200/40 to-emerald-200/40 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: -30,
                  x: -20,
                  duration: 10,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 2,
                });
              }
            }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 20,
                  x: 15,
                  duration: 9,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 4,
                });
              }
            }}
            className="absolute top-1/3 left-1/2 w-72 h-72 bg-gradient-to-br from-violet-200/25 to-green-200/25 rounded-full mix-blend-multiply filter blur-3xl"
          />
          <div
            ref={(el) => {
              if (el) {
                gsap.to(el, {
                  y: 25,
                  x: -15,
                  duration: 7,
                  ease: "sine.inOut",
                  repeat: -1,
                  yoyo: true,
                  delay: 1,
                });
              }
            }}
            className="absolute -top-20 right-1/4 w-64 h-64 bg-gradient-to-br from-cyan-200/30 to-teal-200/30 rounded-full mix-blend-multiply filter blur-3xl"
          />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div
            ref={(el) => {
              if (el) {
                gsap.fromTo(
                  el,
                  { opacity: 0, y: 40 },
                  { opacity: 1, y: 0, duration: 1, ease: "power2.out", delay: 0.2 }
                );
              }
            }}
            className="text-center mb-12 space-y-6"
          >
            <div
              ref={(el) => {
                if (el) {
                  gsap.fromTo(
                    el,
                    { opacity: 0, scale: 0.5 },
                    { opacity: 1, scale: 1, duration: 0.8, ease: "back.out(1.7)", delay: 0.1 }
                  );
                }
              }}
              className="mb-6 text-7xl"
            >
              🔬
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4 bg-gradient-to-r from-green-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
              Testing Services
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Comprehensive testing solutions across multiple domains to ensure quality and compliance
            </p>

            {/* Decorative floating elements */}
            <div className="relative h-32 mt-8">
              <div
                ref={(el) => {
                  if (el) {
                    gsap.to(el, {
                      y: -15,
                      rotation: 5,
                      duration: 3,
                      ease: "sine.inOut",
                      repeat: -1,
                      yoyo: true,
                    });
                  }
                }}
                className="absolute left-1/4 top-0 w-16 h-16 bg-gradient-to-br from-green-400/20 to-emerald-400/20 rounded-lg backdrop-blur-sm border border-green-300/30"
              />
              <div
                ref={(el) => {
                  if (el) {
                    gsap.to(el, {
                      y: 15,
                      rotation: -5,
                      duration: 4,
                      ease: "sine.inOut",
                      repeat: -1,
                      yoyo: true,
                      delay: 0.5,
                    });
                  }
                }}
                className="absolute right-1/4 top-4 w-12 h-12 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full backdrop-blur-sm border border-blue-300/30"
              />
              <div
                ref={(el) => {
                  if (el) {
                    gsap.to(el, {
                      y: -10,
                      rotation: 10,
                      duration: 3.5,
                      ease: "sine.inOut",
                      repeat: -1,
                      yoyo: true,
                      delay: 1,
                    });
                  }
                }}
                className="absolute left-1/3 bottom-0 w-14 h-14 bg-gradient-to-br from-violet-400/20 to-pink-400/20 rounded-xl backdrop-blur-sm border border-violet-300/30 transform rotate-12"
              />
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent to-transparent" />
      </section>

      {/* Services Grid */}
      <section ref={servicesGridRef} className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {testingServices.map((service) => (
              <button
                key={service.id}
                onClick={() => navigate(`/testing/${service.id}`)}
                className="group relative p-6 bg-background rounded-xl border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-left"
              >
                <div className="flex items-start gap-4">
                  <div className={`text-4xl`}>{service.icon}</div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground group-hover:text-foreground transition">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="font-sans text-2xl sm:text-3xl font-bold text-white mb-4">
                ziksir
              </div>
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

export default TestingServices;
