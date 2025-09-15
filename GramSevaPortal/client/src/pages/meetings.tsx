import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import NavigationHeader from "@/components/navigation-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Calendar, Clock, MapPin, FileText, Vote } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import type { Meeting, MeetingVote } from "@shared/schema";

const voteSchema = z.object({
  agendaItem: z.string().min(1, "Please select an agenda item"),
  vote: z.enum(["yes", "no", "abstain"]),
  comment: z.string().optional(),
});

export default function Meetings() {
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [showVoteDialog, setShowVoteDialog] = useState(false);
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data: meetings = [], isLoading } = useQuery<Meeting[]>({
    queryKey: ["/api/meetings"],
  });

  const { data: votes = [] } = useQuery<MeetingVote[]>({
    queryKey: ["/api/meetings", selectedMeeting?.id, "votes"],
    enabled: !!selectedMeeting,
  });

  const form = useForm<z.infer<typeof voteSchema>>({
    resolver: zodResolver(voteSchema),
    defaultValues: {
      agendaItem: "",
      vote: "yes",
      comment: "",
    },
  });

  const voteMutation = useMutation({
    mutationFn: async (data: z.infer<typeof voteSchema>) => {
      if (!selectedMeeting) throw new Error("No meeting selected");
      await apiRequest("POST", `/api/meetings/${selectedMeeting.id}/vote`, data);
    },
    onSuccess: () => {
      toast({
        title: "Vote submitted",
        description: "Your vote has been recorded successfully.",
      });
      setShowVoteDialog(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/meetings", selectedMeeting?.id, "votes"] });
    },
    onError: (error) => {
      if (isUnauthorizedError(error)) {
        toast({
          title: "Unauthorized",
          description: "You are logged out. Logging in again...",
          variant: "destructive",
        });
        setTimeout(() => {
          window.location.href = "/api/login";
        }, 500);
        return;
      }
      toast({
        title: "Error",
        description: "Failed to submit vote. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmitVote = (data: z.infer<typeof voteSchema>) => {
    voteMutation.mutate(data);
  };

  const upcomingMeetings = meetings.filter(meeting => 
    new Date(meeting.date) > new Date() && meeting.status === 'scheduled'
  );

  const pastMeetings = meetings.filter(meeting => 
    new Date(meeting.date) <= new Date() || meeting.status === 'completed'
  );

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled': return 'bg-primary/10 text-primary';
      case 'completed': return 'bg-secondary/10 text-secondary';
      case 'cancelled': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Gram Sabha Meetings</h1>
          <p className="text-muted-foreground">
            Participate in village governance and stay informed about community decisions
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground">Loading meetings...</div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Upcoming Meetings */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <Calendar className="w-6 h-6 text-primary mr-2" />
                Upcoming Meetings
              </h2>
              
              {upcomingMeetings.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Calendar className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No upcoming meetings scheduled</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {upcomingMeetings.map((meeting) => (
                    <Card key={meeting.id} className="hover:shadow-md transition-shadow" data-testid={`meeting-${meeting.id}`}>
                      <CardHeader>
                        <div className="flex items-center justify-between">
                          <CardTitle className="text-lg">{meeting.title}</CardTitle>
                          <Badge className={getStatusColor(meeting.status || 'scheduled')}>
                            {meeting.status || 'scheduled'}
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Calendar className="w-4 h-4 mr-2" />
                          {new Date(meeting.date).toLocaleDateString()}
                        </div>
                        
                        <div className="flex items-center text-sm text-muted-foreground">
                          <Clock className="w-4 h-4 mr-2" />
                          {new Date(meeting.date).toLocaleTimeString()}
                          {meeting.duration && ` (${meeting.duration} min)`}
                        </div>
                        
                        {meeting.location && (
                          <div className="flex items-center text-sm text-muted-foreground">
                            <MapPin className="w-4 h-4 mr-2" />
                            {meeting.location}
                          </div>
                        )}
                        
                        {meeting.description && (
                          <p className="text-sm text-muted-foreground">{meeting.description}</p>
                        )}

                        {meeting.agenda && (
                          <div className="space-y-2">
                            <h4 className="text-sm font-medium text-foreground">Agenda:</h4>
                            <p className="text-sm text-muted-foreground">{meeting.agenda}</p>
                          </div>
                        )}

                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedMeeting(meeting)}
                            data-testid={`button-view-${meeting.id}`}
                          >
                            <FileText className="w-4 h-4 mr-2" />
                            View Details
                          </Button>
                          
                          <Dialog open={showVoteDialog} onOpenChange={setShowVoteDialog}>
                            <DialogTrigger asChild>
                              <Button
                                size="sm"
                                onClick={() => {
                                  setSelectedMeeting(meeting);
                                  setShowVoteDialog(true);
                                }}
                                data-testid={`button-vote-${meeting.id}`}
                              >
                                <Vote className="w-4 h-4 mr-2" />
                                Vote
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Submit Your Vote</DialogTitle>
                              </DialogHeader>
                              
                              <Form {...form}>
                                <form onSubmit={form.handleSubmit(onSubmitVote)} className="space-y-4">
                                  <FormField
                                    control={form.control}
                                    name="agendaItem"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel>Agenda Item</FormLabel>
                                        <FormControl>
                                          <Input
                                            placeholder="Enter agenda item to vote on"
                                            {...field}
                                            data-testid="input-agenda-item"
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  
                                  <FormField
                                    control={form.control}
                                    name="vote"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel>Your Vote</FormLabel>
                                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                                          <FormControl>
                                            <SelectTrigger data-testid="select-vote">
                                              <SelectValue placeholder="Select your vote" />
                                            </SelectTrigger>
                                          </FormControl>
                                          <SelectContent>
                                            <SelectItem value="yes">Yes</SelectItem>
                                            <SelectItem value="no">No</SelectItem>
                                            <SelectItem value="abstain">Abstain</SelectItem>
                                          </SelectContent>
                                        </Select>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  
                                  <FormField
                                    control={form.control}
                                    name="comment"
                                    render={({ field }) => (
                                      <FormItem>
                                        <FormLabel>Comment (Optional)</FormLabel>
                                        <FormControl>
                                          <Textarea
                                            placeholder="Add your comment or explanation"
                                            {...field}
                                            data-testid="textarea-comment"
                                          />
                                        </FormControl>
                                        <FormMessage />
                                      </FormItem>
                                    )}
                                  />
                                  
                                  <div className="flex justify-end space-x-2">
                                    <Button
                                      type="button"
                                      variant="outline"
                                      onClick={() => setShowVoteDialog(false)}
                                      data-testid="button-cancel-vote"
                                    >
                                      Cancel
                                    </Button>
                                    <Button 
                                      type="submit" 
                                      disabled={voteMutation.isPending}
                                      data-testid="button-submit-vote"
                                    >
                                      {voteMutation.isPending ? "Submitting..." : "Submit Vote"}
                                    </Button>
                                  </div>
                                </form>
                              </Form>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Past Meetings */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <FileText className="w-6 h-6 text-muted-foreground mr-2" />
                Past Meetings
              </h2>
              
              {pastMeetings.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No past meetings to display</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {pastMeetings.map((meeting) => (
                    <Card key={meeting.id} data-testid={`past-meeting-${meeting.id}`}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-3 mb-2">
                              <h3 className="text-lg font-semibold text-foreground">{meeting.title}</h3>
                              <Badge className={getStatusColor(meeting.status || 'completed')}>
                                {meeting.status || 'completed'}
                              </Badge>
                            </div>
                            
                            <div className="flex items-center space-x-6 text-sm text-muted-foreground mb-2">
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-1" />
                                {new Date(meeting.date).toLocaleDateString()}
                              </div>
                              <div className="flex items-center">
                                <Clock className="w-4 h-4 mr-1" />
                                {new Date(meeting.date).toLocaleTimeString()}
                              </div>
                              {meeting.location && (
                                <div className="flex items-center">
                                  <MapPin className="w-4 h-4 mr-1" />
                                  {meeting.location}
                                </div>
                              )}
                            </div>
                            
                            {meeting.description && (
                              <p className="text-muted-foreground mb-3">{meeting.description}</p>
                            )}
                          </div>
                          
                          <div className="flex space-x-2">
                            {meeting.minutesUrl && (
                              <Button variant="outline" size="sm" asChild>
                                <a href={meeting.minutesUrl} target="_blank" rel="noopener noreferrer" data-testid={`link-minutes-${meeting.id}`}>
                                  <FileText className="w-4 h-4 mr-2" />
                                  Minutes
                                </a>
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
