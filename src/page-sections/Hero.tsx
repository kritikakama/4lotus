import {
  FaArrowRight,
  FaCheckCircle,
  FaTrophy,
  FaBuilding,
} from "react-icons/fa";
import heroimg from "../assets/hero.jpg";
import Button from "../components/Button";
import Stat from "../components/Stats";
import { useEffect } from "react";
export default function Hero() {
  useEffect(() => {
    console.log("kritika's project");
  }, []);

  return (
    <section className="relative pt-10 bg-gradient-to-br from-cyan-50 via-white to-purple-50 min-h-screen overflow-hidden">
      <div className="absolute inset-0">
        {[
          "bg-cyan-200 mix-blend-multiply filter blur-xl opacity-60 animate-pulse",
          "bg-purple-200 mix-blend-multiply filter blur-xl opacity-60 animate-pulse delay-1000",
          "bg-orange-200 mix-blend-multiply filter blur-xl opacity-60 animate-pulse delay-2000",
          "bg-pink-200 mix-blend-multiply filter blur-xl opacity-50 animate-pulse delay-3000",
        ].map((classes, idx) => (
          <div
            key={idx}
            className={`absolute w-32 h-32 sm:w-48 sm:h-48 md:w-72 md:h-72 rounded-full ${classes} ${
              idx === 0
                ? "top-10 left-5 sm:top-20 sm:left-10"
                : idx === 1
                  ? "top-20 right-5 sm:top-40 sm:right-10"
                  : idx === 2
                    ? "-bottom-4 left-10 sm:-bottom-8 sm:left-20"
                    : "top-1/2 right-1/4 sm:right-1/3"
            }`}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Headline & CTA */}
          <div className="space-y-8 lg:pr-8">
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-center lg:text-left">
              <span className="block text-gray-900">Financial Solutions</span>
              <span className="block text-gray-900">to Advance Your</span>
              <span className="block bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                Business
              </span>
            </h1>
            <p className="max-w-xl text-gray-600 text-base sm:text-lg lg:text-xl text-center lg:text-left">
              Since 2011, 4Lotus has been providing comprehensive finance,
              accounting, tax, technology, and educational services to help
              businesses and institutions thrive.
            </p>

            <div className="flex justify-center lg:justify-start px-3">
              <Button
                onClick={() => (window.location.href = "/contactus")}
                className="flex items-center px-6 py-4 text-sm sm:text-base rounded-xl"
                btncolor="orange"
                btnhover="orange"
                btntextcol="light"
                rounded="lg"
              >
                Contact Us
                <FaArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-purple-100">
              <Stat
                icon={<FaTrophy className="w-6 h-6 text-orange-500" />}
                value="12+"
                label="Years Experience"
              />
              <Stat
                icon={<FaBuilding className="w-6 h-6 text-pink-500" />}
                value="3"
                label="Business Verticals"
              />
            </div>
          </div>

          {/* Right: Image & Overlays */}
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-xl sm:shadow-2xl bg-gradient-to-br from-cyan-100 to-purple-200">
            <div className="h-[300px] sm:h-[400px] md:h-[500px] lg:h-[600px] bg-gradient-to-br from-cyan-50 via-purple-50 to-pink-50 flex items-center justify-center">
              <div className="text-center">
                <img
                  src={heroimg}
                  alt="Hero Image"
                  className="h-[60%] max-w-full object-contain"
                />
              </div>
            </div>

            {/* Floating Indicator */}
            <div className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg p-4 transform rotate-3 hover:rotate-0 transition-transform">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse" />
                <FaCheckCircle className="w-5 h-5 text-green-500" />
              </div>
            </div>

            {/* Decorative Bounces */}
            <div className="absolute top-5 -left-4 w-20 h-20 bg-orange-300 rounded-full opacity-60 animate-bounce" />
            <div className="absolute bottom-10 -right-8 w-16 h-16 bg-pink-300 rounded-full opacity-60 animate-bounce delay-1000" />
          </div>
        </div>
      </div>

      {/* Bottom Wave SVG */}
      <div className="absolute bottom-0 w-full overflow-hidden leading-none">
        <svg
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-20"
        >
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="white"
            fillOpacity="0.1"
          />
        </svg>
      </div>
    </section>
  );
}
