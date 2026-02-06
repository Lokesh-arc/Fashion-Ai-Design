import { Card, CardContent } from '@/components/ui/card';
import RecommendationResultCards from '../recommendations/RecommendationResultCards';
import type { Recommendation } from '../../backend';
import { FileText } from 'lucide-react';

interface HistoryDetailProps {
  recommendation: Recommendation | null;
}

export default function HistoryDetail({ recommendation }: HistoryDetailProps) {
  if (!recommendation) {
    return (
      <Card className="shadow-soft">
        <CardContent className="py-16 text-center">
          <FileText className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-light">Select a recommendation to view details</p>
        </CardContent>
      </Card>
    );
  }

  return <RecommendationResultCards recommendation={recommendation} />;
}

