import { useQuery } from "@tanstack/react-query";
import NavigationHeader from "@/components/navigation-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Phone, Mail, MapPin, Clock, User, Users, AlertTriangle, Briefcase } from "lucide-react";
import type { Contact } from "@shared/schema";

export default function Contacts() {
  const { data: contacts = [], isLoading } = useQuery<Contact[]>({
    queryKey: ["/api/contacts"],
  });

  const officialContacts = contacts.filter(contact => contact.type === 'official');
  const emergencyContacts = contacts.filter(contact => contact.type === 'emergency');
  const serviceContacts = contacts.filter(contact => contact.type === 'service');

  const getContactIcon = (position?: string) => {
    if (!position) return <User className="w-5 h-5" />;
    
    const pos = position.toLowerCase();
    if (pos.includes('sarpanch')) return <Users className="w-5 h-5" />;
    if (pos.includes('talati')) return <Briefcase className="w-5 h-5" />;
    if (pos.includes('sevak')) return <User className="w-5 h-5" />;
    return <User className="w-5 h-5" />;
  };

  const getContactColor = (type: string, position?: string) => {
    if (type === 'emergency') return 'text-destructive';
    if (position?.toLowerCase().includes('sarpanch')) return 'text-primary';
    if (position?.toLowerCase().includes('talati')) return 'text-secondary';
    return 'text-accent';
  };

  const ContactCard = ({ contact, testIdPrefix }: { contact: Contact; testIdPrefix: string }) => (
    <Card className="hover:shadow-md transition-shadow" data-testid={`${testIdPrefix}-${contact.id}`}>
      <CardContent className="p-6">
        <div className="flex items-start space-x-4">
          <div className={`w-12 h-12 bg-current/10 rounded-lg flex items-center justify-center ${getContactColor(contact.type || 'official', contact.position || undefined)}`}>
            {getContactIcon(contact.position || undefined)}
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-foreground">{contact.name}</h3>
              {contact.isActive ? (
                <Badge className="bg-secondary/10 text-secondary">Active</Badge>
              ) : (
                <Badge variant="outline">Inactive</Badge>
              )}
            </div>
            
            {contact.position && (
              <p className="text-sm font-medium text-muted-foreground mb-2">{contact.position}</p>
            )}
            
            {contact.department && (
              <p className="text-xs text-muted-foreground mb-3">{contact.department}</p>
            )}

            <div className="space-y-2">
              {contact.phone && (
                <div className="flex items-center text-sm">
                  <Phone className="w-4 h-4 mr-2 text-muted-foreground" />
                  <a 
                    href={`tel:${contact.phone}`}
                    className="text-foreground hover:text-primary transition-colors"
                    data-testid={`phone-${contact.id}`}
                  >
                    {contact.phone}
                  </a>
                </div>
              )}
              
              {contact.email && (
                <div className="flex items-center text-sm">
                  <Mail className="w-4 h-4 mr-2 text-muted-foreground" />
                  <a 
                    href={`mailto:${contact.email}`}
                    className="text-foreground hover:text-primary transition-colors"
                    data-testid={`email-${contact.id}`}
                  >
                    {contact.email}
                  </a>
                </div>
              )}
              
              {contact.address && (
                <div className="flex items-start text-sm">
                  <MapPin className="w-4 h-4 mr-2 text-muted-foreground mt-0.5" />
                  <span className="text-muted-foreground">{contact.address}</span>
                </div>
              )}
              
              {contact.availability && (
                <div className="flex items-center text-sm">
                  <Clock className="w-4 h-4 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">{contact.availability}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="min-h-screen bg-background">
      <NavigationHeader />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Contact Information</h1>
          <p className="text-muted-foreground">
            Get in touch with village officials and emergency services
          </p>
        </div>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="text-muted-foreground">Loading contacts...</div>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Emergency Contacts */}
            <section>
              <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                  <CardTitle className="flex items-center text-destructive">
                    <AlertTriangle className="w-6 h-6 mr-2" />
                    Emergency Numbers
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                    <div className="p-4 bg-background rounded-lg border">
                      <div className="text-2xl font-bold text-destructive mb-1">100</div>
                      <div className="text-sm text-muted-foreground">Police</div>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <div className="text-2xl font-bold text-destructive mb-1">101</div>
                      <div className="text-sm text-muted-foreground">Fire</div>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <div className="text-2xl font-bold text-destructive mb-1">108</div>
                      <div className="text-sm text-muted-foreground">Ambulance</div>
                    </div>
                    <div className="p-4 bg-background rounded-lg border">
                      <div className="text-2xl font-bold text-destructive mb-1">1070</div>
                      <div className="text-sm text-muted-foreground">Disaster</div>
                    </div>
                  </div>
                  
                  {emergencyContacts.length > 0 && (
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                      {emergencyContacts.map((contact) => (
                        <ContactCard 
                          key={contact.id} 
                          contact={contact} 
                          testIdPrefix="emergency-contact"
                        />
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </section>

            {/* Official Contacts */}
            <section>
              <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                <Users className="w-6 h-6 text-primary mr-2" />
                Village Officials
              </h2>
              
              {officialContacts.length === 0 ? (
                <Card>
                  <CardContent className="py-12 text-center">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground">No official contacts available</p>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {officialContacts.map((contact) => (
                    <ContactCard 
                      key={contact.id} 
                      contact={contact} 
                      testIdPrefix="official-contact"
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Service Contacts */}
            {serviceContacts.length > 0 && (
              <section>
                <h2 className="text-2xl font-semibold text-foreground mb-4 flex items-center">
                  <Briefcase className="w-6 h-6 text-secondary mr-2" />
                  Service Contacts
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {serviceContacts.map((contact) => (
                    <ContactCard 
                      key={contact.id} 
                      contact={contact} 
                      testIdPrefix="service-contact"
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Help Information */}
            <section>
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="flex items-center text-primary">
                    <Phone className="w-6 h-6 mr-2" />
                    Need Help?
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-medium text-foreground mb-2">General Support</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div>Help Desk: <span className="font-medium text-foreground">1800-XXX-XXXX</span></div>
                        <div>Email: <span className="font-medium text-foreground">support@gramsabha.gov.in</span></div>
                        <div>Hours: 9:00 AM - 6:00 PM (Mon-Fri)</div>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-2">Office Location</h4>
                      <div className="space-y-1 text-sm text-muted-foreground">
                        <div>Gram Panchayat Office</div>
                        <div>Shanti Nagar Village</div>
                        <div>Rajkot District, Gujarat</div>
                        <div>PIN: 360001</div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Button variant="outline" size="sm" data-testid="button-call-support">
                      <Phone className="w-4 h-4 mr-2" />
                      Call Support
                    </Button>
                    <Button variant="outline" size="sm" data-testid="button-email-support">
                      <Mail className="w-4 h-4 mr-2" />
                      Email Support
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}
