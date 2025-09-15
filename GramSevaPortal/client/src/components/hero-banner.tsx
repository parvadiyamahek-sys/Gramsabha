import { Users, Building2, TrendingUp, DollarSign } from "lucide-react";

interface HeroBannerProps {
  totalFunds?: number;
  activeProjects?: number;
}

export default function HeroBanner({ totalFunds = 1850000, activeProjects = 12 }: HeroBannerProps) {
  const stats = [
    {
      label: "Population",
      value: "2,847",
      icon: Users,
    },
    {
      label: "Households", 
      value: "642",
      icon: Building2,
    },
    {
      label: "Active Projects",
      value: activeProjects.toString(),
      icon: TrendingUp,
    },
    {
      label: "Total Funds",
      value: `₹${(totalFunds / 100000).toFixed(1)}L`,
      icon: DollarSign,
    },
  ];

  return (
    <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-6 mb-8 text-primary-foreground">
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between">
        <div className="mb-4 md:mb-0">
          <h2 className="text-2xl md:text-3xl font-bold mb-2" data-testid="text-welcome-title">
            Welcome to Digital Gram Sabha
          </h2>
          <p className="text-primary-foreground/90" data-testid="text-welcome-subtitle">
            Transparent governance, empowered community
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center" data-testid={`stat-${stat.label.toLowerCase().replace(' ', '-')}`}>
              <div className="text-2xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm opacity-90">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
