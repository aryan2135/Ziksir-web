import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet";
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
  <button onClick={onClick} className="text-2xl sm:text-3xl font-bold text-primary font-open-sans">
    ziksir
  </button>
);

const GeophysicalWorks = () => {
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
        <title>Geophysical Works | Ziksir</title>
      </Helmet>

      <Navbar className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur-md">
        <NavBody>
          <button onClick={() => navigate("/")} className="text-2xl sm:text-3xl font-bold text-primary font-open-sans">
            ziksir
          </button>
          <div className="hidden lg:flex flex-1 items-center justify-center">
            {Object.entries(services).map(([key, service]) => (
              <div key={key} className="relative group" onMouseEnter={() => setOpenDropdown(key)} onMouseLeave={() => setOpenDropdown(null)}>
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

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-violet-100">
        <div className="max-w-4xl mx-auto">
          <button onClick={() => navigate("/testing")} className="mb-8 text-primary hover:text-primary/80 transition flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
            Back to Testing Services
          </button>

          <div className="bg-white rounded-xl border border-border p-8 sm:p-12">
            <div className="flex items-center gap-4 mb-8">
              <span className="text-5xl">📡</span>
              <h1 className="text-4xl font-bold text-foreground">Geophysical Works</h1>
            </div>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Advanced subsurface investigation and geophysical surveys using state-of-the-art technology for detailed ground characterization.
            </p>

            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              For more information about our services,{" "}
              <button
                onClick={() => navigate("/geophysical-works-details")}
                className="text-primary hover:text-primary/80 font-semibold underline transition"
              >
                Click here
              </button>
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Our Services Include:</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Seismic Surveys
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Resistivity Imaging
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Ground Penetrating Radar
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Electromagnetic Surveys
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-4">Benefits:</h3>
                <ul className="space-y-2 text-foreground">
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Non-Invasive Investigation
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Accurate Subsurface Mapping
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Quick Data Acquisition
                  </li>
                  <li className="flex gap-2">
                    <span className="text-primary">✓</span>
                    Cost-Effective Solutions
                  </li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-foreground mb-2">Contact Us</h3>
              <p className="text-muted-foreground">
                Explore subsurface conditions with advanced geophysical surveys. Get in touch with our team.
              </p>
            </div>

            <button onClick={() => navigate("/auth")} className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition font-semibold">
              Request Survey
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center text-sm opacity-75">
            <p>&copy; 2024 Ziksir. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GeophysicalWorks;
