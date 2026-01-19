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

const WaterTestingDetails = () => {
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
        "Municipal Water Supply",
        "Industrial Water Treatment",
        "Agricultural Irrigation",
        "Residential Communities",
        "Food & Beverage Industry",
        "Pharmaceutical Manufacturing",
        "Aquaculture & Fisheries",
        "Water Treatment Plants",
    ];

    const categories = [
        "Drinking Water Quality",
        "Groundwater & Borewell",
        "Surface Water Testing",
        "Wastewater & Effluent",
        "Irrigation Water",
        "Microbiological Testing",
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
                <title>Water Testing Details | Ziksir</title>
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
            <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-100 overflow-hidden">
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
                        className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-300/35 to-cyan-300/35 rounded-full mix-blend-multiply filter blur-3xl"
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
                        className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-br from-teal-300/40 to-blue-300/40 rounded-full mix-blend-multiply filter blur-3xl"
                    />
                </div>

                <div className="max-w-4xl mx-auto relative z-10">
                    <button onClick={() => navigate("/testing/water")}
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
                        Back to Water Testing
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
                        className="bg-white/90 backdrop-blur-md rounded-2xl border border-blue-200/50 shadow-2xl p-8 sm:p-12"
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
                                💧
                            </span>
                            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent">
                                Water Testing Details
                            </h1>
                        </div>

                        <div className="space-y-6 text-foreground leading-relaxed">
                            <h2 className="text-3xl font-bold text-foreground mb-6">Our Commitment to Water Quality & Sustainability Excellence</h2>

                            <p className="text-lg text-muted-foreground">
                                At Ziksir, we recognize that water is a critical resource underpinning human health, agricultural productivity, and industrial development. Increasing pollution, over-extraction, and climate variability demand precise and evidence-based water quality assessment. We are committed to delivering scientifically robust testing solutions that support sustainable water use and environmental stewardship.
                            </p>

                            <p className="text-lg text-muted-foreground">
                                Our research-driven methodologies empower stakeholders to identify contamination risks, comply with regulatory standards, and implement corrective measures with confidence.
                            </p>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Advanced Testing Capabilities</h3>
                            <p className="text-lg text-muted-foreground">
                                Our comprehensive water testing services leverage state-of-the-art laboratory infrastructure, standardized protocols, and domain expertise to deliver accurate and actionable results. We specialize in:
                            </p>
                            <ul className="space-y-3 text-foreground">
                                <li className="flex gap-3">
                                    <span className="text-blue-600 font-bold text-xl">▸</span>
                                    <span><strong>Physico-Chemical Water Analysis:</strong> Comprehensive evaluation of pH, turbidity, total dissolved solids (TDS), hardness, alkalinity, conductivity, chlorides, sulphates, nitrates, fluorides, and heavy metals to assess water quality and usability.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-blue-600 font-bold text-xl">▸</span>
                                    <span><strong>Microbiological Analysis:</strong> Detection and enumeration of pathogenic and indicator microorganisms including total coliforms, fecal coliforms, E. coli, and other bacteria to ensure water safety for drinking and domestic use.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-blue-600 font-bold text-xl">▸</span>
                                    <span><strong>Industrial & Environmental Water Testing:</strong> Assessment of effluents and wastewater for biochemical oxygen demand (BOD), chemical oxygen demand (COD), oil & grease, toxic substances, and pollutants to support environmental compliance and responsible discharge.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-blue-600 font-bold text-xl">▸</span>
                                    <span><strong>Irrigation Water Quality Assessment:</strong> Analysis of salinity, sodium adsorption ratio (SAR), residual sodium carbonate (RSC), and nutrient content to determine suitability for agricultural irrigation and long-term soil health.</span>
                                </li>
                                <li className="flex gap-3">
                                    <span className="text-blue-600 font-bold text-xl">▸</span>
                                    <span><strong>Regulatory & Standards-Based Testing:</strong> Water quality evaluation aligned with national and international standards such as IS 10500, CPCB, WHO, and other applicable guidelines.</span>
                                </li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Comprehensive Water Quality Parameters</h3>
                            <p className="text-lg text-muted-foreground">
                                Our testing portfolio covers a wide range of critical water quality parameters to ensure complete assessment:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Physical parameters: Color, odor, temperature, turbidity, and total suspended solids</li>
                                <li>• Chemical analysis: pH, dissolved oxygen, total alkalinity, and hardness</li>
                                <li>• Nutrient assessment: Nitrate, nitrite, ammonia, and phosphate levels</li>
                                <li>• Heavy metal screening: Lead, arsenic, mercury, cadmium, chromium, and iron</li>
                                <li>• Organic contaminants: Pesticide residues, petroleum hydrocarbons, and volatile organic compounds</li>
                                <li>• Disinfection byproducts: Chlorine residuals, trihalomethanes, and haloacetic acids</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Industry-Specific Solutions</h3>
                            <p className="text-lg text-muted-foreground">
                                We provide tailored water testing solutions across diverse sectors:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Municipal water supply monitoring and compliance verification</li>
                                <li>• Industrial process water quality optimization</li>
                                <li>• Pharmaceutical-grade water validation and USP compliance</li>
                                <li>• Food and beverage industry water safety assurance</li>
                                <li>• Swimming pool and recreational water testing</li>
                                <li>• Aquaculture water quality monitoring</li>
                                <li>• Cooling tower and boiler water analysis</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Driving Informed Water Management</h3>
                            <p className="text-lg text-muted-foreground">
                                Through precise analytics and expert interpretation, Ziksir's water testing services help organizations, farmers, and communities make data-driven decisions that enhance water safety, protect ecosystems, and promote sustainable development. Our comprehensive reports include:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Detailed laboratory results with comparison to regulatory standards</li>
                                <li>• Risk assessment and contamination source identification</li>
                                <li>• Treatment recommendations and corrective action plans</li>
                                <li>• Long-term water quality trend analysis</li>
                                <li>• Compliance certification and regulatory documentation support</li>
                            </ul>

                            <h3 className="text-2xl font-bold text-foreground mt-8">Quality Assurance & Accreditation</h3>
                            <p className="text-lg text-muted-foreground">
                                Our laboratory operates under NABL (National Accreditation Board for Testing and Calibration Laboratories) accreditation as per ISO/IEC 17025:2017, ensuring the highest standards of analytical accuracy and international recognition. We maintain rigorous quality control through:
                            </p>
                            <ul className="space-y-2 text-foreground ml-4 text-base">
                                <li>• Regular calibration and validation of analytical instruments</li>
                                <li>• Participation in proficiency testing programs</li>
                                <li>• Standard operating procedures aligned with international methods</li>
                                <li>• Trained and certified laboratory personnel</li>
                                <li>• Chain of custody protocols for sample integrity</li>
                            </ul>

                            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-l-4 border-blue-600 rounded-lg p-6 mt-8">
                                <h4 className="font-bold text-xl text-foreground mb-3">Why Partner with Ziksir for Water Testing?</h4>
                                <ul className="space-y-2 text-foreground text-base">
                                    <li>✓ <strong>Comprehensive Analysis:</strong> Multi-parameter testing with advanced analytical equipment</li>
                                    <li>✓ <strong>Regulatory Expertise:</strong> Deep understanding of water quality standards and compliance requirements</li>
                                    <li>✓ <strong>Rapid Turnaround:</strong> Timely reporting to support critical decision-making</li>
                                    <li>✓ <strong>Expert Consultation:</strong> Professional guidance on water treatment and remediation strategies</li>
                                </ul>
                            </div>
                        </div>

                        <div className="bg-blue-50 rounded-lg p-6 mt-8 mb-8">
                            <h3 className="font-semibold text-foreground mb-2">Protect Your Water Resources</h3>
                            <p className="text-muted-foreground mb-4">
                                Contact us today to learn how our water testing services can help you ensure safe, compliant, and sustainable water quality for your organization or community.
                            </p>
                        </div>

                        <button
                            onClick={() => navigate("/auth")}
                            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
                        >
                            Get Started with Water Testing
                        </button>
                    </div>
                </div>
            </section>

            {/* Sector & Category Selection */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-blue-50">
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
                            <h3 className="text-xl sm:text-2xl font-bold text-blue-600 mb-6">SECTORS</h3>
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
                            <h3 className="text-xl sm:text-2xl font-bold text-cyan-600 mb-6">CATEGORY</h3>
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
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
                <div className="max-w-4xl mx-auto">
                    <div className="flex items-center justify-center mb-12">
                        <div className="flex flex-col items-center">
                            <div className="text-6xl mb-4" role="img" aria-label="Message">💬</div>
                            <h2 className="text-3xl sm:text-4xl font-bold text-foreground text-center">Have a Question or Need Clarification?</h2>
                            <p className="text-center text-muted-foreground mt-3 max-w-2xl text-lg">Connect with our water quality experts below. We're here to provide technical guidance and personalized solutions for your water testing needs.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-8 bg-white/90 backdrop-blur-md rounded-2xl p-8 sm:p-12 border border-blue-200/50 shadow-2xl">
                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-3">
                                Company name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                name="companyName"
                                value={formData.companyName}
                                onChange={handleFormChange}
                                placeholder="Enter your company name"
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition bg-background"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-3">
                                Country <span className="text-red-500">*</span>
                            </label>
                            <select
                                name="country"
                                value={formData.country}
                                onChange={handleFormChange}
                                required
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition bg-background"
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
                                <label className="block text-sm font-semibold text-blue-700 mb-3">
                                    Contact person <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    name="contactPerson"
                                    value={formData.contactPerson}
                                    onChange={handleFormChange}
                                    placeholder="Your name"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition bg-background"
                                />
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-blue-700 mb-3">
                                    Email address <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleFormChange}
                                    placeholder="your.email@example.com"
                                    required
                                    className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition bg-background"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-blue-700 mb-3">
                                Question <span className="text-red-500">*</span>
                            </label>
                            <textarea
                                name="question"
                                value={formData.question}
                                onChange={handleFormChange}
                                placeholder="Tell us about your inquiry..."
                                required
                                rows="6"
                                className="w-full px-4 py-3 border border-border rounded-lg focus:outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-600/10 transition bg-background resize-none"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 text-white rounded-lg hover:from-blue-700 hover:to-cyan-700 transition font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-[1.02] duration-200"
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

export default WaterTestingDetails;
