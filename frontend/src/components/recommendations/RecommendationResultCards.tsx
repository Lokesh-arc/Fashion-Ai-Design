import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import type { Recommendation } from '../../backend';
import { formatTimestamp } from '../../constants/uploads';
import { Sparkles, TrendingUp, Lightbulb } from 'lucide-react';

interface RecommendationResultCardsProps {
  recommendation: Recommendation;
}

export default function RecommendationResultCards({ recommendation }: RecommendationResultCardsProps) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-start justify-between">
            <div>
              <CardTitle className="fashion-subheading">{recommendation.occasion}</CardTitle>
              <CardDescription className="mt-1">
                Generated {formatTimestamp(recommendation.createdAt)}
              </CardDescription>
            </div>
            <Badge variant="secondary" className="font-light">
              {recommendation.outfits.length} {recommendation.outfits.length === 1 ? 'Outfit' : 'Outfits'}
            </Badge>
          </div>
        </CardHeader>
      </Card>

      {/* Outfits */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          Outfit Recommendations
        </h3>
        <div className="grid gap-4">
          {recommendation.outfits.map((outfit, index) => (
            <Card key={index} className="shadow-soft">
              <CardHeader>
                <CardTitle className="text-lg font-medium">{outfit.description}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Items</h4>
                  <div className="flex flex-wrap gap-2">
                    {outfit.items.map((item, i) => (
                      <Badge key={i} variant="outline">{item}</Badge>
                    ))}
                  </div>
                </div>

                {outfit.accessories.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Accessories</h4>
                    <div className="flex flex-wrap gap-2">
                      {outfit.accessories.map((accessory, i) => (
                        <Badge key={i} variant="secondary">{accessory}</Badge>
                      ))}
                    </div>
                  </div>
                )}

                {outfit.colorScheme.length > 0 && (
                  <div>
                    <h4 className="text-sm font-medium text-muted-foreground mb-2">Color Scheme</h4>
                    <div className="flex flex-wrap gap-2">
                      {outfit.colorScheme.map((color, i) => (
                        <Badge key={i} className="bg-accent/20 text-accent-foreground border-accent/30">
                          {color}
                        </Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Styling Guidance */}
      {recommendation.stylingGuidance && (
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-accent" />
              Styling Guidance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground font-light leading-relaxed">
              {recommendation.stylingGuidance}
            </p>
          </CardContent>
        </Card>
      )}

      {/* Trend Insights */}
      {recommendation.trendInsights && (
        <Card className="shadow-soft">
          <CardHeader>
            <CardTitle className="text-lg font-medium flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-accent" />
              Trend Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground font-light leading-relaxed">
              {recommendation.trendInsights}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

