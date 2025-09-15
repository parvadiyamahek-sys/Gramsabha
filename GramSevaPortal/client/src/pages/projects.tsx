import { useQuery } from "@tanstack/react-query";
import NavigationHeader from "@/components/navigation-header";
import ProjectCard from "@/components/project-card";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building2, TrendingUp, DollarSign, Calendar } from "lucide-react";
import type { Project, Fund } from "@shared/schema";

export default function Projects() {
  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: funds = [], isLoading: fundsLoading } = useQuery<Fund[]>({
    queryKey: ["/api/funds"],
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'planning': return 'bg-muted text-muted-foreground';
      case 'in_progress': return 'bg-primary/10 text-primary';
      case 'completed': return 'bg-secondary/10 text-secondary';
      case 'on_hold': return 'bg-accent/10 text-accent';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'planning': return '📋';
      case 'in_progress': return '🚧';
      case 'completed': return '✅';
      case 'on_hold': return '⏸️';
      default: return '📋';
    }
  };

  const activeProjects = projects.filter(p => p.status === 'in_progress');
  const completedProjects = projects.filter(p => p.status === 'completed');
  const plannedProjects = projects.filter(p => p.status === 'planning');
  const onHoldProjects = projects.filter(p => p.status === 'on_hold');

  // Calculate total budget and spending
  const totalBudget = projects.reduce((sum, project) => sum + parseFloat(project.budget || '0'), 0);
  const totalSpent = projects.reduce((sum, project) => sum + parseFloat(project.spent || '0'), 0);

  // Calculate fund utilization by category
  const categoryStats = funds.reduce((acc, fund) => {
    acc[fund.category] = {
      allocated: parseFloat(fund.allocated || '0'),
      spent: parseFloat(fund.spent || '0'),
    };
    return acc;
  }, {} as Record<string, { allocated: number; spent: number }>);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Development Projects</h1>
          <p className="text-muted-foreground">
            Track village development initiatives and monitor fund utilization
          </p>
        </div>

        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Projects</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-total-projects">
                    {projects.length}
                  </p>
                </div>
                <Building2 className="w-8 h-8 text-primary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Active Projects</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-active-projects">
                    {activeProjects.length}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Total Budget</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-total-budget">
                    ₹{totalBudget.toLocaleString()}
                  </p>
                </div>
                <DollarSign className="w-8 h-8 text-accent" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">Completed</p>
                  <p className="text-2xl font-bold text-foreground" data-testid="text-completed-projects">
                    {completedProjects.length}
                  </p>
                </div>
                <Calendar className="w-8 h-8 text-secondary" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Fund Utilization */}
        {!fundsLoading && Object.keys(categoryStats).length > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <DollarSign className="w-5 h-5 text-primary mr-2" />
                Fund Utilization by Category
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {Object.entries(categoryStats).map(([category, stats]) => (
                  <div key={category} className="space-y-2" data-testid={`fund-category-${category}`}>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground capitalize">{category}</span>
                      <span className="font-medium text-foreground">
                        ₹{stats.allocated.toLocaleString()}
                      </span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-3">
                      <div 
                        className="bg-primary h-3 rounded-full transition-all duration-300" 
                        style={{ width: `${Math.min((stats.spent / stats.allocated) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {((stats.spent / stats.allocated) * 100).toFixed(1)}% utilized (₹{stats.spent.toLocaleString()})
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {projectsLoading ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground">Loading projects...</div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active Projects */}
            {activeProjects.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  🚧 Active Projects ({activeProjects.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* Planned Projects */}
            {plannedProjects.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  📋 Planned Projects ({plannedProjects.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {plannedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* Completed Projects */}
            {completedProjects.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  ✅ Completed Projects ({completedProjects.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {completedProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* On Hold Projects */}
            {onHoldProjects.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  ⏸️ On Hold Projects ({onHoldProjects.length})
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {onHoldProjects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                  ))}
                </div>
              </section>
            )}

            {/* Empty State */}
            {projects.length === 0 && (
              <Card>
                <CardContent className="py-12 text-center">
                  <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No projects to display</p>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
