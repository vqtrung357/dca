import { Button } from "@/components/ui/button";

export const FinalCta = () => {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="text-3xl md:text-5xl font-bold text-white text-balance">
          Start Building Your Portfolio Today
        </h2>
        <p className="mt-4 text-lg text-slate-300 max-w-2xl mx-auto text-balance">
          Join thousands of users automating their crypto investments and
          achieving their financial goals with consistency.
        </p>
        <Button size="lg" className="mt-8 bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6">
          Get Started Now
        </Button>
        <p className="mt-4 text-sm text-slate-400">
          No credit card required • Non-custodial • 2 minute setup
        </p>
      </div>
    </section>
  );
};