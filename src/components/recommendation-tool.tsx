"use client";

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { getRecommendationAction } from '@/app/actions';
import type { PaymentFrequency } from '@/lib/constants';
import { Sparkles, Loader2, Bot } from 'lucide-react';

interface RecommendationToolProps {
  amount: number;
  tenure: number;
  frequency: PaymentFrequency;
}

export default function RecommendationTool({ amount, tenure, frequency }: RecommendationToolProps) {
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState('');
  const { toast } = useToast();

  const handleGetRecommendation = async () => {
    setLoading(true);
    setRecommendation('');
    const result = await getRecommendationAction({
      investmentAmount: amount,
      tenure,
      paymentFrequency: frequency,
    });

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: result.error,
      });
    } else if (result.recommendation) {
      setRecommendation(result.recommendation);
    }
    setLoading(false);
  };

  return (
    <Card className="shadow-lg bg-accent/10">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Sparkles className="text-primary" />
          AI Financial Advisor
        </CardTitle>
        <CardDescription>
          Get a personalized FD plan recommendation based on your inputs.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!recommendation && (
           <Button
            onClick={handleGetRecommendation}
            disabled={loading}
            className="w-full bg-accent text-accent-foreground hover:bg-accent/90"
          >
            {loading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <><Sparkles className="mr-2 h-4 w-4" /> Get AI Recommendation</>
            )}
          </Button>
        )}
        {recommendation && (
          <div className="mt-4 p-4 border-l-4 border-primary bg-background rounded-r-lg space-y-4">
            <div className="flex items-start gap-3">
              <Bot className="text-primary flex-shrink-0 mt-1" size={20} />
              <p className="text-sm text-foreground">{recommendation}</p>
            </div>
            <Button variant="link" onClick={() => setRecommendation('')} className="p-0 h-auto">
              Clear recommendation
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
