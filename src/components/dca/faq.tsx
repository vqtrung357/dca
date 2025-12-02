import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How does DCA Strategy work?",
    answer:
      "Our protocol uses audited smart contracts to automatically execute trades on your behalf based on your pre-set strategy. You connect your wallet, define your DCA plan (token, amount, frequency), and our system handles the rest.",
  },
  {
    question: "Is my crypto safe?",
    answer:
      "Yes. DCA Strategy is non-custodial, meaning you always retain full control of your funds in your own wallet. Our smart contracts have been professionally audited to ensure the highest level of security.",
  },
  {
    question: "What networks do you support?",
    answer:
      "We are initially launching on Ethereum mainnet and plan to expand to other EVM-compatible chains like Polygon, Arbitrum, and Optimism in the near future.",
  },
  {
    question: "Can I cancel my strategy anytime?",
    answer:
      "Absolutely. You can pause, modify, or cancel your DCA strategy at any time through our dashboard with a single transaction. You are in complete control.",
  },
  {
    question: "What are the fees?",
    answer:
      "We charge a small, transparent fee of 0.75% on each transaction. There are no subscription fees, deposit fees, or withdrawal fees. You only pay for the service you use.",
  },
];

export const Faq = () => {
  return (
    <section className="bg-secondary py-20 md:py-32">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Frequently Asked Questions
          </h2>
        </div>
        <Accordion type="single" collapsible className="w-full mt-12">
          {faqs.map((faq) => (
            <AccordionItem key={faq.question} value={faq.question}>
              <AccordionTrigger className="text-lg text-white text-left hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-slate-300">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};