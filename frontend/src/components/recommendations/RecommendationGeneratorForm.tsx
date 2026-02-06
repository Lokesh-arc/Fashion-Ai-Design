import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { useGenerateRecommendation } from '../../hooks/useQueries';
import { useListVisualInputs } from '../../hooks/useQueries';
import { useGetPreferences } from '../../hooks/useQueries';
import { toast } from 'sonner';
import { Loader2, Sparkles } from 'lucide-react';
import type { Recommendation } from '../../backend';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { AlertCircle } from 'lucide-react';

interface RecommendationGeneratorFormProps {
  onRecommendationGenerated: (recommendation: Recommendation) => void;
}

export default function RecommendationGeneratorForm({ onRecommendationGenerated }: RecommendationGeneratorFormProps) {
  const [occasion, setOccasion] = useState('');
  const [selectedVisualInputIds, setSelectedVisualInputIds] = useState<string[]>([]);
  
  const generateMutation = useGenerateRecommendation();
  const { data: visualInputs } = useListVisualInputs();
  const { data: preferences } = useGetPreferences();

  const toggleVisualInput = (id: string) => {
    setSelectedVisualInputIds(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (!occasion.trim()) {
      toast.error('Please enter an occasion');
      return;
    }

    if (!preferences) {
      toast.error('Please complete your preferences first');
      return;
    }

    try {
      const response = await generateMutation.mutateAsync({
        occasion: occasion.trim(),
        visualInputIds: selectedVisualInputIds,
      });
      
      onRecommendationGenerated(response.recommendation);
      toast.success('Recommendation generated successfully!');
    } catch (error: any) {
      if (error.message?.includes('No preferences found')) {
        toast.error('Please complete your preferences first');
      } else if (error.message?.includes('Unauthorized')) {
        toast.error('Please sign in to generate recommendations');
      } else {
        toast.error('Failed to generate recommendation');
      }
      console.error(error);
    }
  };

  return (
    <Card className="shadow-soft sticky top-24">
      <CardHeader>
        <CardTitle className="fashion-subheading">Generate</CardTitle>
        <CardDescription>
          Create personalized outfit recommendations
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {!preferences && (
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please complete your preferences before generating recommendations.
            </AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="occasion">Occasion</Label>
          <Input
            id="occasion"
            value={occasion}
            onChange={(e) => setOccasion(e.target.value)}
            placeholder="e.g., Work meeting, Date night, Casual outing"
            disabled={generateMutation.isPending}
          />
        </div>

        {visualInputs && visualInputs.length > 0 && (
          <div className="space-y-3">
            <Label>Consider Visual Inputs (Optional)</Label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {visualInputs.map((input) => (
                <div key={input.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={input.id}
                    checked={selectedVisualInputIds.includes(input.id)}
                    onCheckedChange={() => toggleVisualInput(input.id)}
                    disabled={generateMutation.isPending}
                  />
                  <label
                    htmlFor={input.id}
                    className="text-sm font-light cursor-pointer truncate flex-1"
                  >
                    {input.name}
                  </label>
                </div>
              ))}
            </div>
          </div>
        )}

        <Button
          onClick={handleGenerate}
          disabled={generateMutation.isPending || !preferences}
          className="w-full font-light tracking-wide"
          size="lg"
        >
          {generateMutation.isPending ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  );
}

