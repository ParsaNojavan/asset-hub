import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";

interface PriceDetails {
  title: string;
  price: number;
  description: string;
  features: string[];
}

const PricingCard = ({ title, price, description, features }: PriceDetails) => {
  return (
    <div className="flex justify-center">
      <div className="group relative w-full max-w-sm overflow-hidden rounded-3xl border border-zinc-800/90 bg-zinc-900/50 p-8 text-center shadow-2xl shadow-black/50 backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40">
        {/* Subtle Top Highlight */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />

        <div className="relative">

          {/* Price */}
          <div className="mt-2 flex items-baseline justify-center gap-1">
            <span className="text-5xl font-bold tracking-tight text-white">
              ${price}
            </span>
            <span className="text-sm font-medium text-zinc-500">/ forever</span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400">
            {description}
          </p>

          {/* Divider */}
          <div className="my-6 border-t border-zinc-800/80" />

          {/* Features */}
          <ul className="space-y-3.5 text-left text-sm text-zinc-300">
            {features.map((feature, index) => (
              <li key={index} className="flex items-center gap-3">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center text-zinc-300">
                  <Check size={12} strokeWidth={3} />
                </span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <Link
            href="/register"
            className="group/btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3.5 text-sm font-medium text-white transition duration-200 hover:bg-emerald-600"
          >
            <span>Get Started</span>
            <ArrowRight
              size={16}
              className="text-white transition-transform duration-200 group-hover/btn:translate-x-0.5"
            />
          </Link>

          <p className="mt-4 text-xs text-zinc-500">More plans coming soon</p>
        </div>
      </div>
    </div>
  );
};

export default PricingCard;