import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for side projects and experiments",
    features: [
      "5 Components",
      "Basic animations",
      "Community support",
      "MIT License",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "per month",
    description: "For professional developers and teams",
    features: [
      "All 25+ Components",
      "GSAP Animations",
      "Forms System",
      "Priority support",
      "Figma files",
      "Commercial license",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$99",
    period: "per month",
    description: "For large organizations with custom needs",
    features: [
      "Everything in Pro",
      "Custom components",
      "Dedicated support",
      "SLA guarantee",
      "On-premise option",
      "Training sessions",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const PricingPage = () => {
  return (
    <div className="max-w-5xl mx-auto py-12">
      <div className="text-center mb-12">
        <h1 className="text-3xl sm:text-4xl font-bold mb-4">Simple, transparent pricing</h1>
        <p className="text-[var(--text-secondary)] max-w-lg mx-auto">
          Choose the plan that works for you. All plans include access to our open source components.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={`relative p-6 rounded-2xl border ${
              plan.highlighted
                ? "border-[var(--primary)] shadow-lg shadow-[var(--primary)]/10"
                : "border-[var(--border)]"
            } bg-[var(--bg)]`}
          >
            {plan.highlighted && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-[var(--primary)] text-white text-xs font-medium rounded-full">
                Most Popular
              </div>
            )}

            <div className="mb-6">
              <h3 className="text-lg font-semibold">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mt-2">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-[var(--text-secondary)] text-sm">/{plan.period}</span>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-2">{plan.description}</p>
            </div>

            <ul className="space-y-3 mb-8">
              {plan.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2 text-sm">
                  <Check size={16} className="text-[var(--success)] mt-0.5 shrink-0" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>

            <button
              className={`w-full py-2.5 rounded-lg text-sm font-medium transition-colors ${
                plan.highlighted
                  ? "bg-[var(--primary)] text-white hover:opacity-90"
                  : "border border-[var(--border)] hover:bg-[var(--bg-secondary)]"
              }`}
            >
              {plan.cta}
            </button>
          </div>
        ))}
      </div>

      {/* FAQ */}
      <div className="mt-20 max-w-2xl mx-auto">
        <h2 className="text-2xl font-bold text-center mb-8">Frequently asked questions</h2>
        <div className="space-y-4">
          {[
            {
              q: "Can I use EaseUI in commercial projects?",
              a: "Yes! EaseUI is MIT licensed. You can use it in personal and commercial projects without any restrictions.",
            },
            {
              q: "Do you offer refunds?",
              a: "Absolutely. If you're not satisfied within 30 days, we'll give you a full refund. No questions asked.",
            },
            {
              q: "Can I cancel my subscription anytime?",
              a: "Yes, you can cancel your subscription at any time. You'll continue to have access until the end of your billing period.",
            },
            {
              q: "Do you provide migration support?",
              a: "Enterprise plan customers get dedicated migration support. For other plans, we provide comprehensive documentation.",
            },
          ].map((faq) => (
            <div key={faq.q} className="p-5 rounded-xl border border-[var(--border)]">
              <h4 className="font-medium mb-2">{faq.q}</h4>
              <p className="text-sm text-[var(--text-secondary)]">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PricingPage;
