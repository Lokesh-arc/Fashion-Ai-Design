import { useEffect, useState } from 'react';
import { useGetPreferences, useSavePreferences } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import TagSelector from './TagSelector';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

const STYLE_TAGS = ['Casual', 'Formal', 'Business', 'Sporty', 'Bohemian', 'Minimalist', 'Vintage', 'Streetwear'];
const OCCASION_TAGS = ['Work', 'Casual', 'Formal', 'Party', 'Travel', 'Date Night', 'Gym', 'Beach'];
const COLOR_TAGS = ['Black', 'White', 'Navy', 'Gray', 'Beige', 'Brown', 'Red', 'Blue', 'Green', 'Pink'];

export default function PreferencesForm() {
  const { data: preferences, isLoading } = useGetPreferences();
  const savePreferences = useSavePreferences();

  const [styleKeywords, setStyleKeywords] = useState('');
  const [topSize, setTopSize] = useState('');
  const [bottomSize, setBottomSize] = useState('');
  const [shoeSize, setShoeSize] = useState('');
  const [occasions, setOccasions] = useState<string[]>([]);
  const [budgetRange, setBudgetRange] = useState('');
  const [preferredColors, setPreferredColors] = useState<string[]>([]);
  const [dislikedColors, setDislikedColors] = useState<string[]>([]);
  const [climateSeason, setClimateSeason] = useState('');
  const [constraints, setConstraints] = useState('');

  useEffect(() => {
    if (preferences) {
      setStyleKeywords(preferences.styleKeywords || '');
      setTopSize(preferences.topSize || '');
      setBottomSize(preferences.bottomSize || '');
      setShoeSize(preferences.shoeSize || '');
      setOccasions(preferences.occasions || []);
      setBudgetRange(preferences.budgetRange || '');
      setPreferredColors(preferences.preferredColors || []);
      setDislikedColors(preferences.dislikedColors || []);
      setClimateSeason(preferences.climateSeason || '');
      setConstraints(preferences.constraints || '');
    }
  }, [preferences]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await savePreferences.mutateAsync({
        styleKeywords,
        topSize: topSize || undefined,
        bottomSize: bottomSize || undefined,
        shoeSize: shoeSize || undefined,
        occasions,
        budgetRange: budgetRange || undefined,
        preferredColors,
        dislikedColors,
        climateSeason: climateSeason || undefined,
        constraints,
      });
      toast.success('Preferences saved successfully!');
    } catch (error: any) {
      if (error.message?.includes('Unauthorized')) {
        toast.error('Please sign in to save preferences');
      } else {
        toast.error('Failed to save preferences');
      }
      console.error(error);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="py-16 flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
        </CardContent>
      </Card>
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="fashion-subheading">Your Style Profile</CardTitle>
          <CardDescription>
            Complete your style profile to receive personalized recommendations
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Style Keywords */}
          <div className="space-y-3">
            <Label htmlFor="styleKeywords">Style Keywords</Label>
            <TagSelector
              availableTags={STYLE_TAGS}
              selectedTags={styleKeywords.split(',').map(s => s.trim()).filter(Boolean)}
              onTagsChange={(tags) => setStyleKeywords(tags.join(', '))}
            />
            <Input
              id="styleKeywords"
              value={styleKeywords}
              onChange={(e) => setStyleKeywords(e.target.value)}
              placeholder="e.g., Casual, Minimalist, Comfortable"
            />
          </div>

          <Separator />

          {/* Sizes */}
          <div className="grid md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="topSize">Top Size</Label>
              <Input
                id="topSize"
                value={topSize}
                onChange={(e) => setTopSize(e.target.value)}
                placeholder="e.g., M, L"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bottomSize">Bottom Size</Label>
              <Input
                id="bottomSize"
                value={bottomSize}
                onChange={(e) => setBottomSize(e.target.value)}
                placeholder="e.g., 32, 34"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="shoeSize">Shoe Size</Label>
              <Input
                id="shoeSize"
                value={shoeSize}
                onChange={(e) => setShoeSize(e.target.value)}
                placeholder="e.g., 9, 10"
              />
            </div>
          </div>

          <Separator />

          {/* Occasions */}
          <div className="space-y-3">
            <Label>Typical Occasions</Label>
            <TagSelector
              availableTags={OCCASION_TAGS}
              selectedTags={occasions}
              onTagsChange={setOccasions}
            />
          </div>

          <Separator />

          {/* Budget */}
          <div className="space-y-2">
            <Label htmlFor="budgetRange">Budget Range</Label>
            <Input
              id="budgetRange"
              value={budgetRange}
              onChange={(e) => setBudgetRange(e.target.value)}
              placeholder="e.g., $50-$200, Budget-friendly, Luxury"
            />
          </div>

          <Separator />

          {/* Colors */}
          <div className="space-y-4">
            <div className="space-y-3">
              <Label>Preferred Colors</Label>
              <TagSelector
                availableTags={COLOR_TAGS}
                selectedTags={preferredColors}
                onTagsChange={setPreferredColors}
              />
            </div>
            <div className="space-y-3">
              <Label>Disliked Colors</Label>
              <TagSelector
                availableTags={COLOR_TAGS}
                selectedTags={dislikedColors}
                onTagsChange={setDislikedColors}
              />
            </div>
          </div>

          <Separator />

          {/* Climate/Season */}
          <div className="space-y-2">
            <Label htmlFor="climateSeason">Climate / Season</Label>
            <Input
              id="climateSeason"
              value={climateSeason}
              onChange={(e) => setClimateSeason(e.target.value)}
              placeholder="e.g., Warm, Cold, Tropical, Four Seasons"
            />
          </div>

          <Separator />

          {/* Constraints */}
          <div className="space-y-2">
            <Label htmlFor="constraints">Additional Constraints</Label>
            <Textarea
              id="constraints"
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              placeholder="e.g., Vegan materials only, No synthetic fabrics, Modest clothing"
              rows={3}
            />
          </div>

          <Button 
            type="submit" 
            disabled={savePreferences.isPending}
            className="w-full font-light tracking-wide"
            size="lg"
          >
            {savePreferences.isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              'Save Preferences'
            )}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}

