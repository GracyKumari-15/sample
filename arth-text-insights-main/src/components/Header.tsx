import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useSubscription } from '@/context/SubscriptionContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Switch } from '@/components/ui/switch';
import AuthModals from '@/components/AuthModals';

const Header = () => {
  const { isSubscriptionMode, toggleSubscriptionMode } = useSubscription();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const handleSwitchToSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const handleSwitchToLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  return (
    <header className="w-full bg-background/95 backdrop-blur-sm shadow-lg border-b border-border/10 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="text-3xl">📚</div>
            <span className="text-2xl arth-logo">Arth</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-4">
            <Button variant="outline" size="sm" onClick={() => setIsLoginOpen(true)}>
              Login
            </Button>
            <Button size="sm" onClick={() => setIsSignupOpen(true)}>
              Sign Up
            </Button>
            
            {/* Menu Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  <Menu className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-background/95 backdrop-blur-sm">
                <DropdownMenuItem asChild>
                  <Link to="/about" className="w-full">About Us</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/library" className="w-full">Library</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/feedback" className="w-full">Feedback</Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link to="/contact" className="w-full">Contact Us</Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <div className="px-2 py-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Subscription Mode</span>
                    <Switch
                      checked={isSubscriptionMode}
                      onCheckedChange={toggleSubscriptionMode}
                      className="ml-2"
                    />
                  </div>
                </div>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-border/10">
            <div className="flex flex-col space-y-2 pt-4">
              <Button variant="outline" size="sm" className="w-full" onClick={() => setIsLoginOpen(true)}>
                Login
              </Button>
              <Button size="sm" className="w-full" onClick={() => setIsSignupOpen(true)}>
                Sign Up
              </Button>
              <div className="border-t border-border/10 pt-2 mt-2">
                <Link to="/about" className="block py-2 px-2 hover:bg-muted rounded-md text-sm">
                  About Us
                </Link>
                <Link to="/library" className="block py-2 px-2 hover:bg-muted rounded-md text-sm">
                  Library
                </Link>
                <Link to="/feedback" className="block py-2 px-2 hover:bg-muted rounded-md text-sm">
                  Feedback
                </Link>
                <Link to="/contact" className="block py-2 px-2 hover:bg-muted rounded-md text-sm">
                  Contact Us
                </Link>
                <div className="flex items-center justify-between py-2 px-2">
                  <span className="text-sm font-medium">Subscription Mode</span>
                  <Switch
                    checked={isSubscriptionMode}
                    onCheckedChange={toggleSubscriptionMode}
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <AuthModals
        isLoginOpen={isLoginOpen}
        isSignupOpen={isSignupOpen}
        onLoginClose={() => setIsLoginOpen(false)}
        onSignupClose={() => setIsSignupOpen(false)}
        onSwitchToSignup={handleSwitchToSignup}
        onSwitchToLogin={handleSwitchToLogin}
      />
    </header>
  );
};

export default Header;