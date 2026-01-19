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

// Make logo bigger
const Logo = ({ onClick }) => (
  <button
    onClick={onClick}
    className="text-2xl sm:text-3xl font-bold text-primary font-open-sans" // was text-xl/sm:text-2xl
  >
    ziksir
  </button>
);

// Desktop nav items – bump gap & font size a bit
const ServiceNavItems = ({ services, openDropdown, setOpenDropdown, navigate }) => {
  // Mapping for navigation routes based on testing services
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

  return (
    <nav className="hidden lg:flex flex-1 items-center justify-center gap-4 text-sm font-medium">
      {Object.entries(services).map(([key, service]) => (
        <div
          key={key}
          className="relative group"
          onMouseEnter={() => setOpenDropdown(key)}
          onMouseLeave={() => setOpenDropdown(null)}
        >
          <button className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-neutral-700 dark:text-neutral-200 hover:bg-accent/10 hover:text-primary transition">
            <span>{service.title}</span>
            <svg
              className="w-4 h-4 transition-transform group-hover:rotate-180"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>

          {/* Desktop dropdown */}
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
    </nav>
  );
};

const Hero = () => {
  const bgShape1Ref = useRef(null);
  const bgShape2Ref = useRef(null);
  const bgShape3Ref = useRef(null);
  const leftContentRef = useRef(null);
  const rightContentRef = useRef(null);
  const pulseRef = useRef(null);
  const circle1Ref = useRef(null);
  const circle2Ref = useRef(null);
  const float1Ref = useRef(null);
  const float2Ref = useRef(null);
  const float3Ref = useRef(null);
  const liquidDropsRef = useRef([]);
  const testTubeRef = useRef(null);
  const liquidFillRef = useRef(null);
  const liquidGlimmerRef = useRef(null);
  const bubblesRef = useRef([]);

  useEffect(() => {
    // Background floating shapes
    gsap.to(bgShape1Ref.current, {
      y: 30,
      duration: 6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    gsap.to(bgShape2Ref.current, {
      y: 30,
      duration: 8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 2,
    });

    gsap.to(bgShape3Ref.current, {
      y: 30,
      duration: 7,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 4,
    });

    // Entry animations
    gsap.fromTo(
      leftContentRef.current,
      { opacity: 0, x: -32 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out" }
    );

    gsap.fromTo(
      rightContentRef.current,
      { opacity: 0, x: 32 },
      { opacity: 1, x: 0, duration: 0.8, ease: "power2.out", delay: 0.2 }
    );

    // Soft pulse animation
    gsap.to(pulseRef.current, {
      opacity: 0.8,
      duration: 3,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    // Rotating circles
    gsap.to(circle1Ref.current, {
      rotation: 360,
      duration: 20,
      ease: "none",
      repeat: -1,
    });

    gsap.to(circle2Ref.current, {
      rotation: -360,
      duration: 30,
      ease: "none",
      repeat: -1,
    });

    // Floating elements
    gsap.to(float1Ref.current, {
      y: 20,
      duration: 4,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    gsap.to(float2Ref.current, {
      y: 20,
      duration: 5,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      delay: 0.5,
    });

    gsap.to(float3Ref.current, {
      y: 12,
      duration: 6,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    // Liquid drops
    liquidDropsRef.current.forEach((drop, index) => {
      const delays = [0, 0.4, 0.8];
      gsap.fromTo(
        drop,
        { y: -80, opacity: 0 },
        {
          y: 20,
          opacity: 1,
          duration: 3,
          ease: "power1.in",
          repeat: -1,
          delay: delays[index],
          onRepeat: function () {
            gsap.to(this.targets()[0], { opacity: 0, duration: 0.3 });
          },
        }
      );
    });

    // Test tube glow
    const glowTimeline = gsap.timeline({ repeat: -1 });
    glowTimeline.to(testTubeRef.current, {
      boxShadow:
        "0 0 30px rgba(34, 197, 94, 0.5), inset 0 0 30px rgba(34, 197, 94, 0.2)",
      duration: 1.5,
      ease: "sine.inOut",
    });
    glowTimeline.to(testTubeRef.current, {
      boxShadow:
        "0 0 20px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)",
      duration: 1.5,
      ease: "sine.inOut",
    });

    // Liquid fill animation
    gsap.fromTo(
      liquidFillRef.current,
      { height: "0%" },
      {
        height: "50%",
        duration: 8,
        ease: "power1.inOut",
        repeat: -1,
        delay: 0.4,
      }
    );

    // Liquid glimmer
    gsap.to(liquidGlimmerRef.current, {
      opacity: 1,
      duration: 2,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
    });

    // Bubbles rising
    bubblesRef.current.forEach((bubble, index) => {
      const delays = [0, 0.5, 1, 1.5];
      const durations = [2.5, 3, 2.8, 3.2];
      gsap.fromTo(
        bubble,
        { y: 0, x: 0, opacity: 0 },
        {
          y: -20,
          x: 5,
          opacity: 1,
          duration: durations[index],
          ease: "power1.in",
          repeat: -1,
          delay: delays[index],
          onRepeat: function () {
            gsap.to(this.targets()[0], { opacity: 0, duration: 0.3 });
          },
        }
      );
    });
  }, []);

  const scrollToServices = () => {
    const el = document.getElementById("services-section");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section className="relative min-h-screen pt-24 sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-violet-100">
      {/* Background shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          ref={bgShape1Ref}
          className="absolute top-10 left-0 w-60 h-60 sm:w-72 sm:h-72 bg-gradient-to-br from-blue-200/30 to-purple-200/30 rounded-full mix-blend-multiply filter blur-3xl"
        />
        <div
          ref={bgShape2Ref}
          className="absolute -bottom-8 right-0 w-64 h-64 sm:w-80 sm:h-80 bg-gradient-to-br from-purple-200/30 to-blue-200/30 rounded-full mix-blend-multiply filter blur-3xl"
        />
        <div
          ref={bgShape3Ref}
          className="absolute top-1/2 left-1/3 w-52 h-52 sm:w-60 sm:h-60 bg-gradient-to-br from-violet-200/20 to-blue-200/20 rounded-full mix-blend-multiply filter blur-3xl"
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div ref={leftContentRef} className="space-y-6 sm:space-y-8">
            <div className="inline-block">
              <span className="inline-block px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full text-xs sm:text-sm font-semibold text-primary">
                ✨ Next-Generation R&D Infrastructure
              </span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground">
              Innovative R&D Services for{" "}
              <span className="bg-gradient-to-r from-primary via-purple-600 to-accent bg-clip-text text-transparent">
                Future-Ready Solutions
              </span>
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-muted-foreground leading-relaxed font-open-sans max-w-xl">
              We deliver cutting-edge testing, consulting, and software
              development services built on research-driven methodologies and
              emerging technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <button
                onClick={scrollToServices}
                className="inline-flex items-center justify-center px-6 sm:px-8 py-2.5 sm:py-3.5 bg-primary text-white text-sm sm:text-base font-semibold rounded-lg hover:bg-primary/90 transition"
              >
                Explore Services
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                  19
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground">
                  Service Categories
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                  100+
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground">
                  Trusted Clients
                </p>
              </div>
              <div>
                <p className="text-lg sm:text-xl md:text-2xl font-bold text-primary">
                  24/7
                </p>
                <p className="text-[11px] sm:text-xs md:text-sm text-muted-foreground">
                  Expert Support
                </p>
              </div>
            </div>
          </div>

          {/* Right illustration */}
          <div
            ref={rightContentRef}
            className="relative h-72 sm:h-[380px] lg:h-[480px]"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-purple-400/20 to-violet-400/20 rounded-3xl backdrop-blur-sm border border-white/20" />
            <div className="relative w-full h-full flex items-center justify-center overflow-hidden rounded-3xl">
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  ref={pulseRef}
                  className="absolute w-24 h-24 sm:w-32 sm:h-32 bg-gradient-to-br from-blue-500/40 to-purple-500/40 rounded-full blur-2xl"
                  style={{ opacity: 0.6 }}
                />
                <div
                  ref={circle1Ref}
                  className="absolute w-36 h-36 sm:w-48 sm:h-48 border-2 border-blue-400/30 rounded-full"
                />
                <div
                  ref={circle2Ref}
                  className="absolute w-48 h-48 sm:w-64 sm:h-64 border-2 border-purple-400/20 rounded-full"
                />

                <div
                  ref={float1Ref}
                  className="absolute top-10 right-8 w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-accent to-blue-500 rounded-2xl opacity-80"
                  style={{ transform: "rotate(45deg)" }}
                />
                <div
                  ref={float2Ref}
                  className="absolute bottom-14 left-8 w-9 h-9 sm:w-12 sm:h-12 bg-gradient-to-br from-purple-500 to-accent rounded-full"
                />
                <div
                  ref={float3Ref}
                  className="absolute top-1/3 -right-6 w-14 h-14 sm:w-20 sm:h-20 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg opacity-60"
                  style={{ transform: "rotate(12deg)" }}
                />

                {/* Test tube */}
                <div className="relative z-10 flex items-center justify-center">
                  <div
                    className="relative"
                    style={{ width: "80px", height: "140px" }}
                  >
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-full">
                      <div
                        ref={(el) => (liquidDropsRef.current[0] = el)}
                        className="absolute left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 bg-gradient-to-b from-green-300 to-green-500 rounded-full shadow-lg"
                        style={{
                          filter:
                            "drop-shadow(0 0 8px rgba(34, 197, 94, 0.6))",
                        }}
                      />
                      <div
                        ref={(el) => (liquidDropsRef.current[1] = el)}
                        className="absolute left-1/4 w-2 h-2 bg-gradient-to-b from-green-300 to-green-500 rounded-full shadow-lg"
                      />
                      <div
                        ref={(el) => (liquidDropsRef.current[2] = el)}
                        className="absolute right-1/4 w-2 h-2 bg-gradient-to-b from-green-300 to-green-500 rounded-full shadow-lg"
                      />
                    </div>

                    <div
                      ref={testTubeRef}
                      className="absolute inset-0 rounded-b-full border-4 border-green-500 bg-gradient-to-br from-white/10 to-white/5 overflow-hidden backdrop-blur-sm"
                      style={{
                        borderTopLeftRadius: "12px",
                        borderTopRightRadius: "12px",
                        boxShadow:
                          "0 0 20px rgba(34, 197, 94, 0.3), inset 0 0 20px rgba(34, 197, 94, 0.1)",
                      }}
                    >
                      <div
                        ref={liquidFillRef}
                        className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-green-500 via-green-400 to-transparent"
                        style={{
                          filter:
                            "drop-shadow(0 4px 8px rgba(34, 197, 94, 0.3))",
                        }}
                      />
                      <div
                        ref={liquidGlimmerRef}
                        className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-green-200 to-transparent"
                        style={{ opacity: 0.6 }}
                      />
                      <div
                        ref={(el) => (bubblesRef.current[0] = el)}
                        className="absolute bottom-3 left-1/4 w-1 h-1 bg-green-300 rounded-full"
                      />
                      <div
                        ref={(el) => (bubblesRef.current[1] = el)}
                        className="absolute bottom-4 left-1/3 w-0.5 h-0.5 bg-green-200 rounded-full"
                      />
                      <div
                        ref={(el) => (bubblesRef.current[2] = el)}
                        className="absolute bottom-2 right-1/4 w-1 h-1 bg-green-300 rounded-full"
                      />
                      <div
                        ref={(el) => (bubblesRef.current[3] = el)}
                        className="absolute bottom-5 right-1/3 w-0.5 h-0.5 bg-green-200 rounded-full"
                      />
                    </div>

                    <div
                      className="absolute -top-3 left-1/2 -translate-x-1/2 w-14 h-4 bg-gradient-to-b from-yellow-700 to-yellow-800 rounded-lg border border-yellow-900 shadow-lg"
                      style={{
                        filter: "drop-shadow(0 2px 4px rgba(0,0,0,0.2))",
                      }}
                    >
                      <div
                        className="absolute inset-0 rounded-lg"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle, rgba(139,69,19,0.2) 1px, transparent 1px)",
                          backgroundSize: "3px 3px",
                        }}
                      />
                    </div>

                    <div
                      className="absolute inset-0 rounded-b-full border-2 border-green-300/20 pointer-events-none"
                      style={{
                        borderTopLeftRadius: "12px",
                        borderTopRightRadius: "12px",
                      }}
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-green-600/20 to-transparent rounded-b-full" />
                  </div>
                </div>
              </div>

              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent rounded-3xl opacity-20" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-accent to-transparent" />
    </section>
  );
};

const ServiceCard = ({
  title,
  description,
  count,
  icon,
  bgColor,
  iconBgColor,
  onClick,
}) => (
  <article
    className="group relative bg-gradient-to-br from-white via-gray-50/30 to-blue-50/20 rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl backdrop-blur-sm border border-gray-100/50 transform hover:-translate-y-2 transition-all duration-500 ease-out cursor-pointer overflow-hidden"
    onClick={onClick}
  >
    {/* Subtle background gradient overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-500/0 via-purple-500/0 to-blue-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-blue-500/5 transition-all duration-700 rounded-2xl" />

    {/* Animated border effect on hover */}
    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500">
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 blur-sm" />
    </div>

    {/* Content */}
    <div className="relative z-10">
      {/* Icon with enhanced styling */}
      <div className={`inline-flex w-14 h-14 sm:w-16 sm:h-16 ${iconBgColor} rounded-2xl items-center justify-center mb-5 shadow-md group-hover:shadow-lg group-hover:scale-110 transition-all duration-300`}>
        <span className="text-2xl sm:text-3xl filter drop-shadow-sm" role="img" aria-label={title}>
          {icon}
        </span>
      </div>
      {/* Title with gradient on hover */}
      <h3 className="text-xl sm:text-2xl font-bold mb-3 text-foreground group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
        {title}
      </h3>
      {/* Description with improved spacing */}
      <p className="text-sm sm:text-base text-muted-foreground/90 mb-6 leading-relaxed min-h-[4rem]">
        {description}
      </p>
      {/* Enhanced CTA button */}
      <div className="flex justify-between items-center pt-4 border-t border-gray-200/60">
        <button
          type="button"
          className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-blue-600 group-hover:text-purple-600 transition-all duration-300"
        >
          <span>Explore Services</span>
          <svg
            className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>

    {/* Decorative corner element */}
    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-400/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
  </article>
);

export default function ServicePage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const navigate = useNavigate();

  const services = {
    testing: {
      title: "Testing Services",
      description:
        "Comprehensive testing solutions for materials, environment, and quality assurance.",
      icon: "🔬",
      bgColor: "bg-white",
      iconBgColor: "bg-blue-100",
      items: [
        "Agro-Testing",
        "Construction & Building Material Testing",
        "Geotechnical Works",
        "Geophysical Works",
        "Environmental Testing",
        "Water Testing",
        "Food Testing",
      ],
    },
    consulting: {
      title: "Consulting Services",
      description:
        "Expert guidance for geotechnical, environmental, and structural projects.",
      icon: "💼",
      bgColor: "bg-white",
      iconBgColor: "bg-blue-100",
      items: [
        "Geotechnical Consultancies",
        "Environmental Impact Assessment",
        "Structural Audit & Condition Assessment services",
      ],
    },
    software: {
      title: "Software Services",
      description:
        "Advanced AI implementation solutions for modern research and development.",
      icon: "💻",
      bgColor: "bg-white",
      iconBgColor: "bg-blue-100",
      items: ["AI implementation"],
    },
  };

  return (
    <div className="min-h-screen bg-background font-poppins">
      <Helmet>
        <title>Services | Ziksir</title>
        <meta
          name="description"
          content="Explore Ziksir's comprehensive research and development services including testing, consulting, and software solutions."
        />
        <meta name="author" content="Ziksir" />
        <meta property="og:title" content="Services | Ziksir" />
        <meta
          property="og:description"
          content="Explore Ziksir's comprehensive research and development services."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      {/* Header – same container behavior as Index.jsx */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Navbar>
            <NavBody>
              {/* Use shared NavbarLogo for exact match with Index */}
              <NavbarLogo onClick={() => navigate("/")} />

              <ServiceNavItems
                services={services}
                openDropdown={openDropdown}
                setOpenDropdown={setOpenDropdown}
                navigate={navigate}
              />

              <div className="ml-3 sm:ml-4">
                <NavbarButton href="/auth">Login</NavbarButton>
              </div>
            </NavBody>

            {/* Mobile nav (visible < lg) */}
            <MobileNav>
              <MobileNavHeader>
                <NavbarLogo onClick={() => navigate("/")} />
                <MobileNavToggle
                  isOpen={isMobileMenuOpen}
                  onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                />
              </MobileNavHeader>

              <MobileNavMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
              >
                {Object.entries(services).map(([key, service]) => (
                  <div key={key} className="py-1.5">
                    <button
                      onClick={() =>
                        setOpenDropdown(openDropdown === key ? null : key)
                      }
                      className="w-full text-left text-foreground text-sm font-medium flex items-center justify-between px-3 py-1.5 hover:text-accent transition"
                    >
                      {service.title}
                      <svg
                        className={`w-4 h-4 transition-transform ${openDropdown === key ? "rotate-180" : ""
                          }`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </button>
                    {openDropdown === key && (
                      <div className="bg-accent/5 rounded mt-1 py-1 ml-2">
                        {service.items.map((item, idx) => (
                          <button
                            key={idx}
                            type="button"
                            className="block w-full text-left px-4 py-1.5 text-xs text-muted-foreground hover:text-accent transition"
                          >
                            {item}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div className="flex w-full flex-col gap-3 mt-4">
                  <NavbarButton
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full"
                    variant="primary"
                    href="/auth"
                  >
                    Login
                  </NavbarButton>
                </div>
              </MobileNavMenu>
            </MobileNav>
          </Navbar>
        </div>
      </header>

      <main>
        <Hero />

        {/* Services grid */}
        <section
          id="services-section"
          className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-background"
        >
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <ServiceCard
              title={services.testing.title}
              description={services.testing.description}
              count={services.testing.items.length}
              icon={services.testing.icon}
              bgColor={services.testing.bgColor}
              iconBgColor={services.testing.iconBgColor}
              onClick={() => navigate("/testing")}
            />
            <ServiceCard
              title={services.consulting.title}
              description={services.consulting.description}
              count={services.consulting.items.length}
              icon={services.consulting.icon}
              bgColor={services.consulting.bgColor}
              iconBgColor={services.consulting.iconBgColor}
              onClick={() => navigate("/consulting")}
            />
            <ServiceCard
              title={services.software.title}
              description={services.software.description}
              count={services.software.items.length}
              icon={services.software.icon}
              bgColor={services.software.bgColor}
              iconBgColor={services.software.iconBgColor}
              onClick={() => navigate("/software")}
            />
          </div>
        </section>

        {/* Trust section */}
        <section className="py-10 sm:py-12 px-4 sm:px-6 lg:px-8 bg-navy text-center">
          <p className="text-sm sm:text-base md:text-lg font-medium text-muted-foreground">
            Trusted by{" "}
            <span className="text-foreground font-bold">100+ clients</span>{" "}
            including major government and private institutions.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-navy py-8 sm:py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
            <div>
              <div className="font-sans text-2xl sm:text-3xl font-bold text-accent mb-4">
                ziksir
              </div>
              <p className="text-muted-foreground font-open-sans text-sm sm:text-base">
                Connecting researchers with the infrastructure they need to advance science.
              </p>
              {/* Social Media Icons */}
              <div className="flex items-center gap-4 mt-4">
                <a
                  href="https://www.instagram.com/yourprofile"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-foreground transition"
                  aria-label="Instagram"
                >
                  <i className="fab fa-instagram text-2xl"></i>
                </a>
                <a
                  href="https://www.linkedin.com/company/yourcompany"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-foreground transition"
                  aria-label="LinkedIn"
                >
                  <i className="fab fa-linkedin text-2xl"></i>
                </a>
                <a
                  href="https://www.facebook.com/yourpage"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-foreground transition"
                  aria-label="Facebook"
                >
                  <i className="fab fa-facebook text-2xl"></i>
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-accent text-sm sm:text-base">
                Product
              </h4>
              <ul className="space-y-2 text-muted-foreground font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="#features" className="hover:text-accent transition-colors">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Pricing
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    API
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Integrations
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-accent text-sm sm:text-base">
                Company
              </h4>
              <ul className="space-y-2 text-muted-foreground font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    About
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Careers
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-accent transition-colors">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-accent text-sm sm:text-base">
                Support
              </h4>
              <ul className="space-y-2 text-muted-foreground font-open-sans text-xs sm:text-sm">
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Status
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-accent transition-colors">
                    Security
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-muted-foreground font-open-sans text-xs sm:text-sm">
            <p>&copy; {new Date().getFullYear()} ziksir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}