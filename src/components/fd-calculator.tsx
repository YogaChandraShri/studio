"use client";

import { useState, useMemo } from 'react';
import { addMonths, format } from 'date-fns';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Button } from '@/components/ui/button';
import {
  INITIAL_AMOUNT,
  INITIAL_TENURE,
  INITIAL_FREQUENCY,
  MAX_AMOUNT,
  MIN_AMOUNT,
  AMOUNT_STEP,
  MAX_TENURE,
  MIN_TENURE,
  TENURE_STEP,
  getInterestRate,
  PaymentFrequency,
} from '@/lib/constants';
import {
  Wallet,
  CalendarDays,
  Percent,
  TrendingUp,
  CalendarCheck2,
  RotateCw,
  Landmark
} from 'lucide-react';
import Speedometer from './speedometer';
import RecommendationTool from './recommendation-tool';

export default function FdCalculator() {
  const [amount, setAmount] = useState(INITIAL_AMOUNT);
  const [tenure, setTenure] = useState(INITIAL_TENURE);
  const [frequency, setFrequency] = useState<PaymentFrequency>(INITIAL_FREQUENCY);

  const {
    interestRate,
    maturityValue,
    totalInterest,
    maturityDate,
    periodicPayout,
  } = useMemo(() => {
    const rate = getInterestRate(tenure);
    const principal = amount;
    const years = tenure / 12;
    const annualRate = rate / 100;

    let calculatedMaturityValue = principal;
    let calculatedTotalInterest = 0;
    let payout = 0;

    if (frequency === 'On Maturity') {
      calculatedMaturityValue = principal * Math.pow(1 + annualRate / 4, 4 * years);
      calculatedTotalInterest = calculatedMaturityValue - principal;
    } else {
      calculatedTotalInterest = principal * annualRate * years;
      if (frequency === 'Monthly') {
        payout = principal * annualRate / 12;
      } else if (frequency === 'Quarterly') {
        payout = principal * annualRate / 4;
      }
    }

    const calculatedMaturityDate = format(addMonths(new Date(), tenure), 'dd MMM yyyy');

    return {
      interestRate: rate,
      maturityValue: calculatedMaturityValue,
      totalInterest: calculatedTotalInterest,
      maturityDate: calculatedMaturityDate,
      periodicPayout: payout,
    };
  }, [amount, tenure, frequency]);

  const handleReset = () => {
    setAmount(INITIAL_AMOUNT);
    setTenure(INITIAL_TENURE);
    setFrequency(INITIAL_FREQUENCY);
  };
  
  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Landmark className="text-primary" />
            Investment Details
          </CardTitle>
          <CardDescription>
            Adjust the sliders to match your investment goals.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="amount" className="flex items-center gap-2 text-md">
                <Wallet size={18} />
                Investment Amount
              </Label>
              <span className="font-semibold text-lg text-primary">{formatCurrency(amount)}</span>
            </div>
            <Slider
              id="amount"
              min={MIN_AMOUNT}
              max={MAX_AMOUNT}
              step={AMOUNT_STEP}
              value={[amount]}
              onValueChange={(value) => setAmount(value[0])}
            />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <Label htmlFor="tenure" className="flex items-center gap-2 text-md">
                <CalendarDays size={18} />
                Investment Tenure
              </Label>
              <span className="font-semibold text-lg text-primary">{tenure} months</span>
            </div>
            <Slider
              id="tenure"
              min={MIN_TENURE}
              max={MAX_TENURE}
              step={TENURE_STEP}
              value={[tenure]}
              onValueChange={(value) => setTenure(value[0])}
            />
          </div>
          <div className="space-y-4">
            <Label className="text-md">Payout Frequency</Label>
            <RadioGroup
              value={frequency}
              onValueChange={(value: PaymentFrequency) => setFrequency(value)}
              className="flex flex-col sm:flex-row gap-4"
            >
              {(['On Maturity', 'Monthly', 'Quarterly'] as PaymentFrequency[]).map((option) => (
                <div key={option} className="flex items-center space-x-2">
                  <RadioGroupItem value={option} id={option} />
                  <Label htmlFor={option} className="font-normal">{option}</Label>
                </div>
              ))}
            </RadioGroup>
          </div>
          <Button onClick={handleReset} variant="secondary" className="w-full sm:w-auto group">
            <RotateCw className="transition-transform group-hover:rotate-[-90deg]" /> Reset
          </Button>
        </CardContent>
      </Card>

      <div className="space-y-6 lg:space-y-8">
        <Card className="shadow-lg text-center">
          <CardHeader>
            <CardTitle>Maturity Amount</CardTitle>
            <CardDescription>
              Final amount you will receive on maturity.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Speedometer
              value={maturityValue}
              min={amount}
              max={amount * (1 + (interestRate / 100) * (MAX_TENURE/12)) }
            />
             <p className="text-4xl font-bold text-primary mt-4 tracking-tight">
              {formatCurrency(maturityValue)}
            </p>
          </CardContent>
        </Card>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="shadow-md">
              <CardHeader className="p-4">
                <CardDescription className="flex items-center gap-2"><Percent size={16}/> Interest Rate</CardDescription>
                <CardTitle className="text-2xl">{interestRate.toFixed(2)}%</CardTitle>
              </CardHeader>
            </Card>
            <Card className="shadow-md">
              <CardHeader className="p-4">
                <CardDescription className="flex items-center gap-2"><TrendingUp size={16}/> Total Interest</CardDescription>
                <CardTitle className="text-2xl">{formatCurrency(totalInterest)}</CardTitle>
              </CardHeader>
            </Card>
            <Card className="shadow-md">
              <CardHeader className="p-4">
                <CardDescription className="flex items-center gap-2"><CalendarCheck2 size={16}/> Maturity Date</CardDescription>
                <CardTitle className="text-2xl">{maturityDate}</CardTitle>
              </CardHeader>
            </Card>
        </div>
        
        {frequency !== 'On Maturity' && (
          <Card className="shadow-md bg-primary/10">
            <CardHeader>
              <CardTitle className="text-lg">Periodic Payout</CardTitle>
              <CardDescription>
                Interest paid out {frequency === 'Monthly' ? 'every month' : 'every quarter'}. The principal amount of {formatCurrency(amount)} will be returned on maturity.
              </CardDescription>
              <p className="text-2xl font-bold text-primary pt-2">{formatCurrency(periodicPayout)}</p>
            </CardHeader>
          </Card>
        )}
        
        <RecommendationTool amount={amount} tenure={tenure} frequency={frequency} />
      </div>
    </div>
  );
}
