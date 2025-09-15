import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Users, FileHeart, MessageSquare, Building2 } from "lucide-react";
import type { Meeting } from "@shared/schema";

interface QuickLinksProps {
  nextMeeting?: Meeting;
  activeSchemes?: number;
  projectsCompleted?: number;
}

export default function QuickLinks({ 
  nextMeeting, 
  activeSchemes = 0, 
  projectsCompleted = 0 
}: QuickLinksProps) {
  const links = [
    {
      title: "Gram Sabha Meetings",
      description: "View upcoming meetings and participate in governance",
      icon: Users,
      href: "/meetings",
      color: "primary",
      info: nextMeeting 
        ? `Next meeting: ${new Date(nextMeeting.date).toLocaleDateString()}`
        : "No upcoming meetings",
      testId: "link-meetings"
    },
    {
      title: "Government Schemes",
      description: "Explore welfare schemes and check eligibility",
      icon: FileHeart,
      href: "/schemes",
      color: "secondary",
      info: `${activeSchemes} Active schemes available`,
      testId: "link-schemes"
    },
    {
      title: "Complaints & Suggestions",
      description: "Submit issues and track resolution status",
      icon: MessageSquare,
      href: "/complaints",
      color: "accent",
      info: "Average resolution: 7 days",
      testId: "link-complaints"
    },
    {
      title: "Development Projects",
      description: "Track village development and fund utilization",
      icon: Building2,
      href: "/projects",
      color: "primary",
      info: `${projectsCompleted} projects completed this year`,
      testId: "link-projects"
    },
  ];

  const getColorClasses = (color: string) => {
    switch (color) {
      case "primary":
        return "bg-primary/10 text-primary";
      case "secondary":
        return "bg-secondary/10 text-secondary";
      case "accent":
        return "bg-accent/10 text-accent";
      default:
        return "bg-primary/10 text-primary";
    }
  };

  const getInfoColor = (color: string) => {
    switch (color) {
      case "primary":
        return "text-primary";
      case "secondary":
        return "text-secondary";
      case "accent":
        return "text-accent";
      default:
        return "text-primary";
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {links.map((link) => (
        <Link key={link.href} href={link.href}>
          <Card 
            className="hover:shadow-md transition-shadow cursor-pointer h-full"
            data-testid={link.testId}
          >
            <CardContent className="p-6">
              <div className={`w-12 h-12 ${getColorClasses(link.color)} rounded-lg flex items-center justify-center mb-4`}>
                <link.icon className="text-xl" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{link.title}</h3>
              <p className="text-muted-foreground text-sm mb-4">{link.description}</p>
              <div className={`${getInfoColor(link.color)} text-sm font-medium`}>
                {link.info}
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
