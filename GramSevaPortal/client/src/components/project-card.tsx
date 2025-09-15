import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, DollarSign, TrendingUp } from "lucide-react";
import type { Project } from "@shared/schema";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-muted text-muted-foreground';
      case 'in_progress': return 'bg-primary/10 text-primary';
      case 'completed': return 'bg-secondary/10 text-secondary';
      case 'on_hold': return 'bg-accent/10 text-accent';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getProgressColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-muted';
      case 'in_progress': return 'bg-primary';
      case 'completed': return 'bg-secondary';
      case 'on_hold': return 'bg-accent';
      default: return 'bg-primary';
    }
  };

  const formatCurrency = (amount: string | null) => {
    return `₹${parseFloat(amount || '0').toLocaleString()}`;
  };

  const utilizationPercentage = parseFloat(project.budget || '0') > 0 
    ? (parseFloat(project.spent || '0') / parseFloat(project.budget || '0')) * 100 
    : 0;

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`project-card-${project.id}`}>
      <CardHeader>
        <div className="flex justify-between items-start mb-2">
          <CardTitle className="text-lg leading-tight">{project.name}</CardTitle>
          <Badge className={getStatusColor(project.status || 'planning')}>
            {(project.status || 'unknown').replace('_', ' ')} - {project.completionPercentage || 0}%
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {project.description && (
          <p className="text-sm text-muted-foreground">{project.description}</p>
        )}

        {/* Budget Information */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center text-muted-foreground">
              <DollarSign className="w-4 h-4 mr-1" />
              Budget
            </div>
            <span className="font-medium text-foreground">{formatCurrency(project.budget)}</span>
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Spent</span>
            <span className="font-medium text-foreground">{formatCurrency(project.spent)}</span>
          </div>

          {/* Budget Utilization Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`${getProgressColor(project.status || 'planning')} h-2 rounded-full transition-all duration-300`}
              style={{ width: `${Math.min(utilizationPercentage, 100)}%` }}
            ></div>
          </div>
          <div className="text-xs text-muted-foreground">
            {utilizationPercentage.toFixed(1)}% budget utilized
          </div>
        </div>

        {/* Timeline Information */}
        <div className="space-y-2">
          {project.startDate && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              Started: {new Date(project.startDate).toLocaleDateString()}
            </div>
          )}
          
          {project.endDate && (
            <div className="flex items-center text-sm text-muted-foreground">
              <Calendar className="w-4 h-4 mr-2" />
              Due: {new Date(project.endDate).toLocaleDateString()}
            </div>
          )}
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between text-sm mb-2">
            <div className="flex items-center text-muted-foreground">
              <TrendingUp className="w-4 h-4 mr-1" />
              Progress
            </div>
            <span className="font-medium text-foreground">{project.completionPercentage || 0}%</span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className={`${getProgressColor(project.status || 'planning')} h-2 rounded-full transition-all duration-300`}
              style={{ width: `${project.completionPercentage || 0}%` }}
            ></div>
          </div>
        </div>

        {/* Category Badge */}
        {project.category && (
          <div className="flex justify-end">
            <Badge variant="outline" className="text-xs">
              {project.category}
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
