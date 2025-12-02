import {
  ArrowRight,
  Check,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const PortfolioDashboard = () => {
  const barHeights = [30, 45, 35, 60, 50, 70, 65, 85, 75, 90, 80, 100];

  return (
    <div className="relative">
      <div className="relative z-10 rounded-2xl border border-white/10 bg-secondary/50 p-6 md:p-8">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-400">Your Portfolio</p>
            <p className="text-3xl font-bold text-white">$24,567.89</p>
            <p className="text-sm text-primary">+18.4% all time</p>
          </div>
          <div className="text-right">
            <p className="text-sm text-slate-400">Total Invested</p>
            <p className="text-lg font-semibold text-white">$18,000</p>
          </div>
        </div>

        <div className="mt-8 h-40 flex items-end justify-between gap-1">
          {barHeights.map((height, index) => (
            <div
              key={index}
              className="w-full bg-primary rounded-t-md opacity-70 hover:opacity-100 transition-opacity"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>

        <div className="mt-6 pt-6 border-t border-white/10 grid grid-cols-3 text-center">
          <div>
            <p className="text-xs text-slate-400">Avg Buy Price</p>
            <p className="text-sm font-semibold text-white">$42,350</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Total Buys</p>
            <p className="text-sm font-semibold text-white">52</p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Next Buy</p>
            <p className="text-sm font-semibold text-white">2 days</p>
          </div>
        </div>
      </div>
      <div className="absolute -top-4 -right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-lg animate-bounce">
        <Check className="h-6 w-6 text-white" />
      </div>
      <div className="absolute -bottom-4 -left-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 shadow-lg">
        <TrendingUp className="h-6 w-6 text-white" />
      </div>
    </div>
  );
};

export const Hero = () => {
  return (
    <section className="container mx-auto px-4 md:px-6 py-20 md:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="flex flex-col gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-sm text-primary self-start">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            8,900+ users actively DCA-ing
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white text-balance">
            Automate Your <span className="text-primary">Crypto DCA</span> Strategy
          </h1>
          <p className="text-lg md:text-xl text-slate-300 text-balance">
            Set your strategy once. Our smart contracts handle recurring
            purchases across top DEXes automatically. No stress, no FOMO, just
            consistent investing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Wallet className="mr-2 h-5 w-5" />
              Connect Wallet
            </Button>
            <Button size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 hover:text-white">
              Launch App
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          <div className="flex items-center gap-6 mt-4">
            {["No KYC required", "Non-custodial", "Audited contracts"].map(
              (text) => (
                <div key={text} className="flex items-center gap-2 text-sm text-slate-400">
                  <Check className="h-4 w-4 text-primary" />
                  {text}
                </div>
              )
            )}
          </div>
        </div>
        <PortfolioDashboard />
      </div>
    </section>
  );
};