import { Zap, Shield, LineChart, DollarSign } from "lucide-react";
import type { LucideProps } from "lucide-react";
import { forwardRef } from "react";

const features = [
  {
    icon: Zap,
    title: "Automated DCA",
    description:
      "Set your schedule once. We handle all recurring purchases automatically across top DEXes.",
  },
  {
    icon: Shield,
    title: "Non-Custodial",
    description:
      "Your keys, your crypto. Smart contracts execute trades while you maintain full control.",
  },
  {
    icon: LineChart,
    title: "Best Execution",
    description:
      "We route through multiple DEXes to find optimal prices and minimize slippage.",
  },
  {
    icon: DollarSign,
    title: "Low Fees",
    description:
      "Only 0.75% per transaction. No subscriptions, no hidden costs. Pay for what you use.",
  },
];

const FeatureCard = ({
  icon: Icon,
  title,
  description,
}: {
  icon: React.ElementType<LucideProps>;
  title: string;
  description: string;
}) => (
  <div className="rounded-lg border border-white/10 bg-secondary/30 p-6 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10">
    <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary/10">
      <Icon className="h-6 w-6 text-primary" />
    </div>
    <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
    <p className="mt-2 text-slate-400">{description}</p>
  </div>
);

export const Features = () => {
  return (
    <section id="features" className="py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Why Choose DCA STRATEGY
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Our protocol is designed from the ground up for security,
            efficiency, and ease of use, giving you the best automated investing
            experience.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <FeatureCard key={feature.title} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};