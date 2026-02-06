import { Link, useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { useQueryClient } from '@tanstack/react-query';
import { Sparkles, User } from 'lucide-react';

export default function AppHeader() {
  const navigate = useNavigate();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const { data: userProfile } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const disabled = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/recommendations' });
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <Link to="/recommendations" className="flex items-center gap-3">
            <img 
              src="/assets/generated/stylesense-logo.dim_512x256.png" 
              alt="StyleSense" 
              className="h-8 w-auto"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            <Link to="/recommendations">
              {({ isActive }) => (
                <Button 
                  variant={isActive ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="font-light tracking-wide"
                >
                  Recommendations
                </Button>
              )}
            </Link>
            <Link to="/preferences">
              {({ isActive }) => (
                <Button 
                  variant={isActive ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="font-light tracking-wide"
                >
                  Preferences
                </Button>
              )}
            </Link>
            <Link to="/visual-inputs">
              {({ isActive }) => (
                <Button 
                  variant={isActive ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="font-light tracking-wide"
                >
                  Visual Inputs
                </Button>
              )}
            </Link>
            <Link to="/history">
              {({ isActive }) => (
                <Button 
                  variant={isActive ? 'secondary' : 'ghost'} 
                  size="sm"
                  className="font-light tracking-wide"
                >
                  History
                </Button>
              )}
            </Link>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated && userProfile && (
              <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span className="font-light">{userProfile.name}</span>
              </div>
            )}
            <Button
              onClick={handleAuth}
              disabled={disabled}
              variant={isAuthenticated ? 'outline' : 'default'}
              size="sm"
              className="font-light tracking-wide"
            >
              {loginStatus === 'logging-in' ? 'Signing in...' : isAuthenticated ? 'Sign Out' : 'Sign In'}
            </Button>
          </div>
        </div>

        {/* Mobile navigation */}
        <nav className="md:hidden flex items-center gap-1 mt-3 overflow-x-auto pb-1">
          <Link to="/recommendations">
            {({ isActive }) => (
              <Button 
                variant={isActive ? 'secondary' : 'ghost'} 
                size="sm"
                className="font-light tracking-wide whitespace-nowrap"
              >
                Recommendations
              </Button>
            )}
          </Link>
          <Link to="/preferences">
            {({ isActive }) => (
              <Button 
                variant={isActive ? 'secondary' : 'ghost'} 
                size="sm"
                className="font-light tracking-wide whitespace-nowrap"
              >
                Preferences
              </Button>
            )}
          </Link>
          <Link to="/visual-inputs">
            {({ isActive }) => (
              <Button 
                variant={isActive ? 'secondary' : 'ghost'} 
                size="sm"
                className="font-light tracking-wide whitespace-nowrap"
              >
                Visual Inputs
              </Button>
            )}
          </Link>
          <Link to="/history">
            {({ isActive }) => (
              <Button 
                variant={isActive ? 'secondary' : 'ghost'} 
                size="sm"
                className="font-light tracking-wide whitespace-nowrap"
              >
                History
              </Button>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
}

