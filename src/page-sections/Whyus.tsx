import { Card, CardHeader, CardContent, CardTitle } from "../components/Card";
import { Badge } from "../components/Badge";
import { FaCalculator, FaUsers, FaAward } from "react-icons/fa";

// Reason items data
const reasons = [
  {
    icon: FaCalculator,
    title: "Taxation Services",
    description:
      "We provide all types of help required for Income Tax related services with expert guidance",
    badge: "Expert Service",
    color: "blue",
    gradient: "from-blue-50 to-blue-100",
    gradientAccent: "from-blue-400 to-blue-600",
    iconBg: "bg-blue-500",
    badgeColor: "bg-blue-100 text-blue-700 border-blue-200",
  },
  {
    icon: FaUsers,
    title: "Account Outsourcing",
    description:
      "Support for finance and Accounting related services for schools, housing campus and business houses",
    badge: "Comprehensive",
    color: "green",
    gradient: "from-green-50 to-green-100",
    gradientAccent: "from-green-400 to-green-600",
    iconBg: "bg-green-500",
    badgeColor: "bg-green-100 text-green-700 border-green-200",
  },
  {
    icon: FaAward,
    title: "12+ Years Experience",
    description:
      "Over a decade of proven expertise in finance, technology, and education sectors",
    badge: "Experienced",
    color: "indigo",
    gradient: "from-indigo-50 to-indigo-100",
    gradientAccent: "from-indigo-400 to-indigo-600",
    iconBg: "bg-indigo-500",
    badgeColor: "bg-indigo-100 text-indigo-700 border-indigo-200",
  },
];

export const WhyChooseUs = () => (
  <section
    id="why-choose"
    className="relative py-10 lg:py-20 bg-gradient-to-br from-slate-50 via-white to-gray-50 overflow-hidden"
  >
    <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-blue-100/40 to-purple-100/40 rounded-full filter blur-3xl opacity-60" />
    <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-br from-green-100/40 to-blue-100/40 rounded-full filter blur-3xl opacity-60" />

    <div className="container mx-auto px-6 max-w-7xl relative z-10">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-teal-600">
            Why Choose Us
          </span>
        </h2>
        <p className="text-base sm:text-lg lg:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed text-justify lg:text-center">
          Discover what makes 4Lotus the preferred choice for businesses and
          institutions seeking reliable financial and technological solutions.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reasons.map((reason) => {
          const IconComponent = reason.icon;
          return (
            <Card
              key={reason.title}
              className={`group relative overflow-hidden border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-gradient-to-br ${reason.gradient} hover:-translate-y-2 cursor-pointer`}
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-white/50 to-transparent rounded-bl-full" />

              <div
                className={`absolute inset-0 bg-gradient-to-br from-${reason.color}-200/20 to-${reason.color}-300/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <CardHeader className="space-y-4 pb-4 relative z-10">
                <div className="flex items-start justify-between">
                  <div
                    className={`p-4 ${reason.iconBg} rounded-2xl group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                  >
                    <IconComponent className="h-7 w-7 text-white" />
                  </div>

                  <Badge
                    className={`${reason.badgeColor} font-semibold px-3 py-1 rounded-full border shadow-sm group-hover:scale-105 transition-transform duration-300`}
                  >
                    {reason.badge}
                  </Badge>
                </div>

                <CardTitle className="text-lg lg:text-2xl font-bold text-gray-900 group-hover:text-gray-800 transition-colors duration-300">
                  {reason.title}
                </CardTitle>
              </CardHeader>

              <CardContent className="relative z-10 pb-6">
                <p className="text-gray-700 text-justify lg:text-left text-sm lg:text-base leading-relaxed mb-4 group-hover:text-gray-800 transition-colors duration-300">
                  {reason.description}
                </p>
              </CardContent>

              <div
                className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${reason.gradientAccent} transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left`}
              />
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);
