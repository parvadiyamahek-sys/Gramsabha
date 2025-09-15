import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Megaphone, Calendar, User } from "lucide-react";
import type { Notification } from "@shared/schema";

export default function NoticeBoard() {
  const { data: notifications = [], isLoading } = useQuery<Notification[]>({
    queryKey: ["/api/notifications"],
  });

  const getNotificationColor = (type: string, priority: string) => {
    if (priority === "urgent") return "border-l-4 border-destructive bg-destructive/5";
    if (priority === "high") return "border-l-4 border-accent bg-accent/5";
    
    switch (type) {
      case "announcement": return "border-l-4 border-primary bg-primary/5";
      case "alert": return "border-l-4 border-accent bg-accent/5";
      case "emergency": return "border-l-4 border-destructive bg-destructive/5";
      case "update": return "border-l-4 border-secondary bg-secondary/5";
      default: return "border-l-4 border-primary bg-primary/5";
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case "urgent": return <Badge variant="destructive">Urgent</Badge>;
      case "high": return <Badge className="bg-accent/10 text-accent">High</Badge>;
      case "normal": return <Badge variant="secondary">Normal</Badge>;
      default: return <Badge variant="secondary">Normal</Badge>;
    }
  };

  return (
    <Card className="shadow-sm border border-border">
      <CardHeader className="border-b border-border">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg font-semibold text-foreground flex items-center">
            <Megaphone className="text-accent mr-2" />
            Notice Board
          </CardTitle>
          <Button variant="ghost" size="sm" className="text-primary text-sm font-medium hover:text-primary/80">
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-muted-foreground">Loading notifications...</div>
          ) : notifications.length === 0 ? (
            <div className="text-center py-8">
              <Megaphone className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No announcements at this time</p>
            </div>
          ) : (
            notifications.slice(0, 3).map((notification) => (
              <div 
                key={notification.id} 
                className={`flex items-start space-x-3 p-4 rounded-lg ${getNotificationColor(notification.type || 'announcement', notification.priority || 'normal')}`}
                data-testid={`notification-${notification.id}`}
              >
                <div className="w-2 h-2 bg-current rounded-full mt-2 opacity-60"></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">{notification.title}</h4>
                    {getPriorityBadge(notification.priority || 'normal')}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{notification.content}</p>
                  <div className="flex items-center text-xs text-muted-foreground space-x-4">
                    <div className="flex items-center">
                      <Calendar className="w-3 h-3 mr-1" />
                      {new Date(notification.createdAt || Date.now()).toLocaleDateString()}
                    </div>
                    <div className="flex items-center">
                      <User className="w-3 h-3 mr-1" />
                      {notification.type === "emergency" ? "Emergency Services" : "Administration"}
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </CardContent>
    </Card>
  );
}
