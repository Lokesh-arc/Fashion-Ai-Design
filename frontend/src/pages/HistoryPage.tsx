import { useState } from 'react';
import AuthGate from '../components/auth/AuthGate';
import ProfileSetupDialog from '../components/auth/ProfileSetupDialog';
import HistoryList from '../components/history/HistoryList';
import HistoryDetail from '../components/history/HistoryDetail';
import { useGetCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import type { Recommendation } from '../backend';

export default function HistoryPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [selectedRecommendation, setSelectedRecommendation] = useState<Recommendation | null>(null);
  
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <AuthGate>
      <ProfileSetupDialog open={showProfileSetup} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="fashion-heading mb-2">Recommendation History</h1>
            <p className="text-muted-foreground font-light">
              View and revisit your past fashion recommendations.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <HistoryList 
                selectedId={selectedRecommendation?.id}
                onSelect={setSelectedRecommendation}
              />
            </div>

            <div className="lg:col-span-2">
              <HistoryDetail recommendation={selectedRecommendation} />
            </div>
          </div>
        </div>
      </div>
    </AuthGate>
  );
}

