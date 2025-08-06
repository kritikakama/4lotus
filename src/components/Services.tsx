import React from "react";
import { Card, CardHeader, CardTitle, CardContent } from "../components/Card";

interface ThemeProps {
  borderColor: string;
  iconBg: string;
  iconColor: string;
  hoverOverlay: string;
}

interface ServiceCardProps {
  title: string;
  description: string;
  Icon: React.ComponentType<{ className?: string }>;
  theme: ThemeProps;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  title,
  description,
  Icon,
  theme: { borderColor, iconBg, iconColor, hoverOverlay },
}) => (
  <Card className="relative group overflow-hidden border-0 shadow-lg transition-transform hover:-translate-y-2">
    <div
      className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${borderColor}`}
    />

    <CardHeader className="pb-4">
      <div
        className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${iconBg} mb-6 group-hover:scale-110 transition-transform duration-300`}
      >
        <Icon className={`w-8 h-8 ${iconColor}`} />
      </div>
      <CardTitle className="text-lg lg:text-2xl font-bold text-gray-900 mb-3">
        {title}
      </CardTitle>
    </CardHeader>

    <CardContent>
      <p className="text-gray-600 leading-relaxed text-sm lg:text-base">
        {description}
      </p>
    </CardContent>

    <div
      className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br ${hoverOverlay} pointer-events-none`}
    />
  </Card>
);

export default ServiceCard;
