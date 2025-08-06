interface StatProps {
  icon: React.ReactNode;
  value: string;
  label: string;
}

const Stat: React.FC<StatProps> = ({ icon, value, label }) => (
  <div className="flex flex-col items-center lg:items-start">
    <div className="flex items-center mb-2">
      {icon}
      <span className="ml-2 text-2xl sm:text-3xl font-bold text-gray-900">
        {value}
      </span>
    </div>
    <span className="text-xs sm:text-sm text-gray-600 font-medium">
      {label}
    </span>
  </div>
);

export default Stat;
