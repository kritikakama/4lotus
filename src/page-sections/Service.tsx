import { FaCalculator, FaLightbulb, FaHotel } from "react-icons/fa";
import ServiceCard from "../components/Services";

const services = [
  {
    title: "Finance & Accounting",
    description:
      "Comprehensive financial services including bookkeeping, tax preparation, financial analysis, and strategic planning to optimize your business operations.",
    Icon: FaCalculator,
    theme: {
      borderColor: "from-blue-500 to-blue-500",
      iconBg: "bg-blue-100",
      iconColor: "text-blue-500",
      hoverOverlay: "from-blue-500/10 to-blue-500/10",
    },
  },
  {
    title: "Business Solutions",
    description:
      "Innovative solutions for everyday business challenges through our 2mypalm platform, streamlining operations and enhancing productivity.",
    Icon: FaLightbulb,
    theme: {
      borderColor: "from-green-500 to-green-500",
      iconBg: "bg-green-100",
      iconColor: "text-green-500",
      hoverOverlay: "from-green-500/10 to-green-500/10",
    },
  },
  {
    title: "Hospitality Services",
    description:
      "Premium hospitality solutions offering luxurious extended stays with personalized service and exceptional attention to detail.",
    Icon: FaHotel,
    theme: {
      borderColor: "from-purple-500 to-purple-500",
      iconBg: "bg-purple-100",
      iconColor: "text-purple-500",
      hoverOverlay: "from-purple-500/10 to-purple-500/10",
    },
  },
];

const Services = () => (
  <section
    id="services"
    className="py-10 lg:py-20 bg-gradient-to-br from-slate-50 to-gray-100"
  >
    <div className="container mx-auto px-6 max-w-7xl">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          Comprehensive Business
          <span className="text-blue-600 block">Solutions</span>
        </h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-base sm:text-lg lg:text-xl leading-relaxed">
          We deliver exceptional services across three specialized verticals,
          providing end-to-end solutions that drive growth and operational
          excellence.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map(({ title, description, Icon, theme }) => (
          <ServiceCard
            key={title}
            title={title}
            description={description}
            Icon={Icon}
            theme={theme}
          />
        ))}
      </div>
    </div>
  </section>
);

export default Services;
