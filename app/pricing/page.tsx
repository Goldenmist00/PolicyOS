"use client"

import { Navigation } from "@/components/navigation"
import { Button } from "@/components/ui/button"
import { CheckCircle2 } from "lucide-react"

const pricingTiers = [
  {
    name: "Free",
    price: "$0",
    description: "Perfect for getting started",
    features: [
      "Up to 5 providers",
      "100 forms per month",
      "Basic AI mapping",
      "Community support",
      "1 API key",
      "Standard schema",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    price: "$499",
    description: "For growing insurance platforms",
    features: [
      "Unlimited providers",
      "Unlimited forms",
      "Advanced AI mapping",
      "Priority support",
      "10 API keys",
      "Custom schema support",
      "Webhooks & events",
      "Usage analytics",
    ],
    cta: "Start Free Trial",
    highlighted: true,
  },
  {
    name: "Business",
    price: "Custom",
    description: "Enterprise-scale solutions",
    features: [
      "Everything in Professional",
      "Dedicated account manager",
      "Custom integrations",
      "SSO & advanced security",
      "Unlimited API keys",
      "On-premise option",
      "SLA guarantee",
      "24/7 support",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-white">
      <Navigation />

      <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">Transparent Pricing</h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Choose the perfect plan for your insurance data needs. All plans include our powerful AI mapping engine.
            </p>
          </div>

          {/* Pricing Cards */}
          <div className="grid md:grid-cols-3 gap-8 lg:gap-6 mb-16">
            {pricingTiers.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl backdrop-blur-sm border transition-all duration-300 hover:shadow-2xl ${
                  tier.highlighted
                    ? "border-blue-500 bg-gradient-to-br from-blue-50 to-indigo-50 md:scale-105 md:shadow-2xl"
                    : "border-gray-200 bg-white shadow-lg hover:shadow-xl"
                }`}
              >
                {/* Highlight badge */}
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                <div className="p-8">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{tier.name}</h3>
                  <p className="text-gray-600 text-sm mb-6">{tier.description}</p>

                  {/* Price */}
                  <div className="mb-8">
                    <span className="text-4xl font-bold text-gray-900">{tier.price}</span>
                    {tier.price !== "Custom" && <span className="text-gray-600 ml-2">/month</span>}
                  </div>

                  {/* CTA Button */}
                  <Button
                    className={`w-full mb-8 transition-all duration-300 ${
                      tier.highlighted
                        ? "bg-gradient-to-r from-blue-500 to-indigo-600 hover:shadow-lg"
                        : "bg-blue-500 hover:bg-blue-600"
                    }`}
                  >
                    {tier.cta}
                  </Button>

                  {/* Features */}
                  <div className="space-y-4">
                    {tier.features.map((feature) => (
                      <div key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* FAQ Section */}
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Frequently Asked Questions</h2>

            <div className="space-y-6">
              {[
                {
                  q: "Can I upgrade or downgrade anytime?",
                  a: "Yes, you can change your plan at any time. Changes take effect immediately.",
                },
                {
                  q: "Is there a free trial?",
                  a: "Professional and Business plans include a 14-day free trial. No credit card required.",
                },
                {
                  q: "What payment methods do you accept?",
                  a: "We accept all major credit cards, wire transfers, and ACH payments for enterprise customers.",
                },
                {
                  q: "Do you offer custom plans?",
                  a: "Contact our sales team for custom pricing and enterprise solutions tailored to your needs.",
                },
              ].map((faq, i) => (
                <div
                  key={i}
                  className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
                >
                  <h3 className="font-semibold text-gray-900 mb-3">{faq.q}</h3>
                  <p className="text-gray-600">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
