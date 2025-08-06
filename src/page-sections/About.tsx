import { FaCalendarAlt, FaBullseye, FaAward, FaUsers } from "react-icons/fa";
import AchievementItem from "../components/Achievemet";
import StatItem from "../components/StatItem";

const achievements = [
  {
    text: "Finance & Accounting Services since 2011",
    Icon: FaCalendarAlt,
    color: "text-blue-400",
  },
  {
    text: "Technology Solutions for Modern Problems",
    Icon: FaBullseye,
    color: "text-green-400",
  },
  {
    text: "Quality Preschool Education in Tier-II & III cities",
    Icon: FaAward,
    color: "text-purple-400",
  },
  {
    text: "Support for Educational Institutions & Housing Societies",
    Icon: FaUsers,
    color: "text-orange-400",
  },
];

const stats = [
  { value: "2011", label: "Founded", color: "text-blue-400" },
  { value: "3", label: "Verticals", color: "text-green-400" },
  { value: "500+", label: "Clients", color: "text-purple-400" },
  { value: "12+", label: "Years Experience", color: "text-cyan-400" },
];

const About = () => (
  <section
    id="about"
    className="relative overflow-hidden py-20 bg-gradient-to-br from-gray-700 via-blue-700 to-gray-600"
  >
    <div className="absolute inset-0 opacity-5">
      <div className="absolute top-0 left-0 w-72 h-72 bg-pink-100 rounded-full mix-blend-multiply filter blur-xl animate-pulse" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-green-100 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-1000" />
      <div className="absolute bottom-0 left-1/2 w-72 h-72 bg-green-500 rounded-full mix-blend-multiply filter blur-xl animate-pulse delay-2000" />
    </div>

    <div className="relative z-10 container mx-auto px-6 max-w-7xl space-y-12">
      {/* Header */}
      <div className="text-center space-y-4">
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-green-400">
            ABOUT US
          </span>
        </h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-300 leading-relaxed">
          4Lotus started in 2011 supporting finance, accounting, and tax matters
          for individuals, institutions, and societies. By 2014, we expanded
          into technology and education, solving modern problems with
          innovation.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {achievements.map(({ text, Icon, color }) => (
          <AchievementItem key={text} Icon={Icon} text={text} color={color} />
        ))}
      </div>

      <div className="flex justify-center">
        <div className="w-full lg:w-2/3 bg-gradient-to-r from-gray-800/50 to-gray-900/50 rounded-2xl p-4 border border-gray-700/50 backdrop-blur-sm">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map(({ value, label, color }) => (
              <StatItem key={label} value={value} label={label} color={color} />
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
