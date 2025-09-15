import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import type { Project } from "@shared/schema";

interface FundsChartProps {
  projects: Project[];
}

export default function FundsChart({ projects }: FundsChartProps) {
  // Calculate fund utilization by category
  const categoryData = projects.reduce((acc, project) => {
    const category = project.category || 'Other';
    if (!acc[category]) {
      acc[category] = { budget: 0, spent: 0 };
    }
    acc[category].budget += parseFloat(project.budget || '0');
    acc[category].spent += parseFloat(project.spent || '0');
    return acc;
  }, {} as Record<string, { budget: number; spent: number }>);

  const totalBudget = Object.values(categoryData).reduce((sum, cat) => sum + cat.budget, 0);
  const totalSpent = Object.values(categoryData).reduce((sum, cat) => sum + cat.spent, 0);
  const utilizationPercentage = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;

  const categories = [
    { 
      name: 'Infrastructure', 
      color: 'bg-secondary',
      data: categoryData['infrastructure'] || { budget: 0, spent: 0 }
    },
    { 
      name: 'Welfare', 
      color: 'bg-accent',
      data: categoryData['welfare'] || { budget: 0, spent: 0 }
    },
    { 
      name: 'Administration', 
      color: 'bg-primary',
      data: categoryData['administration'] || { budget: 0, spent: 0 }
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <TrendingUp className="w-5 h-5 text-primary mr-2" />
          Fund Utilization
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Progress */}
        <div data-testid="overall-fund-utilization">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Total Budget</span>
            <span className="font-medium text-foreground">₹{totalBudget.toLocaleString()}</span>
          </div>
          <div className="w-full bg-muted rounded-full h-3">
            <div 
              className="bg-primary h-3 rounded-full transition-all duration-300" 
              style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="text-xs text-muted-foreground mt-1">
            {utilizationPercentage.toFixed(0)}% utilized (₹{totalSpent.toLocaleString()})
          </div>
        </div>

        {/* Category Breakdown */}
        {categories.map((category) => {
          const percentage = category.data.budget > 0 
            ? (category.data.spent / category.data.budget) * 100 
            : 0;
          
          return (
            <div key={category.name} data-testid={`category-${category.name.toLowerCase()}`}>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-muted-foreground">{category.name}</span>
                <span className="font-medium text-foreground">
                  ₹{category.data.budget.toLocaleString()}
                </span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div 
                  className={`${category.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${Math.min(percentage, 100)}%` }}
                ></div>
              </div>
              <div className="text-xs text-muted-foreground mt-1">
                {percentage.toFixed(0)}% utilized (₹{category.data.spent.toLocaleString()})
              </div>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
