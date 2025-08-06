interface StatProps {
  value: string;
  label: string;
  color: string;
}
const StatItem: React.FC<StatProps> = ({ value, label, color }) => (
  <div>
    <div className={`text-3xl font-bold ${color} mb-1`}>{value}</div>
    <div className="text-gray-400 text-sm">{label}</div>
  </div>
);

export default StatItem;
