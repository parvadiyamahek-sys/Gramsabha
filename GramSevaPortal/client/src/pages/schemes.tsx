import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import NavigationHeader from "@/components/navigation-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Gift, Search, Users, FileText, CheckCircle } from "lucide-react";
import type { Scheme } from "@shared/schema";

export default function Schemes() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [showEligibilityDialog, setShowEligibilityDialog] = useState(false);

  const { data: schemes = [], isLoading } = useQuery<Scheme[]>({
    queryKey: ["/api/schemes"],
  });

  const filteredSchemes = schemes.filter(scheme =>
    scheme.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    scheme.description?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeSchemes = filteredSchemes.filter(scheme => scheme.isActive);
  const inactiveSchemes = filteredSchemes.filter(scheme => !scheme.isActive);

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Government Schemes</h1>
          <p className="text-muted-foreground">
            Explore welfare schemes and check your eligibility for various benefits
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <Input
              placeholder="Search schemes..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
              data-testid="input-search-schemes"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground">Loading schemes...</div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active Schemes */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <Gift className="w-6 h-6 text-secondary mr-2" />
                Active Schemes ({activeSchemes.length})
              </h2>
              
              {activeSchemes.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Gift className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">
                      {searchTerm ? "No schemes found matching your search" : "No active schemes available"}
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeSchemes.map((scheme) => (
                    <Card key={scheme.id} className="hover:shadow-md transition-shadow" data-testid={`scheme-${scheme.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg leading-tight">{scheme.name}</CardTitle>
                          <Badge className="bg-secondary/10 text-secondary ml-2">
                            Active
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {scheme.description && (
                          <p className="text-sm text-muted-foreground">{scheme.description}</p>
                        )}

                        {scheme.benefits && (
                          <div>
                            <h4 className="text-sm font-medium text-foreground mb-1">Benefits:</h4>
                            <p className="text-sm text-muted-foreground">{scheme.benefits}</p>
                          </div>
                        )}

                        <div className="flex items-center text-sm text-muted-foreground">
                          <Users className="w-4 h-4 mr-2" />
                          <span>Beneficiaries: <span className="font-medium text-foreground">{scheme.beneficiaryCount}</span></span>
                        </div>

                        <div className="flex space-x-2">
                          <Dialog>
                            <DialogTrigger asChild>
                              <Button 
                                variant="outline" 
                                size="sm"
                                onClick={() => setSelectedScheme(scheme)}
                                data-testid={`button-details-${scheme.id}`}
                              >
                                <FileText className="w-4 h-4 mr-2" />
                                Details
                              </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-2xl">
                              <DialogHeader>
                                <DialogTitle>{selectedScheme?.name}</DialogTitle>
                              </DialogHeader>
                              
                              {selectedScheme && (
                                <div className="space-y-4">
                                  {selectedScheme.description && (
                                    <div>
                                      <h4 className="font-medium text-foreground mb-2">Description</h4>
                                      <p className="text-muted-foreground">{selectedScheme.description}</p>
                                    </div>
                                  )}

                                  {selectedScheme.eligibilityCriteria && (
                                    <div>
                                      <h4 className="font-medium text-foreground mb-2">Eligibility Criteria</h4>
                                      <p className="text-muted-foreground">{selectedScheme.eligibilityCriteria}</p>
                                    </div>
                                  )}

                                  {selectedScheme.benefits && (
                                    <div>
                                      <h4 className="font-medium text-foreground mb-2">Benefits</h4>
                                      <p className="text-muted-foreground">{selectedScheme.benefits}</p>
                                    </div>
                                  )}

                                  {selectedScheme.applicationProcess && (
                                    <div>
                                      <h4 className="font-medium text-foreground mb-2">Application Process</h4>
                                      <p className="text-muted-foreground">{selectedScheme.applicationProcess}</p>
                                    </div>
                                  )}

                                  {selectedScheme.documentsRequired && (
                                    <div>
                                      <h4 className="font-medium text-foreground mb-2">Documents Required</h4>
                                      <p className="text-muted-foreground">{selectedScheme.documentsRequired}</p>
                                    </div>
                                  )}

                                  <div className="bg-muted p-4 rounded-lg">
                                    <div className="flex items-center justify-between">
                                      <span className="font-medium text-foreground">Current Beneficiaries</span>
                                      <span className="text-2xl font-bold text-secondary">{selectedScheme.beneficiaryCount}</span>
                                    </div>
                                  </div>
                                </div>
                              )}
                            </DialogContent>
                          </Dialog>

                          <Dialog open={showEligibilityDialog} onOpenChange={setShowEligibilityDialog}>
                            <DialogTrigger asChild>
                              <Button 
                                size="sm"
                                onClick={() => {
                                  setSelectedScheme(scheme);
                                  setShowEligibilityDialog(true);
                                }}
                                data-testid={`button-eligibility-${scheme.id}`}
                              >
                                <CheckCircle className="w-4 h-4 mr-2" />
                                Check Eligibility
                              </Button>
                            </DialogTrigger>
                            <DialogContent>
                              <DialogHeader>
                                <DialogTitle>Eligibility Checker - {selectedScheme?.name}</DialogTitle>
                              </DialogHeader>
                              
                              <div className="space-y-4">
                                <p className="text-muted-foreground">
                                  To check your eligibility for this scheme, please review the criteria below:
                                </p>

                                {selectedScheme?.eligibilityCriteria && (
                                  <div className="p-4 border border-border rounded-lg">
                                    <h4 className="font-medium text-foreground mb-2">Eligibility Criteria:</h4>
                                    <p className="text-muted-foreground">{selectedScheme.eligibilityCriteria}</p>
                                  </div>
                                )}

                                <div className="bg-primary/5 p-4 rounded-lg">
                                  <p className="text-sm text-muted-foreground">
                                    <strong>Note:</strong> For detailed eligibility verification and application assistance, 
                                    please contact the Talati or visit the Gram Sabha office with required documents.
                                  </p>
                                </div>

                                <div className="flex justify-end space-x-2">
                                  <Button 
                                    variant="outline"
                                    onClick={() => setShowEligibilityDialog(false)}
                                    data-testid="button-close-eligibility"
                                  >
                                    Close
                                  </Button>
                                  <Button 
                                    onClick={() => window.location.href = "/contacts"}
                                    data-testid="button-contact-officials"
                                  >
                                    Contact Officials
                                  </Button>
                                </div>
                              </div>
                            </DialogContent>
                          </Dialog>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </section>

            {/* Inactive Schemes */}
            {inactiveSchemes.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  <FileText className="w-6 h-6 text-muted-foreground mr-2" />
                  Inactive Schemes ({inactiveSchemes.length})
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {inactiveSchemes.map((scheme) => (
                    <Card key={scheme.id} className="opacity-75" data-testid={`inactive-scheme-${scheme.id}`}>
                      <CardHeader>
                        <div className="flex items-start justify-between">
                          <CardTitle className="text-lg leading-tight">{scheme.name}</CardTitle>
                          <Badge variant="secondary" className="ml-2">
                            Inactive
                          </Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {scheme.description && (
                          <p className="text-sm text-muted-foreground">{scheme.description}</p>
                        )}

                        <div className="flex items-center text-sm text-muted-foreground">
                          <Users className="w-4 h-4 mr-2" />
                          <span>Beneficiaries: <span className="font-medium text-foreground">{scheme.beneficiaryCount}</span></span>
                        </div>

                        <Button 
                          variant="outline" 
                          size="sm" 
                          disabled
                          data-testid={`button-inactive-${scheme.id}`}
                        >
                          <FileText className="w-4 h-4 mr-2" />
                          Not Available
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
