import { useQuery } from "@tanstack/react-query";
import NavigationHeader from "@/components/navigation-header";
import HeroBanner from "@/components/hero-banner";
import QuickLinks from "@/components/quick-links";
import NoticeBoard from "@/components/notice-board";
import FundsChart from "@/components/funds-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar, Clock, Users } from "lucide-react";
import type { Meeting, Project, Contact, Scheme } from "@shared/schema";

export default function Dashboard() {
  const { data: meetings = [], isLoading: meetingsLoading } = useQuery<Meeting[]>({
    queryKey: ["/api/meetings"],
  });

  const { data: projects = [], isLoading: projectsLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const { data: schemes = [], isLoading: schemesLoading } = useQuery<Scheme[]>({
    queryKey: ["/api/schemes"],
  });

  const { data: contacts = [], isLoading: contactsLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const upcomingMeetings = meetings
    .filter(meeting => new Date(meeting.date) > new Date() && meeting.status === 'scheduled')
    .slice(0, 3);

  const activeProjects = projects
    .filter(project => project.status === 'in_progress')
    .slice(0, 3);

  const popularSchemes = schemes.slice(0, 4);

  const emergencyContacts = contacts.filter(contact => contact.type === 'emergency');
  const officialContacts = contacts.filter(contact => contact.type === 'official').slice(0, 3);

  // Calculate village stats
  const totalBudget = projects.reduce((sum, project) => sum + parseFloat(project.budget || '0'), 0);
  const totalSpent = projects.reduce((sum, project) => sum + parseFloat(project.spent || '0'), 0);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <HeroBanner 
          totalFunds={totalBudget}
          activeProjects={projects.filter(p => p.status === 'in_progress').length}
        />
        
        <QuickLinks 
          nextMeeting={upcomingMeetings[0]}
          activeSchemes={schemes.length}
          projectsCompleted={projects.filter(p => p.status === 'completed').length}
        />
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="lg:col-span-2">
            <NoticeBoard />
          </div>
          
          <div>
            {/* Upcoming Meetings */}
            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Calendar className="w-5 h-5 text-primary mr-2" />
                  Upcoming Meetings
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {meetingsLoading ? (
                  <div className="text-muted-foreground">Loading meetings...</div>
                ) : upcomingMeetings.length === 0 ? (
                  <div className="text-muted-foreground">No upcoming meetings scheduled</div>
                ) : (
                  upcomingMeetings.map((meeting) => (
                    <div key={meeting.id} className="border border-border rounded-lg p-4" data-testid={`meeting-${meeting.id}`}>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-primary">
                          {new Date(meeting.date).toLocaleDateString()}
                        </span>
                        <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                          {meeting.status}
                        </span>
                      </div>
                      <h4 className="font-medium text-foreground mb-1">{meeting.title}</h4>
                      {meeting.description && (
                        <p className="text-sm text-muted-foreground mb-2">{meeting.description}</p>
                      )}
                      <div className="flex items-center text-xs text-muted-foreground">
                        <Clock className="w-3 h-3 mr-1" />
                        {new Date(meeting.date).toLocaleTimeString()} 
                        {meeting.duration && ` (${meeting.duration} min)`}
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Users className="w-5 h-5 text-accent mr-2" />
                  Quick Actions
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <button 
                  className="w-full bg-destructive text-destructive-foreground py-3 px-4 rounded-md font-medium hover:bg-destructive/90 transition-colors"
                  data-testid="button-emergency"
                >
                  <i className="fas fa-exclamation-triangle mr-2"></i>
                  Report Emergency
                </button>
                <button 
                  className="w-full bg-accent text-accent-foreground py-3 px-4 rounded-md font-medium hover:bg-accent/90 transition-colors"
                  data-testid="button-complaint"
                  onClick={() => window.location.href = "/complaints"}
                >
                  <i className="fas fa-comment mr-2"></i>
                  Submit Complaint
                </button>
                <button 
                  className="w-full bg-secondary text-secondary-foreground py-3 px-4 rounded-md font-medium hover:bg-secondary/90 transition-colors"
                  data-testid="button-eligibility"
                  onClick={() => window.location.href = "/schemes"}
                >
                  <i className="fas fa-search mr-2"></i>
                  Check Eligibility
                </button>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <FundsChart projects={projects} />
          
          {/* Active Projects */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <i className="fas fa-tasks text-secondary mr-2"></i>
                Active Projects
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {projectsLoading ? (
                <div className="text-muted-foreground">Loading projects...</div>
              ) : activeProjects.length === 0 ? (
                <div className="text-muted-foreground">No active projects</div>
              ) : (
                activeProjects.map((project) => (
                  <div key={project.id} className="border border-border rounded-lg p-4" data-testid={`project-${project.id}`}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-medium text-foreground">{project.name}</h4>
                      <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">
                        {project.completionPercentage}% Complete
                      </span>
                    </div>
                    {project.description && (
                      <p className="text-sm text-muted-foreground mb-3">{project.description}</p>
                    )}
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">Budget: ₹{parseFloat(project.budget).toLocaleString()}</span>
                      {project.endDate && (
                        <span className="text-muted-foreground">
                          Due: {new Date(project.endDate).toLocaleDateString()}
                        </span>
                      )}
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div 
                        className="bg-secondary h-2 rounded-full transition-all duration-300" 
                        style={{ width: `${project.completionPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>

        {/* Contact Information and Popular Schemes */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Contact Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <i className="fas fa-address-book text-primary mr-2"></i>
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {contactsLoading ? (
                <div className="text-muted-foreground">Loading contacts...</div>
              ) : (
                <>
                  {officialContacts.map((contact) => (
                    <div key={contact.id} className="flex items-center space-x-4 p-3 border border-border rounded-lg" data-testid={`contact-${contact.id}`}>
                      <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                        <Users className="w-5 h-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium text-foreground">{contact.name}</h4>
                        <p className="text-sm text-muted-foreground">{contact.position}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-foreground">{contact.phone}</p>
                        {contact.availability && (
                          <p className="text-xs text-muted-foreground">{contact.availability}</p>
                        )}
                      </div>
                    </div>
                  ))}
                  
                  {emergencyContacts.length > 0 && (
                    <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-3">
                      <h4 className="font-medium text-destructive mb-2 flex items-center">
                        <i className="fas fa-phone-alt mr-2"></i>
                        Emergency Numbers
                      </h4>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div>Police: <span className="font-medium">100</span></div>
                        <div>Fire: <span className="font-medium">101</span></div>
                        <div>Ambulance: <span className="font-medium">108</span></div>
                        <div>Disaster: <span className="font-medium">1070</span></div>
                      </div>
                    </div>
                  )}
                </>
              )}
            </CardContent>
          </Card>

          {/* Popular Schemes */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <i className="fas fa-gift text-secondary mr-2"></i>
                Popular Schemes
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {schemesLoading ? (
                <div className="text-muted-foreground">Loading schemes...</div>
              ) : popularSchemes.length === 0 ? (
                <div className="text-muted-foreground">No schemes available</div>
              ) : (
                popularSchemes.map((scheme) => (
                  <div 
                    key={scheme.id} 
                    className="border border-border rounded-lg p-4 hover:shadow-md transition-shadow cursor-pointer"
                    onClick={() => window.location.href = "/schemes"}
                    data-testid={`scheme-${scheme.id}`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="font-medium text-foreground">{scheme.name}</h4>
                      <span className="text-xs bg-secondary/10 text-secondary px-2 py-1 rounded">
                        {scheme.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </div>
                    {scheme.description && (
                      <p className="text-sm text-muted-foreground mb-3">{scheme.description}</p>
                    )}
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">
                        Beneficiaries: <span className="font-medium text-foreground">{scheme.beneficiaryCount}</span>
                      </span>
                      <button className="text-secondary font-medium hover:text-secondary/80">
                        Check Eligibility
                      </button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
