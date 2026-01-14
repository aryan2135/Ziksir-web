import React, { useState, useEffect } from "react";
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
    <button onClick={onClick} className="text-2xl sm:text-3xl font-bold text-primary font-open-sans">
        ziksir
    </button>
);

const EnvironmentalTestingDetailed = () => {
    const navigate = useNavigate();
    const [openDropdown, setOpenDropdown] = useState(null);
    const [formData, setFormData] = useState({
        sector: "",
        category: "",
        companyName: "",
        country: "",
        contactPerson: "",
        email: "",
        question: "",
    });

    // Scroll to top on component mount
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
    }, []);

    const sectors = [
        "Industrial Facilities",
        "Manufacturing Plants",
        "Power Generation",
        "Chemical Processing",
        "Mining Operations",
        "Waste Management",
        "Water Treatment",
        "Pharmaceutical",
        "Food & Beverage Industry",
        "Automotive Industry",
        "Textile Industry",
        "Construction Sites",
        "Agricultural Operations",
        "Research Institutions",
    ];

    const categories = [
        "Air Quality Monitoring",
        "Water Quality Testing",
        "Soil Analysis",
        "Emission Testing",
        "Effluent Analysis",
        "Noise Assessment",
        "Environmental Impact Assessment",
    ];

    const handleFormChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log("Form submitted:", formData);
        alert("Thank you for your inquiry! We will contact you soon.");
        setFormData({
            sector: "",
            category: "",
            companyName: "",
            country: "",
            contactPerson: "",
            email: "",
            question: "",
        });
    };

    const services = {
        testing: { title: "Testing Services", items: ["Agro-Testing", "Building Materials", "Environmental Testing"] },
        consulting: { title: "Consulting Services", items: ["Geotechnical", "Environmental"] },
        software: { title: "Software Services", items: ["AI Implementation"] },
    };

    return (
        <div className="min-h-screen bg-background font-poppins">
            <Helmet>
                <title>Environmental Testing Details | Ziksir</title>
                <meta
                    name="description"
                    content="Comprehensive environmental testing details including air quality, water analysis, soil testing, and industrial monitoring services."
                />
            </Helmet>

            <Navbar className="sticky top-0 z-50 border-b border-border/40 bg-background/95 backdrop-blur-md">
                <NavBody>
                    <NavbarLogo>
                        <Logo onClick={() => navigate("/")} />
                    </NavbarLogo>
                    <div className="hidden lg:flex flex-1 items-center justify-center">
                        {Object.entries(services).map(([key, service]) => (
                            <div key={key} className="relative group" onMouseEnter={() => setOpenDropdown(key)} onMouseLeave={() => setOpenDropdown(null)}>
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

            {/* Enhanced Hero Section */}
            <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-emerald-50 to-teal-100 overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: 35,
                                    x: 30,
                                    duration: 7.5,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                });
                            }
                        }}
                        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-green-300/35 to-emerald-300/35 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: -30,
                                    x: -25,
                                    duration: 9,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                    delay: 2.5,
                                });
                            }
                        }}
                        className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-300/40 to-cyan-300/40 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: 20,
                                    x: 15,
                                    duration: 8.5,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                    delay: 1,
                                });
                            }
                        }}
                        className="absolute top-1/3 left-1/3 w-72 h-72 bg-gradient-to-br from-blue-300/30 to-green-300/30 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                </div>

                {/* Floating Environmental Elements */}
                <div className="absolute top-20 left-10 opacity-15 pointer-events-none">
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: -20,
                                    rotation: 10,
                                    duration: 5,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                });
                            }
                        }}
                        className="text-7xl"
                    >
                        💧
                    </div>
                </div>
                <div className="absolute top-40 right-20 opacity-15 pointer-events-none">
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: 15,
                                    rotation: -8,
                                    duration: 6,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                    delay: 1.5,
                                });
                            }
                        }}
                        className="text-6xl"
                    >
                        🌿
                    </div>
                </div>
                <div className="absolute bottom-40 left-1/4 opacity-15 pointer-events-none">
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: -12,
                                    rotation: 12,
                                    duration: 7,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                    delay: 0.5,
                                });
                            }
                        }}
                        className="text-8xl"
                    >
                        🌱
                    </div>
                </div>
                <div className="absolute top-1/2 right-1/4 opacity-15 pointer-events-none">
                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.to(el, {
                                    y: 18,
                                    rotation: -15,
                                    duration: 5.5,
                                    ease: "sine.inOut",
                                    repeat: -1,
                                    yoyo: true,
                                    delay: 2,
                                });
                            }
                        }}
                        className="text-6xl"
                    >
                        🌬️
                    </div>
                </div>

                <div className="max-w-5xl mx-auto relative z-10">
                    <button onClick={() => navigate("/testing/environmental-testing")}
                        ref={(el) => {
                            if (el) {
                                gsap.fromTo(
                                    el,
                                    { opacity: 0, x: -20 },
                                    { opacity: 1, x: 0, duration: 0.6, ease: "power2.out" }
                                );
                            }
                        }}
                        className="mb-8 text-primary hover:text-primary/80 transition flex items-center gap-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
                        </svg>
                        Back to Environmental Testing
                    </button>

                    <div
                        ref={(el) => {
                            if (el) {
                                gsap.fromTo(
                                    el,
                                    { opacity: 0, y: 40 },
                                    { opacity: 1, y: 0, duration: 0.9, ease: "power2.out", delay: 0.2 }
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
                                Environmental Testing Details
                            </h1>
                        </div>

                        <div className="space-y-6 text-foreground leading-relaxed">
                            {/* Short Crisp Introduction */}
                            <section>
                                <h2 className="text-3xl font-bold text-foreground mb-4">R&D-Driven Environmental Excellence</h2>
                                <p className="text-lg text-muted-foreground">
                                    At Ziksir, environmental stewardship meets cutting-edge science. Our testing services deliver actionable insights through advanced R&D methodologies, supporting sustainable development and regulatory compliance.
                                </p>
                            </section>

                            {/* Testing Domains - Crisp Overview */}
                            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-6 border-l-4 border-blue-500">
                                    <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                                        🌫️ Air Quality Analysis
                                    </h3>
                                    <p className="text-muted-foreground mb-3 text-sm">
                                        Real-time monitoring of PM₂.₅, PM₁₀, SO₂, NO₂, VOCs, and GHGs using advanced spectroscopic techniques.
                                    </p>
                                    <ul className="space-y-1 text-sm text-foreground">
                                        <li>✓ Atmospheric dispersion modeling</li>
                                        <li>✓ Climate impact studies</li>
                                        <li>✓ Sensor validation research</li>
                                    </ul>
                                </div>

                                <div className="bg-gradient-to-br from-teal-50 to-blue-50 rounded-xl p-6 border-l-4 border-teal-500">
                                    <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                                        💧 Water Quality Testing
                                    </h3>
                                    <p className="text-muted-foreground mb-3 text-sm">
                                        Comprehensive physico-chemical and microbiological analysis of water sources and industrial effluents.
                                    </p>
                                    <ul className="space-y-1 text-sm text-foreground">
                                        <li>✓ pH, TDS, BOD, COD analysis</li>
                                        <li>✓ Heavy metal detection</li>
                                        <li>✓ Treatment technology validation</li>
                                    </ul>
                                </div>

                                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border-l-4 border-amber-500">
                                    <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                                        🌱 Soil & Sediment Analysis
                                    </h3>
                                    <p className="text-muted-foreground mb-3 text-sm">
                                        Multi-element contamination assessment and fertility evaluation for agricultural and industrial applications.
                                    </p>
                                    <ul className="space-y-1 text-sm text-foreground">
                                        <li>✓ Heavy metal screening</li>
                                        <li>✓ Organic pollutant analysis</li>
                                        <li>✓ Ecotoxicological risk assessment</li>
                                    </ul>
                                </div>

                                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border-l-4 border-orange-500">
                                    <h3 className="text-xl font-bold text-foreground mb-3 flex items-center gap-2">
                                        🏭 Industrial Emissions
                                    </h3>
                                    <p className="text-muted-foreground mb-3 text-sm">
                                        Stack emission testing and ambient impact studies to optimize pollution control technologies.
                                    </p>
                                    <ul className="space-y-1 text-sm text-foreground">
                                        <li>✓ Source identification</li>
                                        <li>✓ Control efficiency assessment</li>
                                        <li>✓ Compliance monitoring</li>
                                    </ul>
                                </div>
                            </section>

                            {/* R&D Methodologies */}
                            <section>
                                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Scientific Foundation</h3>
                                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg p-6">
                                    <p className="text-foreground mb-3">
                                        Our testing protocols are grounded in <strong>ISO/IEC 17025 accreditation</strong>, EPA, APHA, and ASTM methodologies, ensuring measurement traceability and reproducibility.
                                    </p>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                                        <div className="text-center">
                                            <div className="text-3xl mb-2">🔬</div>
                                            <p className="font-semibold text-sm">Advanced Analytics</p>
                                            <p className="text-xs text-muted-foreground">ICP-MS, GC-MS, HPLC</p>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl mb-2">📊</div>
                                            <p className="font-semibold text-sm">Data Modeling</p>
                                            <p className="text-xs text-muted-foreground">Predictive & Statistical</p>
                                        </div>
                                        <div className="text-center">
                                            <div className="text-3xl mb-2">✅</div>
                                            <p className="font-semibold text-sm">QA/QC Protocols</p>
                                            <p className="text-xs text-muted-foreground">Certified References</p>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* EIA & Risk Assessment */}
                            <section>
                                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">Environmental Impact Assessment Support</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="bg-violet-50 rounded-lg p-4 border-l-4 border-violet-600">
                                        <p className="font-semibold text-foreground mb-2">📋 Baseline Studies</p>
                                        <p className="text-sm text-muted-foreground">Comprehensive environmental characterization for development projects</p>
                                    </div>
                                    <div className="bg-purple-50 rounded-lg p-4 border-l-4border-purple-600">
                                        <p className="font-semibold text-foreground mb-2">🔮 Predictive Modeling</p>
                                        <p className="text-sm text-muted-foreground">Dispersion modeling for air and water pollutant transport</p>
                                    </div>
                                    <div className="bg-indigo-50 rounded-lg p-4 border-l-4 border-indigo-600">
                                        <p className="font-semibold text-foreground mb-2">⚠️ Risk Assessment</p>
                                        <p className="text-sm text-muted-foreground">Human health and ecological risk evaluation</p>
                                    </div>
                                    <div className="bg-pink-50 rounded-lg p-4 border-l-4 border-pink-600">
                                        <p className="font-semibold text-foreground mb-2">🌿 Sustainability Planning</p>
                                        <p className="text-sm text-muted-foreground">Climate adaptation and sustainable development strategies</p>
                                    </div>
                                </div>
                            </section>

                            {/* Innovation Highlights */}
                            <section>
                                <h3 className="text-2xl font-bold text-foreground mt-8 mb-4">R&D Innovation</h3>
                                <div className="bg-gradient-to-r from-cyan-50 to-blue-50 rounded-lg p-6 border-l-4 border-cyan-600">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Novel biosensor development</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Emerging pollutant detection</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Climate change impact studies</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Green technology validation</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Environmental forensics research</span>
                                        </div>
                                        <div className="flex items-start gap-2">
                                            <span className="text-cyan-600 text-lg">▸</span>
                                            <span>Academic-industrial collaboration</span>
                                        </div>
                                    </div>
                                </div>
                            </section>

                            {/* Why Choose Ziksir */}
                            <section className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-600 rounded-lg p-6 mt-8">
                                <h3 className="text-2xl font-bold text-foreground mb-4">Why Partner with Ziksir?</h3>
                                <ul className="space-y-2 text-foreground text-sm">
                                    <li className="flex gap-2">
                                        <span className="text-green-600 font-bold">✓</span>
                                        <span><strong>PhD-led research teams</strong> with deep domain expertise</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-600 font-bold">✓</span>
                                        <span><strong>State-of-the-art instrumentation</strong> for precise analysis</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-600 font-bold">✓</span>
                                        <span><strong>End-to-end solutions</strong> from sampling to remediation</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-600 font-bold">✓</span>
                                        <span><strong>Regulatory expertise</strong> ensuring compliance</span>
                                    </li>
                                    <li className="flex gap-2">
                                        <span className="text-green-600 font-bold">✓</span>
                                        <span><strong>Rapid turnaround</strong> without compromising quality</span>
                                    </li>
                                </ul>
                            </section>
                        </div>

                        <button
                            onClick={() => navigate("/auth")}
                            className="w-full mt-8 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
                        >
                            Get Started with Environmental Testing
                        </button>
                    </div>
                </div>
            </section>

            {/* Sector & Category Selection */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-green-50">
                <div className="max-w-7xl mx-auto">
                    <h2
                        ref={(el) => {
                            if (el) {
                                gsap.fromTo(
                                    el,
                                    { opacity: 0, y: 30 },
                                    {
                                        opacity: 1,
                                        y: 0,
                                        duration: 0.8,
                                        ease: "power2.out",
                                        scrollTrigger: {
                                            trigger: el,
                                            start: "top 80%",
                                        },
                                    }
                                );
                            }
                        }}
                        className="text-3xl sm:text-4xl font-bold text-center text-foreground mb-12"
                    >
                        Choose your industry sector or testing category
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-white rounded-xl p-8 border border-border shadow-lg hover:shadow-xl transition-shadow">
                            <h3 className="text-xl sm:text-2xl font-bold text-green-600 mb-6">INDUSTRY SECTORS</h3>
                            <ul className="space-y-3">
                                {sectors.map((sector, idx) => (
                                    <li key={idx}>
                                        <button
                                            onClick={() => setFormData(prev => ({ ...prev, sector }))}
                                            className={`text-left font-medium transition ${formData.sector === sector
                                                ? "text-primary font-bold"
                                                : "text-foreground hover:text-primary"
                                                }`}
                                        >
                                            {sector}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="bg-white rounded-xl p-8 border border-border shadow-lg hover:shadow-xl transition-shadow">
                            <h3 className="text-xl sm:text-2xl font-bold text-emerald-600 mb-6">TESTING CATEGORIES</h3>
                            <ul className="space-y-3">
                                {categories.map((category, idx) => (
                                    <li key={idx}>
                                        <button
                                            onClick={() => setFormData(prev => ({ ...prev, category }))}
                                            className={`text-left font-medium transition ${formData.category === category
                                                ? "text-primary font-bold"
                                                : "text-foreground hover:text-primary"
                                                }`}
                                        >
                                            {category}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            {/* Have a Question? Contact Form */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-green-50 via-white to-emerald-50">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex flex-col items-center">
                            <div className="text-6xl mb-4" role="img" aria-label="Message">💬</div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center">Have a Question or Need Clarification?</h2>
                            <p className="text-center text-muted-foreground mt-3 max-w-2xl text-lg">Connect with our environmental scientists and technical experts. We're here to provide comprehensive guidance for your environmental testing and compliance needs.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-green-200/50 shadow-2xl">
                        <div>
                            <label className="block text-sm font-semibold text-green-700 mb-3">
                                Company name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleFormChange}
                                placeholder="Enter your company name"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition bg-background"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-green-700 mb-3">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="country"
                                value={formData.country}
                                onChange={handleFormChange}
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition bg-background"
                            >
                                <option value="">Select your country</option>
                                <option value="India">India</option>
                                <option value="United States">United States</option>
                                <option value="United Kingdom">United Kingdom</option>
                                <option value="Canada">Canada</option>
                                <option value="Australia">Australia</option>
                                <option value="Germany">Germany</option>
                                <option value="France">France</option>
                                <option value="Netherlands">Netherlands</option>
                                <option value="Brazil">Brazil</option>
                                <option value="China">China</option>
                                <option value="Japan">Japan</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="border-t border-border pt-8">
                            <h3 className="text-lg font-semibold text-foreground mb-6">Contact info</h3>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-green-700 mb-3">
                                    Contact person <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="contactPerson"
                                    value={formData.contactPerson}
                                    onChange={handleFormChange}
                                    placeholder="Your name"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition bg-background"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-green-700 mb-3">
                                    Email address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleFormChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition bg-background"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-green-700 mb-3">
                                Question <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="question"
                                value={formData.question}
                                onChange={handleFormChange}
                                placeholder="Tell us about your environmental testing requirements..."
                                required
                                rows="6"
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-green-600 focus:ring-2 focus:ring-green-600/10 transition bg-background resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-lg hover:from-green-700 hover:to-emerald-700 transition font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
                        >
                            Submit Your Question
                        </button>
                    </form>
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

export default EnvironmentalTestingDetailed;
