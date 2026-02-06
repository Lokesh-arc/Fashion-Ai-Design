import AuthGate from '../components/auth/AuthGate';
import ProfileSetupDialog from '../components/auth/ProfileSetupDialog';
import PreferencesForm from '../components/preferences/PreferencesForm';
import { useGetCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function PreferencesPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <AuthGate>
      <ProfileSetupDialog open={showProfileSetup} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <h1 className="fashion-heading mb-2">Fashion Preferences</h1>
            <p className="text-muted-foreground font-light">
              Tell us about your style preferences to get personalized recommendations.
            </p>
          </div>
          <PreferencesForm />
        </div>
      </div>
    </AuthGate>
  );
}

