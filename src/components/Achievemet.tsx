interface AchievementProps {
  Icon: React.ComponentType<{ className?: string }>;
  text: string;
  color: string;
}
const AchievementItem: React.FC<AchievementProps> = ({ Icon, text, color }) => (
  <div className="group flex items-start space-x-4 p-4 rounded-xl bg-gray-800/50 border border-gray-700/50 hover:bg-gray-800/70 transition-all duration-300">
    <div className="p-2 rounded-lg bg-gray-800 border border-gray-700 group-hover:scale-110 transition-transform duration-300">
      <Icon className={`h-5 w-5 ${color}`} />
    </div>
    <span className="text-gray-200 flex-1 pt-2">{text}</span>
  </div>
);

export default AchievementItem;
