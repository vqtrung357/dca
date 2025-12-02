import { Badge } from "@/components/ui/badge";

const plans = [
  {
    interval: "Daily",
    frequency: "365 times/year",
    bestFor: "Maximum averaging",
    popular: true,
  },
  {
    interval: "Weekly",
    frequency: "52 times/year",
    bestFor: "Balanced approach",
    popular: false,
  },
  {
    interval: "Bi-weekly",
    frequency: "26 times/year",
    bestFor: "Lower gas fees",
    popular: false,
  },
  {
    interval: "Monthly",
    frequency: "12 times/year",
    bestFor: "Long-term holders",
    popular: false,
  },
];

const PlanCard = ({
  interval,
  frequency,
  bestFor,
  popular,
}: {
  interval: string;
  frequency: string;
  bestFor: string;
  popular: boolean;
}) => (
  <div className="relative rounded-lg border border-white/10 bg-secondary/30 p-6 transition-all hover:border-primary hover:scale-105">
    {popular && (
      <Badge className="absolute -top-3 right-4 bg-primary text-primary-foreground">
        Most Popular
      </Badge>
    )}
    <h3 className="text-2xl font-bold text-white">{interval}</h3>
    <p className="mt-2 text-slate-300">{frequency}</p>
    <p className="mt-4 text-sm text-slate-400">{bestFor}</p>
  </div>
);

export const Pricing = () => {
  return (
    <section id="pricing" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Choose Your DCA Frequency
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {plans.map((plan) => (
            <PlanCard key={plan.interval} {...plan} />
          ))}
        </div>
      </div>
    </section>
  );
};