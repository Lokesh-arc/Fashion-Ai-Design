import { useGetRecommendationHistory } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { formatTimestamp } from '../../constants/uploads';
import { Loader2, History, ChevronRight } from 'lucide-react';
import type { Recommendation } from '../../backend';
import { ScrollArea } from '@/components/ui/scroll-area';

interface HistoryListProps {
  selectedId?: string;
  onSelect: (recommendation: Recommendation) => void;
}

export default function HistoryList({ selectedId, onSelect }: HistoryListProps) {
  const { data: history, isLoading } = useGetRecommendationHistory();

  if (isLoading) {
    return (
      <Card className="shadow-soft">
        <CardContent className="py-16 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  if (!history || history.length === 0) {
    return (
      <Card className="shadow-soft">
        <CardContent className="py-16 text-center">
          <History className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
          <p className="text-muted-foreground font-light">No recommendations yet</p>
          <p className="text-sm text-muted-foreground font-light mt-2">
            Generate your first recommendation to see it here
          </p>
        </CardContent>
      </Card>
    );
  }

  // Sort by most recent first
  const sortedHistory = [...history].sort((a, b) => Number(b.createdAt - a.createdAt));

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="fashion-subheading">Past Recommendations</CardTitle>
        <CardDescription>
          {history.length} {history.length === 1 ? 'recommendation' : 'recommendations'}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-[600px]">
          <div className="space-y-1 p-4">
            {sortedHistory.map((rec) => (
              <Button
                key={rec.id}
                variant={selectedId === rec.id ? 'secondary' : 'ghost'}
                className="w-full justify-between h-auto py-3 px-4"
                onClick={() => onSelect(rec)}
              >
                <div className="flex flex-col items-start gap-1 flex-1 min-w-0">
                  <span className="font-medium truncate w-full text-left">{rec.occasion}</span>
                  <span className="text-xs text-muted-foreground">
                    {formatTimestamp(rec.createdAt)}
                  </span>
                </div>
                <ChevronRight className="h-4 w-4 ml-2 flex-shrink-0" />
              </Button>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}

