import { Wallet, Clock, TrendingUp } from "lucide-react";
import type { LucideProps } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Wallet,
    title: "Connect Your Wallet",
    description:
      "Link your Web3 wallet. We support MetaMask, WalletConnect, and more.",
  },
  {
    number: "02",
    icon: Clock,
    title: "Configure Your Strategy",
    description:
      "Choose your token, amount, frequency, and duration. Preview your DCA plan.",
  },
  {
    number: "03",
    icon: TrendingUp,
    title: "Sit Back & Relax",
    description:
      "Our smart contracts execute purchases automatically. Monitor performance anytime.",
  },
];

const Step = ({
  number,
  icon: Icon,
  title,
  description,
  isLast,
}: {
  number: string;
  icon: React.ElementType<LucideProps>;
  title: string;
  description: string;
  isLast: boolean;
}) => (
  <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
    <div className="flex items-center gap-4">
      <div className="text-5xl font-bold text-primary">{number}</div>
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary">
        <Icon className="h-7 w-7 text-white" />
      </div>
    </div>
    <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
    <p className="mt-2 text-slate-400">{description}</p>
    {!isLast && (
      <div className="hidden md:block absolute top-7 left-[130px] w-[calc(100%-80px)] h-px border-t-2 border-dashed border-white/20" />
    )}
  </div>
);

export const HowItWorks = () => {
  return (
    <section id="how-it-works" className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Get Started in 3 Simple Steps
          </h2>
        </div>
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {steps.map((step, index) => (
            <Step key={step.title} {...step} isLast={index === steps.length - 1} />
          ))}
        </div>
      </div>
    </section>
  );
};