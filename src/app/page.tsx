import FdCalculator from '@/components/fd-calculator';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-primary font-headline">
            Smart FD Calculator
          </h1>
          <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
            An intuitive tool to calculate your Fixed Deposit returns and get AI-powered recommendations for the best investment plans.
          </p>
        </header>
        <FdCalculator />
      </div>
       <footer className="text-center mt-8 text-sm text-muted-foreground">
          <p>Built for you by an expert financial AI.</p>
        </footer>
    </main>
  );
}
