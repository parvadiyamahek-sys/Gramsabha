import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Landmark, Users, FileText, MessageSquare, Building2, Globe } from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Landmark className="text-primary-foreground text-xl" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-foreground">Shanti Nagar</h1>
                <p className="text-sm text-muted-foreground">Rajkot District, Gujarat</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <Button variant="ghost" size="sm" data-testid="button-language">
                <Globe className="w-4 h-4 mr-2" />
                Language
              </Button>
              <Button 
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-login"
              >
                <Users className="w-4 h-4 mr-2" />
                Login
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Banner */}
        <div className="bg-gradient-to-r from-primary to-secondary rounded-lg p-8 mb-8 text-primary-foreground">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Welcome to Digital Gram Sabha</h2>
            <p className="text-xl mb-6 text-primary-foreground/90">
              Transparent governance, empowered community
            </p>
            <p className="text-lg text-primary-foreground/80 max-w-2xl mx-auto">
              Access village governance services, participate in meetings, track development projects, 
              and stay connected with your community through our digital platform.
            </p>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-primary text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Gram Sabha Meetings</h3>
              <p className="text-muted-foreground text-sm">
                Participate in village governance, view meeting schedules, and contribute to decision-making processes.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="text-secondary text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Government Schemes</h3>
              <p className="text-muted-foreground text-sm">
                Explore welfare schemes, check eligibility, and download application forms for various benefits.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="text-accent text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Complaints & Feedback</h3>
              <p className="text-muted-foreground text-sm">
                Submit complaints, track resolution status, and provide feedback to improve village services.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <Building2 className="text-primary text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Development Projects</h3>
              <p className="text-muted-foreground text-sm">
                Track village development initiatives, monitor fund utilization, and view project progress.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center mb-4">
                <FileText className="text-secondary text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Digital Records</h3>
              <p className="text-muted-foreground text-sm">
                Access important documents, resolutions, and records maintained by the Gram Sabha.
              </p>
            </CardContent>
          </Card>

          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-6">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-accent text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">Contact Officials</h3>
              <p className="text-muted-foreground text-sm">
                Connect with Sarpanch, Talati, and other officials for assistance and information.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">
                Ready to participate in digital governance?
              </h3>
              <p className="text-muted-foreground mb-6">
                Log in to access all features and services of the Digital Gram Sabha platform.
              </p>
              <Button 
                size="lg" 
                onClick={() => window.location.href = "/api/login"}
                data-testid="button-get-started"
              >
                Get Started
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-card border-t border-border mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-muted-foreground">
            <p>© 2024 Digital Gram Sabha. Empowering villages through technology.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
