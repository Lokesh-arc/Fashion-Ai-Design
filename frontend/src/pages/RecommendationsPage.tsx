import { useState } from 'react';
import AuthGate from '../components/auth/AuthGate';
import ProfileSetupDialog from '../components/auth/ProfileSetupDialog';
import RecommendationGeneratorForm from '../components/recommendations/RecommendationGeneratorForm';
import RecommendationResultCards from '../components/recommendations/RecommendationResultCards';
import { useGetCallerUserProfile } from '../hooks/useCurrentUserProfile';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import type { Recommendation } from '../backend';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function RecommendationsPage() {
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const [currentRecommendation, setCurrentRecommendation] = useState<Recommendation | null>(null);
  
  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  return (
    <AuthGate>
      <ProfileSetupDialog open={showProfileSetup} />
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="mb-8">
            <h1 className="fashion-heading mb-2">Fashion Recommendations</h1>
            <p className="text-muted-foreground font-light">
              Generate personalized outfit recommendations based on your preferences and style.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
              <RecommendationGeneratorForm onRecommendationGenerated={setCurrentRecommendation} />
            </div>

            <div className="lg:col-span-2">
              {currentRecommendation ? (
                <RecommendationResultCards recommendation={currentRecommendation} />
              ) : (
                <Card className="shadow-soft">
                  <CardContent className="py-16 text-center">
                    <div className="max-w-md mx-auto space-y-6">
                      <img 
                        src="/assets/generated/stylesense-hero.dim_1600x900.png" 
                        alt="StyleSense" 
                        className="w-full rounded-lg opacity-80"
                      />
                      <div className="space-y-2">
                        <div className="flex items-center justify-center gap-2 text-muted-foreground">
                          <Sparkles className="h-5 w-5" />
                          <p className="font-light">Generate your first recommendation</p>
                        </div>
                        <p className="text-sm text-muted-foreground font-light">
                          Select an occasion and click Generate to receive personalized outfit suggestions
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </div>
    </AuthGate>
  );
}

