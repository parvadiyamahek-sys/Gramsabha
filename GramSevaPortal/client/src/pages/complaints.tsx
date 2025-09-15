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
import { Checkbox } from "@/components/ui/checkbox";
import { MessageSquare, Plus, Search, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { isUnauthorizedError } from "@/lib/authUtils";
import { apiRequest } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import type { Complaint } from "@shared/schema";

const complaintSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(10, "Description must be at least 10 characters"),
  category: z.string().min(1, "Category is required"),
  priority: z.enum(["low", "medium", "high", "urgent"]),
  isAnonymous: z.boolean().default(false),
  contactInfo: z.string().optional(),
});

export default function Complaints() {
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [trackingId, setTrackingId] = useState("");
  const [trackedComplaint, setTrackedComplaint] = useState<Complaint | null>(null);
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isAuthenticated } = useAuth();

  const { data: complaints = [], isLoading } = useQuery<Complaint[]>({
    queryKey: ["/api/complaints"],
    enabled: isAuthenticated,
  });

  const form = useForm<z.infer<typeof complaintSchema>>({
    resolver: zodResolver(complaintSchema),
    defaultValues: {
      title: "",
      description: "",
      category: "",
      priority: "medium",
      isAnonymous: false,
      contactInfo: "",
    },
  });

  const submitComplaintMutation = useMutation({
    mutationFn: async (data: z.infer<typeof complaintSchema>) => {
      const response = await apiRequest("POST", "/api/complaints", data);
      return response.json();
    },
    onSuccess: (data) => {
      toast({
        title: "Complaint submitted",
        description: `Your complaint has been registered with tracking ID: ${data.trackingId}`,
      });
      setShowSubmitDialog(false);
      form.reset();
      queryClient.invalidateQueries({ queryKey: ["/api/complaints"] });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to submit complaint. Please try again.",
        variant: "destructive",
      });
    },
  });

  const trackComplaintMutation = useMutation({
    mutationFn: async (trackingId: string) => {
      const response = await apiRequest("GET", `/api/complaints/track/${trackingId}`);
      return response.json();
    },
    onSuccess: (data) => {
      setTrackedComplaint(data);
    },
    onError: (error) => {
      toast({
        title: "Complaint not found",
        description: "Please check your tracking ID and try again.",
        variant: "destructive",
      });
      setTrackedComplaint(null);
    },
  });

  const onSubmitComplaint = (data: z.infer<typeof complaintSchema>) => {
    submitComplaintMutation.mutate(data);
  };

  const handleTrackComplaint = () => {
    if (trackingId.trim()) {
      trackComplaintMutation.mutate(trackingId);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-muted text-muted-foreground';
      case 'in_progress': return 'bg-primary/10 text-primary';
      case 'resolved': return 'bg-secondary/10 text-secondary';
      case 'closed': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'low': return 'bg-muted text-muted-foreground';
      case 'medium': return 'bg-primary/10 text-primary';
      case 'high': return 'bg-accent/10 text-accent';
      case 'urgent': return 'bg-destructive/10 text-destructive';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4" />;
      case 'in_progress': return <AlertCircle className="w-4 h-4" />;
      case 'resolved': case 'closed': return <CheckCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Complaints & Suggestions</h1>
          <p className="text-muted-foreground">
            Submit issues and track resolution status for better village services
          </p>
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Submit Complaint */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <MessageSquare className="w-5 h-5 text-primary mr-2" />
                Submit New Complaint
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Report issues or provide suggestions to improve village services
              </p>
              <Dialog open={showSubmitDialog} onOpenChange={setShowSubmitDialog}>
                <DialogTrigger asChild>
                  <Button className="w-full" data-testid="button-submit-complaint">
                    <Plus className="w-4 h-4 mr-2" />
                    Submit Complaint
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Submit New Complaint</DialogTitle>
                  </DialogHeader>
                  
                  <Form {...form}>
                    <form onSubmit={form.handleSubmit(onSubmitComplaint)} className="space-y-4">
                      <FormField
                        control={form.control}
                        name="title"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Title</FormLabel>
                            <FormControl>
                              <Input
                                placeholder="Brief description of the issue"
                                {...field}
                                data-testid="input-complaint-title"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="category"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Category</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-complaint-category">
                                  <SelectValue placeholder="Select category" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="infrastructure">Infrastructure</SelectItem>
                                <SelectItem value="sanitation">Sanitation</SelectItem>
                                <SelectItem value="water_supply">Water Supply</SelectItem>
                                <SelectItem value="electricity">Electricity</SelectItem>
                                <SelectItem value="roads">Roads</SelectItem>
                                <SelectItem value="public_services">Public Services</SelectItem>
                                <SelectItem value="other">Other</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="priority"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Priority</FormLabel>
                            <Select onValueChange={field.onChange} defaultValue={field.value}>
                              <FormControl>
                                <SelectTrigger data-testid="select-complaint-priority">
                                  <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                              </FormControl>
                              <SelectContent>
                                <SelectItem value="low">Low</SelectItem>
                                <SelectItem value="medium">Medium</SelectItem>
                                <SelectItem value="high">High</SelectItem>
                                <SelectItem value="urgent">Urgent</SelectItem>
                              </SelectContent>
                            </Select>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="description"
                        render={({ field }) => (
                          <FormItem>
                            <FormLabel>Description</FormLabel>
                            <FormControl>
                              <Textarea
                                placeholder="Provide detailed description of the issue"
                                rows={4}
                                {...field}
                                data-testid="textarea-complaint-description"
                              />
                            </FormControl>
                            <FormMessage />
                          </FormItem>
                        )}
                      />
                      
                      <FormField
                        control={form.control}
                        name="isAnonymous"
                        render={({ field }) => (
                          <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                data-testid="checkbox-anonymous"
                              />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                              <FormLabel>Submit anonymously</FormLabel>
                              <p className="text-sm text-muted-foreground">
                                Your identity will not be shared
                              </p>
                            </div>
                          </FormItem>
                        )}
                      />
                      
                      {form.watch("isAnonymous") && (
                        <FormField
                          control={form.control}
                          name="contactInfo"
                          render={({ field }) => (
                            <FormItem>
                              <FormLabel>Contact Information (Optional)</FormLabel>
                              <FormControl>
                                <Input
                                  placeholder="Phone number or email for follow-up"
                                  {...field}
                                  data-testid="input-contact-info"
                                />
                              </FormControl>
                              <FormMessage />
                            </FormItem>
                          )}
                        />
                      )}
                      
                      <div className="flex justify-end space-x-2">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setShowSubmitDialog(false)}
                          data-testid="button-cancel-complaint"
                        >
                          Cancel
                        </Button>
                        <Button 
                          type="submit" 
                          disabled={submitComplaintMutation.isPending}
                          data-testid="button-submit-complaint-form"
                        >
                          {submitComplaintMutation.isPending ? "Submitting..." : "Submit Complaint"}
                        </Button>
                      </div>
                    </form>
                  </Form>
                </DialogContent>
              </Dialog>
            </CardContent>
          </Card>

          {/* Track Complaint */}
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center">
                <Search className="w-5 h-5 text-secondary mr-2" />
                Track Complaint
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground mb-4">
                Check the status of your complaint using tracking ID
              </p>
              <div className="space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter tracking ID (e.g., GS1234567890123)"
                    value={trackingId}
                    onChange={(e) => setTrackingId(e.target.value)}
                    data-testid="input-tracking-id"
                  />
                  <Button 
                    onClick={handleTrackComplaint}
                    disabled={trackComplaintMutation.isPending}
                    data-testid="button-track-complaint"
                  >
                    {trackComplaintMutation.isPending ? "Tracking..." : "Track"}
                  </Button>
                </div>
                
                {trackedComplaint && (
                  <div className="border border-border rounded-lg p-4 bg-muted/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-foreground">{trackedComplaint.title}</h4>
                      <Badge className={getStatusColor(trackedComplaint.status || 'pending')}>
                        {getStatusIcon(trackedComplaint.status || 'pending')}
                        <span className="ml-1">{trackedComplaint.status}</span>
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{trackedComplaint.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span>Submitted: {new Date(trackedComplaint.createdAt || Date.now()).toLocaleDateString()}</span>
                      {trackedComplaint.resolvedAt && (
                        <span>Resolved: {new Date(trackedComplaint.resolvedAt).toLocaleDateString()}</span>
                      )}
                    </div>
                    {trackedComplaint.resolution && (
                      <div className="mt-3 p-3 bg-secondary/10 rounded">
                        <p className="text-sm text-foreground font-medium">Resolution:</p>
                        <p className="text-sm text-muted-foreground">{trackedComplaint.resolution}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Complaints List for Authenticated Users */}
        {isAuthenticated && (
          <section>
            <h2 className="text-2xl font-semibold text-foreground mb-4">Your Complaints</h2>
            
            {isLoading ? (
              <div className="text-center py-12">
                <div className="text-muted-foreground">Loading complaints...</div>
              </div>
            ) : complaints.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <MessageSquare className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No complaints submitted yet</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-4">
                {complaints.map((complaint) => (
                  <Card key={complaint.id} data-testid={`complaint-${complaint.id}`}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3 mb-2">
                            <h3 className="text-lg font-semibold text-foreground">{complaint.title}</h3>
                            <Badge className={getStatusColor(complaint.status || 'pending')}>
                              {getStatusIcon(complaint.status || 'pending')}
                              <span className="ml-1">{complaint.status}</span>
                            </Badge>
                            <Badge className={getPriorityColor(complaint.priority || 'medium')}>
                              {complaint.priority}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-2">
                            <span>ID: {complaint.trackingId}</span>
                            <span>Category: {complaint.category}</span>
                            <span>Submitted: {new Date(complaint.createdAt || Date.now()).toLocaleDateString()}</span>
                          </div>
                          
                          <p className="text-muted-foreground mb-3">{complaint.description}</p>
                          
                          {complaint.resolution && (
                            <div className="bg-secondary/10 border border-secondary/20 rounded-lg p-3">
                              <p className="text-sm font-medium text-foreground mb-1">Resolution:</p>
                              <p className="text-sm text-muted-foreground">{complaint.resolution}</p>
                            </div>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
