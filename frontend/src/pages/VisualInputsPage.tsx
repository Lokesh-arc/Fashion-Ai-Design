import AuthGate from '../components/auth/AuthGate';
import ProfileSetupDialog from '../components/auth/ProfileSetupDialog';
import VisualInputUploader from '../components/visual-inputs/VisualInputUploader';
import VisualInputsList from '../components/visual-inputs/VisualInputsList';
import { useGetCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { MAX_IMAGE_BYTES_DISPLAY } from '../constants/uploads';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function VisualInputsPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <AuthGate>
      <ProfileSetupDialog open={showProfileSetup} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="mb-8">
            <h1 className="fashion-heading mb-2">Visual Inputs</h1>
            <p className="text-muted-foreground font-light mb-4">
              Upload images of your wardrobe, favorite outfits, or style inspiration to enhance your recommendations.
            </p>
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Maximum upload size: <strong>{MAX_IMAGE_BYTES_DISPLAY}</strong> per image
              </AlertDescription>
            </Alert>
          </div>
          
          <div className="space-y-8">
            <VisualInputUploader />
            <VisualInputsList />
          </div>
        </div>
      </div>
    </AuthGate>
  );
}

