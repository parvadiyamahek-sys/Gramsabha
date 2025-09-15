import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Landmark, Globe, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function NavigationHeader() {
  const [location] = useLocation();
  const { user, isAuthenticated } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", href: "/", current: location === "/" },
    { name: "Meetings", href: "/meetings", current: location === "/meetings" },
    { name: "Schemes", href: "/schemes", current: location === "/schemes" },
    { name: "Projects", href: "/projects", current: location === "/projects" },
    { name: "Complaints", href: "/complaints", current: location === "/complaints" },
    { name: "Records", href: "/records", current: location === "/records" },
    { name: "Contacts", href: "/contacts", current: location === "/contacts" },
  ];

  const handleLogout = () => {
    window.location.href = "/api/logout";
  };

  return (
    <header className="bg-card shadow-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            {/* Village logo */}
            <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
              <Landmark className="text-primary-foreground text-xl" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground" data-testid="text-village-name">
                Shanti Nagar
              </h1>
              <p className="text-sm text-muted-foreground" data-testid="text-village-location">
                Rajkot District, Gujarat
              </p>
            </div>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-6">
            {navigation.map((item) => (
              <Link key={item.name} href={item.href}>
                <a
                  className={`${
                    item.current
                      ? "text-primary font-medium border-b-2 border-primary pb-1"
                      : "text-muted-foreground hover:text-foreground"
                  } transition-colors`}
                  data-testid={`link-${item.name.toLowerCase()}`}
                >
                  {item.name}
                </a>
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center space-x-3">
            <Button
              variant="ghost"
              size="sm"
              className="text-muted-foreground hover:text-foreground"
              data-testid="button-language"
            >
              <Globe className="w-4 h-4 mr-2" />
              Language
            </Button>
            
            {isAuthenticated ? (
              <div className="flex items-center space-x-3">
{user && (
                  <div className="hidden sm:block text-sm">
                    <span className="text-foreground">
                      {String((user as any)?.firstName || (user as any)?.email || "User")}
                    </span>
                  </div>
                )}
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  size="sm"
                  data-testid="button-logout"
                >
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                onClick={() => window.location.href = "/api/login"}
                size="sm"
                data-testid="button-login"
              >
                Login
              </Button>
            )}

            {/* Mobile menu button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="md:hidden"
                  data-testid="button-mobile-menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-64">
                <div className="py-4 space-y-2">
                  {navigation.map((item) => (
                    <Link key={item.name} href={item.href}>
                      <a
                        className={`block px-3 py-2 rounded-md text-sm ${
                          item.current
                            ? "text-primary font-medium bg-primary/10"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted"
                        }`}
                        onClick={() => setMobileMenuOpen(false)}
                        data-testid={`mobile-link-${item.name.toLowerCase()}`}
                      >
                        {item.name}
                      </a>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
