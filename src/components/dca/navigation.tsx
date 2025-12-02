"use client";

import { TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const navLinks = ["Features", "How It Works", "Pricing"];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-background/80 backdrop-blur-lg">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
        <a href="#" className="flex items-center gap-2">
          <TrendingUp className="h-6 w-6 text-primary" />
          <span className="text-lg font-semibold text-white">DCA Strategy</span>
        </a>
        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
        <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">
          Launch App
        </Button>
      </div>
    </nav>
  );
};