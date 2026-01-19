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
    <button onClick={onClick} className="text-2xl sm:text-3xl font-bold text-primary font-open-sans">
        ziksir
    </button>
);

const GeophysicalWorksDetails = () => {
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
        "Infrastructure Development",
        "Mining & Resource Exploration",
        "Dam & Bridge Construction",
        "Groundwater Investigation",
        "Environmental Site Assessment",
        "Urban Planning & Development",
        "Archaeological Surveys",
        "Tunnel & Underground Projects",
    ];

    const categories = [
        "Electrical Resistivity",
        "Seismic Surveys",
        "Ground Penetrating Radar",
        "Magnetic & Gravity Studies",
        "Foundation Assessment",
        "Groundwater Mapping",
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

    const services = {
        testing: { title: "Testing Services", items: ["Agro-Testing", "Construction & Building Material Testing", "Geotechnical Works", "Geophysical Works", "Environmental Testing", "Water Testing", "Food Testing"] },
        consulting: { title: "Consulting Services", items: ["Geotechnical", "Environmental"] },
        software: { title: "Software Services", items: ["AI Implementation"] },
    };

    return (
        <div className="min-h-screen bg-background font-poppins">
            <Helmet>
                <title>Geophysical Works Details | Ziksir</title>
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

            {/* Enhanced Hero Section */}
            <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-orange-50 to-yellow-100 overflow-hidden">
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
                        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-amber-300/35 to-orange-300/35 rounded-full mix-blend-multiply filter blur-3xl"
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
                        className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-br from-yellow-300/40 to-amber-300/40 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <button onClick={() => navigate("/testing/geophysical-works")}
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
                        Back to Geophysical Works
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
                        className="bg-white/90 backdrop-blur-md rounded-2xl border border-amber-200/50 shadow-2xl p-8 sm:p-12"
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
                            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-amber-600 via-orange-600 to-yellow-600 bg-clip-text text-transparent">
                                Geophysical Works Details
                            </h1>
                        </div>

                        <div className="space-y-6 text-foreground leading-relaxed">
                            <h2 className="text-3xl font-bold text-foreground mb-6">Our Commitment to Subsurface Insight & Engineering Excellence</h2>

                            <p className="text-lg text-muted-foreground">
                                At Ziksir, we recognize that understanding subsurface conditions is fundamental to safe construction, sustainable resource management, and environmental protection. Unseen geological variations can significantly impact project feasibility, safety, and cost. Our geophysical investigations provide scientifically validated insights that reduce uncertainty and support informed planning.
                            </p>

                            <p className="text-lg text-muted-foreground">
                                We are committed to delivering data-driven, field-validated solutions that empower clients to make confident decisions across infrastructure, mining, water resources, and environmental applications.
                            </p>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Advanced Geophysical Capabilities</h3>
                            <p className="text-lg text-muted-foreground">
                                Our comprehensive geophysical works leverage modern instrumentation, advanced data processing software, and multidisciplinary expertise to deliver precise subsurface evaluations. We specialize in:
                            </p>
                            <ul className="space-y-3 text-foreground">
                                <li className="flex gap-3">
                                    <span className="text-amber-600 font-bold text-xl">▸</span>
                                    <span><strong>Electrical Resistivity & Imaging:</strong> Assessment of subsurface resistivity variations to identify soil strata, rock depth, fractures, cavities, and groundwater potential zones. Our multi-electrode systems provide high-resolution 2D and 3D imaging for complex geological settings.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-amber-600 font-bold text-xl">▸</span>
                                    <span><strong>Seismic Surveys:</strong> Measurement of seismic wave velocities to determine subsurface layering, bedrock depth, rippability, and foundation suitability for engineering projects. Both refraction and reflection methods employed for optimal depth penetration.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-amber-600 font-bold text-xl">▸</span>
                                    <span><strong>Ground Penetrating Radar (GPR):</strong> High-resolution imaging for shallow subsurface investigations, including detection of utilities, voids, buried objects, and structural anomalies. Ideal for archaeological surveys and concrete inspection.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-amber-600 font-bold text-xl">▸</span>
                                    <span><strong>Magnetic & Gravity Studies:</strong> Mapping subsurface geological structures, faults, and mineralized zones through variations in the Earth's magnetic and gravitational fields. Essential for mineral exploration and geological hazard assessment.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-amber-600 font-bold text-xl">▸</span>
                                    <span><strong>Engineering & Environmental Applications:</strong> Geophysical assessments supporting infrastructure development, slope stability analysis, site characterization, and environmental risk evaluation including contamination plume mapping.</span>
                                </li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Integrated Survey Methodologies</h3>
                            <p className="text-lg text-muted-foreground">
                                We understand that subsurface complexity often requires multi-method approaches. Our integrated survey strategies combine complementary techniques to resolve ambiguities and deliver comprehensive site characterization:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Combined electrical and seismic profiling for layered soil-rock interfaces</li>
                                <li>• GPR and resistivity fusion for utility detection and void identification</li>
                                <li>• Magnetic and electromagnetic coupling for mineral exploration</li>
                                <li>• Gravity and seismic integration for deep geological mapping</li>
                                <li>• Cross-validation protocols to ensure data reliability and interpretation confidence</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Industry-Specific Solutions</h3>
                            <p className="text-lg text-muted-foreground">
                                Our geophysical expertise serves diverse sectors with tailored investigation protocols:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• <strong>Infrastructure Development:</strong> Foundation design support, tunnel route optimization, and bridge pier placement</li>
                                <li>• <strong>Water Resources:</strong> Aquifer delineation, borewell site selection, and groundwater contamination assessment</li>
                                <li>• <strong>Mining & Exploration:</strong> Ore body mapping, geological fault detection, and resource volume estimation</li>
                                <li>• <strong>Environmental:</strong> Landfill characterization, contaminant plume tracking, and remediation monitoring</li>
                                <li>• <strong>Geotechnical:</strong> Bedrock profiling, soil stratification, and bearing capacity evaluation</li>
                                <li>• <strong>Archaeological:</strong> Non-invasive surveys for buried structures and historical site mapping</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Field Operations & Data Quality</h3>
                            <p className="text-lg text-muted-foreground">
                                Survey success depends on rigorous field protocols and quality control. Our operational standards include:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Pre-survey site reconnaissance and optimal survey line layout design</li>
                                <li>• Real-time data quality monitoring during acquisition</li>
                                <li>• Calibrated instrumentation with regular equipment validation</li>
                                <li>• GPS-referenced surveying for accurate spatial correlation</li>
                                <li>• Environmental noise mitigation strategies for urban and industrial sites</li>
                                <li>• Repeat measurements and statistical analysis for data consistency verification</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Enabling Sustainable & Safe Development</h3>
                            <p className="text-lg text-muted-foreground">
                                Through accurate data acquisition and expert interpretation, Ziksir's geophysical works support sustainable infrastructure planning, groundwater management, and environmental stewardship while minimizing project risks and uncertainties. Our approach emphasizes:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Early identification of geological hazards reducing construction delays</li>
                                <li>• Optimized foundation design based on actual subsurface conditions</li>
                                <li>• Resource conservation through precise targeting and reduced exploratory drilling</li>
                                <li>• Environmental protection via contamination detection and monitoring</li>
                                <li>• Cost efficiency through non-destructive investigation methods</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Technical Expertise & Accreditation</h3>
                            <p className="text-lg text-muted-foreground">
                                Our geophysical team comprises experienced geophysicists, geologists, and engineers with specialized training in field methods and data interpretation. We utilize industry-standard software including advanced inversion algorithms and 3D visualization tools. Our reports follow international best practices and are accepted by regulatory authorities and engineering consultants worldwide.
                            </p>

                            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-600 rounded-lg p-6 mt-8">
                                <h4 className="font-bold text-xl text-foreground mb-3">Why Partner with Ziksir for Geophysical Investigations?</h4>
                                <ul className="space-y-2 text-foreground text-base">
                                    <li>✓ <strong>Multi-Method Capability:</strong> Complete suite of geophysical techniques under one roof</li>
                                    <li>✓ <strong>Advanced Instrumentation:</strong> State-of-the-art equipment with high-resolution capabilities</li>
                                    <li>✓ <strong>Expert Interpretation:</strong> Experienced geophysicists providing actionable insights, not just raw data</li>
                                    <li>✓ <strong>Rapid Mobilization:</strong> Field-ready teams with nationwide project coverage</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-6 mt-8 mb-8">
                            <h3 className="font-semibold text-foreground mb-2">Illuminate Your Subsurface</h3>
                            <p className="text-muted-foreground mb-4">
                                Contact us today to learn how our geophysical investigation services can provide the subsurface insights you need for confident project planning and execution.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/auth")}
                            className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:from-amber-700 hover:to-orange-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
                        >
                            Get Started with Geophysical Surveys
                        </button>
                    </div>
                </div>
            </section>

            {/* Sector & Category Selection */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-amber-50">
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
                        Choose a sector or category.
                    </h2>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        <div className="bg-white rounded-xl p-8 border border-border shadow-lg hover:shadow-xl transition-shadow">
                            <h3 className="text-xl sm:text-2xl font-bold text-amber-600 mb-6">SECTORS</h3>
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
                            <h3 className="text-xl sm:text-2xl font-bold text-orange-600 mb-6">CATEGORY</h3>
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

            {/* Contact Form */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-amber-50 via-white to-orange-50">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex flex-col items-center">
                            <div className="text-6xl mb-4" role="img" aria-label="Message">💬</div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center">Have a Question or Need Clarification?</h2>
                            <p className="text-center text-muted-foreground mt-3 max-w-2xl text-lg">Connect with our geophysical experts below. We're here to provide technical guidance and personalized solutions for your subsurface investigation needs.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-amber-200/50 shadow-2xl">
                        <div>
                            <label className="block text-sm font-semibold text-amber-700 mb-3">
                                Company name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleFormChange}
                                placeholder="Enter your company name"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition bg-background"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-amber-700 mb-3">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="country"
                                value={formData.country}
                                onChange={handleFormChange}
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition bg-background"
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
                                <option value="Other">Other</option>
                            </select>
                        </div>

                        <div className="border-t border-border pt-8">
                            <h3 className="text-lg font-semibold text-foreground mb-6">Contact info</h3>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-amber-700 mb-3">
                                    Contact person <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="contactPerson"
                                    value={formData.contactPerson}
                                    onChange={handleFormChange}
                                    placeholder="Your name"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition bg-background"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-amber-700 mb-3">
                                    Email address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleFormChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition bg-background"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-amber-700 mb-3">
                                Question <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="question"
                                value={formData.question}
                                onChange={handleFormChange}
                                placeholder="Tell us about your inquiry..."
                                required
                                rows="6"
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10 transition bg-background resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 text-white rounded-lg hover:from-amber-700 hover:to-orange-700 transition font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
                        >
                            Submit Your Question
                        </button>
                    </form>
                </div>
            </section>

            <footer className="bg-navy py-8 sm:py-12 px-4">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                        <div>
                            <button onClick={() => navigate("/")} className="font-sans text-2xl sm:text-3xl font-bold text-accent mb-4 hover:text-accent/80 transition">
                                ziksir
                            </button>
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
                                    <a href="/#features" className="hover:text-accent transition-colors">
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Pricing
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        API
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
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
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Blog
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a href="/#contact" className="hover:text-accent transition-colors">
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
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Help Center
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Documentation
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
                                        Status
                                    </a>
                                </li>
                                <li>
                                    <a href="/#" className="hover:text-accent transition-colors">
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
};

export default GeophysicalWorksDetails;
