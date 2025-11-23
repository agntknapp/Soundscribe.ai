import { Check } from "lucide-react";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for trying out the engine.",
    features: ["45 minutes free", "Standard Speed", "1 User", "Export to TXT"],
    cta: "Try for Free",
    highlight: false,
  },
  {
    name: "Pro Creator",
    price: "$9",
    period: "/mo",
    description: "For serious content creators.",
    features: ["Unlimited Uploads", "Human-level Accuracy", "Speaker ID", "SRT & VTT Export", "Priority Support"],
    cta: "Start Pro Trial",
    highlight: true,
  },
  {
    name: "Agency",
    price: "Custom",
    description: "High volume API access.",
    features: ["API Access", "SSO", "Custom Models", "Dedicated Account Manager"],
    cta: "Contact Sales",
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section className="relative py-32 overflow-hidden">
      {/* Ambient Glow - Pure CSS */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[120px] -z-10" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-white tracking-tight sm:text-4xl">
            Simple, transparent pricing
          </h2>
          <p className="mt-4 text-zinc-400">
            Start for free. Upgrade when you need the power.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex flex-col p-8 rounded-2xl transition-all duration-300 ${
                tier.highlight
                  ? "bg-zinc-900/80 border border-indigo-500/50 shadow-2xl shadow-indigo-500/20 scale-105 z-10 backdrop-blur-xl"
                  : "bg-zinc-900/40 border border-white/5 hover:border-white/10 backdrop-blur-lg"
              }`}
            >
              {tier.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-500 text-white px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                  Most Popular
                </div>
              )}

              <h3 className={`text-lg font-medium ${tier.highlight ? "text-white" : "text-zinc-400"}`}>
                {tier.name}
              </h3>

              <div className="mt-4 flex items-baseline text-white">
                <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                {tier.period && <span className="ml-1 text-xl text-zinc-500">{tier.period}</span>}
              </div>

              <p className="mt-4 text-sm text-zinc-400">{tier.description}</p>

              <ul className="mt-8 space-y-4 flex-1">
                {tier.features.map((feature) => (
                  <li key={feature} className="flex items-start">
                    <Check className={`h-5 w-5 shrink-0 ${tier.highlight ? "text-indigo-400" : "text-zinc-600"}`} />
                    <span className="ml-3 text-sm text-zinc-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <button className={`mt-8 w-full py-3 rounded-lg text-sm font-semibold transition-all ${
                tier.highlight
                  ? "bg-indigo-600 text-white hover:bg-indigo-500 shadow-lg shadow-indigo-600/25"
                  : "bg-white/5 text-white hover:bg-white/10 border border-white/5"
              }`}>
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
