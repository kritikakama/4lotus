// src/components/Footer.tsx
import React from "react";
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaLinkedin,
  FaTwitter,
  FaFacebook,
  FaArrowRight,
} from "react-icons/fa";
import logo from "../assets/logo.png";

// Data arrays for DRY mapping
const quickLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/#about" },
  { name: "Services", href: "/#services" },
  { name: "Why Choose Us", href: "/#why-choose" },
  { name: "Contact", href: "/contactnow" },
];

const services = [
  "Finance & Accounting",
  "Business Solutions",
  "Hospitality Services",
];

const socialLinks = [
  {
    icon: <FaLinkedin />,
    href: "https://www.linkedin.com/company/4lotus/",
    label: "LinkedIn",
  },
  { icon: <FaTwitter />, href: "https://twitter.com/4lotus", label: "Twitter" },
  {
    icon: <FaFacebook />,
    href: "https://www.facebook.com/4lotus/",
    label: "Facebook",
  },
];

const contactItems = [
  {
    icon: <FaEnvelope />,
    href: "mailto:reachus@4lotus.com",
    text: "reachus@4lotus.com",
  },
  { icon: <FaPhone />, href: "tel:+918600534655", text: "+91 86005 34655" },
  { icon: <FaMapMarkerAlt />, href: null, text: "Pune, Maharashtra, India" },
];

export const Footer: React.FC = () => (
  <footer className="relative bg-blue-950 text-white overflow-hidden">
    {/* Background Pattern */}
    <div className="absolute inset-0 opacity-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
    </div>

    <div className="relative container mx-auto px-6 py-10">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Logo & Social */}
        <div className="flex flex-col items-center space-y-4">
          <img src={logo} alt="4Lotus Logo" className="h-28 w-28" />
          <div className="flex space-x-3">
            {socialLinks.map(({ icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="p-3 rounded-xl hover:bg-white/10 transition-all duration-300"
              >
                <span className="text-white/70 hover:text-blue-400">
                  {icon}
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <LinksSection
          title="Quick Links"
          items={quickLinks.map(({ name, href }) => ({
            text: name,
            href,
          }))}
        />

        {/* Services */}
        <LinksSection
          title="Our Services"
          items={services.map((service) => ({
            text: service,
            href: "/#services",
          }))}
        />

        {/* Contact Info */}
        <div className="space-y-6">
          <SectionTitle text="Contact Us" />
          <div className="space-y-4">
            {contactItems.map(({ icon, href, text }) => (
              <div key={text} className="flex items-start space-x-3">
                <div className="flex items-center justify-center w-8 h-8 bg-white/10 rounded-lg transition-colors group-hover:bg-white/20">
                  <span className="text-white/70">{icon}</span>
                </div>
                {href ? (
                  <a
                    href={href}
                    className="text-white/70 hover:text-white transition-colors"
                  >
                    {text}
                  </a>
                ) : (
                  <span className="text-white/70">{text}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white/10 w-full h-0.5 my-8" />

      {/* Bottom Bar */}
      <div className="flex flex-col md:flex-row justify-between items-center text-white/60 text-sm space-y-4 md:space-y-0">
        <span>© 2024 4Lotus. All rights reserved. | Trusted since 2011</span>
      </div>
    </div>
  </footer>
);

interface SectionProps {
  title: string;
  items: { text: string; href: string }[];
}

const LinksSection: React.FC<SectionProps> = ({ title, items }) => (
  <div className="space-y-6">
    <SectionTitle text={title} />
    <ul className="space-y-3">
      {items.map(({ text, href }) => (
        <li key={text}>
          <a
            href={href}
            className="flex items-center text-white/70 hover:text-white transition-all duration-300 group"
          >
            <FaArrowRight className="h-3 w-3 mr-2 opacity-0 group-hover:opacity-100 transform -translate-x-2 group-hover:translate-x-0 transition-all duration-300" />
            {text}
          </a>
        </li>
      ))}
    </ul>
  </div>
);

const SectionTitle: React.FC<{ text: string }> = ({ text }) => (
  <h4 className="text-lg font-semibold text-white relative">
    {text}
    <span className="absolute bottom-0 left-0 w-12 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full" />
  </h4>
);
