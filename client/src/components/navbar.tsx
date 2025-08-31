import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  return (
    <nav className="navbar-glass fixed top-0 left-0 right-0 z-50 theme-transition">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <Link href="/" className="navbar-brand flex items-center space-x-3">
            <div className="logo w-10 h-10 rounded-xl flex items-center justify-center relative overflow-hidden">
              <i className="fas fa-brain text-primary-foreground text-xl relative z-10"></i>
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Gemini AI</h1>
              <p className="text-xs text-muted-foreground">Advanced Assistant</p>
            </div>
          </Link>
          
          {!user && (
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="nav-link text-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg">Features</a>
              <a href="#how-it-works" className="nav-link text-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg">How it Works</a>
              <a href="#demo" className="nav-link text-foreground hover:text-primary transition-colors px-3 py-2 rounded-lg">Demo</a>
            </div>
          )}
          
          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                <Link href="/dashboard">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    Dashboard
                  </Button>
                </Link>
                <Link href="/chat">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                    Chat
                  </Button>
                </Link>
                <Button 
                  onClick={logout}
                  variant="ghost" 
                  className="text-muted-foreground hover:text-foreground"
                  data-testid="button-logout"
                >
                  <i className="fas fa-sign-out-alt mr-2"></i>
                  Logout
                </Button>
              </div>
            ) : (
              <>
                <Link href="/login">
                  <Button variant="ghost" className="text-muted-foreground hover:text-foreground" data-testid="button-login">
                    Sign In
                  </Button>
                </Link>
                <Link href="/register">
                  <Button className="btn-primary px-6 py-2 rounded-xl" data-testid="button-register">
                    Get Started
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
