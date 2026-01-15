import React, { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { Utensils } from "lucide-react";

export default function FoodTesting() {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, []);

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
          {/* Hero Section */}
          <div className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-600 p-4 rounded-2xl shadow-lg">
                <Utensils className="w-12 h-12 text-white" />
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold text-gray-800">
                Food-Testing
              </h1>
            </div>

            <div className="space-y-6 text-gray-600 text-lg leading-relaxed">
              <p>
                Ziksir is committed to promoting healthy, safe and sustainable food production. As an
                independent partner, we help the food industry ensure quality, safety, and compliance
                with regulatory standards.
              </p>

              <p>
                Our food-testing services and quality assurance tools guide food producers towards
                best practices, creating positive health and environmental impact.
              </p>

              <p className="mt-6">
                For more information about our services,{" "}
                <button
                  onClick={() => navigate("/testing/food-testing-details")}
                  className="text-blue-600 font-semibold underline hover:text-blue-800 transition-colors"
                >
                  click here
                </button>
              </p>
            </div>
          </div>

          {/* Services and Benefits Grid */}
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            {/* Our Services Include */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Our Services include:
              </h2>
              <div className="space-y-4">
                {[
                  "Microbiological Testing & Analysis",
                  "Nutritional Content Assessment",
                  "Pesticide Residue Testing",
                  "Heavy Metal Detection",
                  "Allergen Analysis",
                  "Shelf-life Studies",
                ].map((service, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700 text-lg">{service}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Benefits */}
            <div>
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Benefits:</h2>
              <div className="space-y-4">
                {[
                  "Food Safety Compliance",
                  "Quality Assurance",
                  "Consumer Protection",
                  "Market Access",
                  "Expert Consultation",
                  "Regulatory Support",
                ].map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="mt-1">
                      <svg
                        className="w-5 h-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <p className="text-gray-700 text-lg">{benefit}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="bg-gray-100 rounded-2xl p-8 sm:p-12 mb-12">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">Contact Us</h2>
            <p className="text-gray-600 text-lg mb-8">
              Ready to get your food products tested? Contact our team for more information.
            </p>

            <Button
              onClick={() => navigate("/auth")}
              size="lg"
              className="w-full bg-gray-900 hover:bg-gray-800 text-white font-semibold px-12 py-6 text-lg rounded-xl transition-all duration-300"
            >
              Request Testing
            </Button>
          </div>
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
