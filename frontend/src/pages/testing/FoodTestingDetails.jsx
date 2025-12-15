import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useNavigate } from "react-router-dom";
import { Utensils, ArrowLeft, CheckCircle2 } from "lucide-react";

export default function FoodTestingDetails() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    companyName: "",
    country: "",
    email: "",
    phone: "",
    message: "",
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-violet-100 font-poppins">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm border-b border-border z-50">
        <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => navigate("/")}
            className="ml-2 sm:ml-4 font-sans text-2xl sm:text-3xl md:text-4xl font-bold text-primary font-open-sans"
          >
            ziksir
          </button>
          <div className="flex items-center space-x-4 sm:space-x-8">
            <Button
              onClick={() => navigate("/search")}
              variant="ghost"
              size="sm"
              className="font-semibold text-sm sm:text-base"
            >
              Testing Services
            </Button>
            <Button
              onClick={() => navigate("/user/consultancy")}
              variant="ghost"
              size="sm"
              className="font-semibold text-sm sm:text-base"
            >
              Consulting Services
            </Button>
            <Button
              onClick={() => navigate("/services")}
              variant="ghost"
              size="sm"
              className="font-semibold text-sm sm:text-base"
            >
              Software Services
            </Button>
          </div>
        </nav>
      </header>

      {/* Main Content */}
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Back Button */}
          <button
            onClick={() => navigate("/testing/food-testing")}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-800 mb-8 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-lg font-medium">Back to Food-Testing</span>
          </button>

          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl shadow-lg">
                <Utensils className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">
                Food-Testing Details
              </h1>
            </div>
          </div>

          {/* Commitment Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Our Commitment to Sustainable Food Safety Excellence
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed">
              At Ziksir, we recognize that modern food production faces unprecedented challenges in
              balancing quality, safety and sustainability. We are committed to pioneering advanced
              testing methodologies and evidence-based solutions that empower food producers to make
              informed decisions about product safety, nutritional content, and consumer protection.
            </p>
          </section>

          {/* Advanced Testing Capabilities */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Advanced Testing Capabilities
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Our comprehensive food-testing services leverage cutting-edge laboratory technology
              to deliver accurate and reliable results. We specialize in:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                {
                  title: "Microbiological Analysis",
                  desc: "Pathogen detection, bacterial count, yeast & mold testing",
                },
                {
                  title: "Chemical Testing",
                  desc: "Pesticide residue, heavy metals, additives & preservatives",
                },
                {
                  title: "Nutritional Profiling",
                  desc: "Macro & micronutrient analysis, calorie content",
                },
                {
                  title: "Allergen Detection",
                  desc: "Identification of common allergens (gluten, dairy, nuts, etc.)",
                },
                {
                  title: "Shelf-life Studies",
                  desc: "Stability testing and expiration date validation",
                },
                {
                  title: "Authenticity Testing",
                  desc: "Product origin verification and adulteration detection",
                },
              ].map((item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-semibold text-lg text-gray-800 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Data-Driven Decision Support */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Data-Driven Decision Support Platform
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Beyond laboratory analysis, our proprietary decision support system integrates test data,
              regulatory guidelines, and industry best practices to generate actionable recommendations:
            </p>
            <div className="bg-white rounded-xl shadow-md p-8">
              <ul className="space-y-4">
                {[
                  "Quality control optimization with real-time monitoring",
                  "Compliance tracking for FSSAI, FDA, and international standards",
                  "Risk assessment and mitigation strategies",
                  "Batch-to-batch consistency analysis",
                  "Traceability and documentation for audit purposes",
                  "Nutritional labeling guidance and claim verification",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Sustainability Section */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Sustainability & Impact Framework
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              Our food-testing methodology is built on principles of environmental stewardship and
              public health protection:
            </p>
            <div className="bg-white rounded-xl shadow-md p-8">
              <ul className="space-y-4">
                {[
                  "Reduction of food waste through precise shelf-life determination",
                  "Support for organic and sustainable farming practices",
                  "Environmental contaminant monitoring and reporting",
                  "Consumer safety through rigorous allergen and toxin screening",
                  "Promotion of transparent labeling and honest marketing",
                  "Collaboration with regulatory bodies for industry standards",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-lg">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Food Industries */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Food Industries We Serve
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  category: "Baby Food",
                  description: "Complete testing for infant nutrition and safety",
                },
                {
                  category: "Fats and Oils",
                  description: "Quality and authenticity testing for lipids",
                },
                {
                  category: "Fruits and Vegetables",
                  description: "Fresh, frozen, and processed produce testing",
                },
                {
                  category: "Grains and Grain Products",
                  description: "Cereals, flour, and grain-based foods",
                },
                {
                  category: "Meat and Meat Products",
                  description: "Fresh, processed, and packaged meat testing",
                },
                {
                  category: "Nuts and Dried Fruits",
                  description: "Quality and contaminant testing",
                },
                {
                  category: "Dairy Products",
                  description: "Milk, cheese, yogurt, and dairy derivatives",
                },
                {
                  category: "Seafood",
                  description: "Fish, shellfish, and aquaculture products",
                },
                {
                  category: "Beverages",
                  description: "Soft drinks, juices, water, and alcoholic beverages",
                },
              ].map((sector, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-violet-50 rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow"
                >
                  <h3 className="font-bold text-xl text-gray-800 mb-2">
                    {sector.category}
                  </h3>
                  <p className="text-gray-600 text-sm">{sector.description}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Testing Services Categories */}
          <section className="mb-12">
            <h2 className="text-3xl font-bold text-blue-800 mb-6">
              Testing Services Categories
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "Allergen Testing",
                "Authenticity Testing",
                "Carbohydrates Analysis",
                "Dioxins and POPs",
                "Food Irradiation Detection",
                "GMO Testing",
                "Heavy Metals Analysis",
                "Meat Speciation",
                "Melamine Testing",
                "Microbiology Testing",
                "Molecular Biology (DNA/Protein)",
                "Mycotoxin Testing",
                "Nutritional Analysis",
                "Organic Contaminants",
                "Pesticide Residues",
                "Residual DNA Testing",
                "Veterinary Drug Residues",
                "Vitamins Analysis",
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                    <span className="text-gray-700 font-medium">{service}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* CTA Section */}
          <section className="mb-12">
            <div className="bg-gray-100 rounded-2xl p-8 sm:p-12">
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">
                Ready to Transform Your Food Safety Practice?
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Contact us today to learn how our food-testing services and decision support tools can help
                you achieve safer products, better quality, and a more sustainable future.
              </p>
              <Button
                onClick={() => navigate("/auth")}
                size="lg"
                className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold px-12 py-6 text-lg rounded-xl transition-all duration-300"
              >
                Get Started with Food Testing
              </Button>
            </div>
          </section>

          {/* Contact Form Section */}
          <section className="mb-12">
            <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-12">
              <h2 className="text-3xl font-bold text-blue-800 mb-4">
                Have a Question or Need Clarification?
              </h2>
              <p className="text-gray-600 text-lg mb-8">
                Connect with our food testing experts below. We're here to provide technical
                guidance and personalized solutions for your food safety needs.
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="companyName" className="text-base font-semibold">
                    Company name *
                  </Label>
                  <Input
                    id="companyName"
                    name="companyName"
                    placeholder="Enter your company name"
                    value={formData.companyName}
                    onChange={handleChange}
                    required
                    className="mt-2 h-12 text-base"
                  />
                </div>

                <div>
                  <Label htmlFor="country" className="text-base font-semibold">
                    Country *
                  </Label>
                  <select
                    id="country"
                    name="country"
                    value={formData.country}
                    onChange={handleChange}
                    required
                    className="mt-2 w-full h-12 px-3 rounded-md border border-input bg-background text-base"
                  >
                    <option value="">Select your country</option>
                    <option value="India">India</option>
                    <option value="USA">United States</option>
                    <option value="UK">United Kingdom</option>
                    <option value="Canada">Canada</option>
                    <option value="Australia">Australia</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email" className="text-base font-semibold">
                      Email *
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your.email@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="mt-2 h-12 text-base"
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone" className="text-base font-semibold">
                      Phone Number
                    </Label>
                    <Input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={formData.phone}
                      onChange={handleChange}
                      className="mt-2 h-12 text-base"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="message" className="text-base font-semibold">
                    Your Question or Requirements *
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Please describe your testing needs, food categories, or any specific concerns..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="mt-2 text-base"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full sm:w-auto bg-gray-900 hover:bg-gray-800 text-white font-semibold px-12 py-6 text-lg rounded-xl transition-all duration-300"
                >
                  Submit Inquiry
                </Button>
              </form>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-gray-400">
            © {new Date().getFullYear()} Ziksir. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
