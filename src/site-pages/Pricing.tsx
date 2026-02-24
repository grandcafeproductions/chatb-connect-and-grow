"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";

import { useState } from "react";

const monthlyPlans = [
  {
    name: "Free Plan",
    price: "₹0 / lifetime",
    features: [
      "Website Builder",
      "Catalogue Website",
      "CRM",
      "Basic Analytics",
      "Instagram Connect",
      "Connect Google Calendar",
      "Catalogue Items: 30 Products",
      "Contacts: 300 Contacts",
      "Invoices: 40",
      "Orders: 50",
      "Proposals: 20",
    ],
    limitations: [
      "Website Templates",
      "Publish Website via GitHub",
      "Payment Gateway Integration",
      "Standard Hosting",
      "Connect Domain",
      "Connect WhatsApp",
      "Team Members",
    ],
    limits: [
      "Catalogue Items: 30 Products",
      "Contacts: 300 Contacts",
      "Invoices: 40",
      "Orders: 50",
      "Proposals: 20",
    ],
  },
  {
    name: "Starter Plan",
    price: "₹800 / month",
    features: [
      "Website Builder",
      "Catalogue Website",
      "Website Templates",
      "Publish Website via GitHub",
      "Payment Gateway Integration",
      "Standard Hosting",
      "Connect Domain",
      "Connect WhatsApp",
      "CRM",
      "Basic Analytics",
      "Instagram Connect",
      "Connect Google Calendar",
      "Catalogue Items: 100",
      "Contacts: 5000",
      "Invoices: 1000",
      "Orders: 1000",
      "Proposals: 1000",
      "Team Members: 4 Users",
    ],
  },
  {
    name: "Premium Plan",
    price: "₹1700 / month",
    features: [
      "Website Builder",
      "Catalogue Website",
      "Website Templates",
      "Publish Website via GitHub",
      "Payment Gateway Integration",
      "Standard Hosting",
      "Connect Domain",
      "Connect WhatsApp",
      "CRM",
      "Basic Analytics",
      "Instagram Connect",
      "Connect Google Calendar",
      "Catalogue Items: 300",
      "Contacts: 10000",
      "Invoices: Unlimited",
      "Orders: Unlimited",
      "Proposals: Unlimited",
      "Team Members: 6 Users",
    ],
  },
];

const yearlyPlans = [
  {
    name: "Free Plan",
    price: "₹0 / lifetime",
    features: monthlyPlans[0].features,
    limitations: monthlyPlans[0].limitations,
    limits: monthlyPlans[0].limits,
  },
  {
    name: "Starter Plan",
    price: "₹8500 / year",
    features: monthlyPlans[1].features,
    limitations: monthlyPlans[1].limitations,
    limits: monthlyPlans[1].limits,
    discount: 11,
  },
  {
    name: "Premium Plan",
    price: "₹18000 / year",
    features: monthlyPlans[2].features,
    limitations: monthlyPlans[2].limitations,
    limits: monthlyPlans[2].limits,
    discount: 12,
  },
];

export default function PricingPage() {
  const [billingType, setBillingType] = useState<'monthly' | 'yearly'>('monthly');
  const plans = billingType === 'monthly' ? monthlyPlans : yearlyPlans;
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 pt-28 pb-20 container mx-auto px-6 max-w-6xl">
        <div className="mb-12 text-center">
          <h1 className="text-5xl font-extrabold mb-4 leading-tight text-primary">ChatB Pricing Plans</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6 text-lg">
            Choose the plan that fits your business. Transparent pricing, no hidden fees. Upgrade anytime.
          </p>
          <div className="flex justify-center items-center gap-4 mt-6">
            <span className="text-green-600 font-bold text-base">Save up to 12% with yearly billing!</span>
          </div>
          <div className="flex justify-center items-center gap-4 mt-4">
            <button
              className={`px-6 py-2 rounded-full font-semibold text-lg border transition-all ${billingType === 'monthly' ? 'bg-primary text-white border-primary' : 'bg-card text-primary border-primary/60 hover:bg-primary/10'}`}
              onClick={() => setBillingType('monthly')}
            >
              Monthly
            </button>
            <button
              className={`px-6 py-2 rounded-full font-semibold text-lg border transition-all ${billingType === 'yearly' ? 'bg-primary text-white border-primary' : 'bg-card text-primary border-primary/60 hover:bg-primary/10'}`}
              onClick={() => setBillingType('yearly')}
            >
              Yearly
            </button>
          </div>
        </div>
        <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch">
          {plans.map((plan, idx) => {
            // Split price and duration
            const priceMatch = plan.price.match(/(₹[0-9,]+)(\s*\/\s*(lifetime|month|year))/i);
            let mainPrice = plan.price;
            let duration = "";
            if (priceMatch) {
              mainPrice = priceMatch[1];
              duration = priceMatch[2];
            }
            return (
              <div
                key={plan.name}
                className={`flex-1 rounded-3xl border border-border/60 bg-card/60 backdrop-blur-sm p-10 flex flex-col items-center shadow-xl transition-all duration-300 ${idx === 2 ? 'border-primary bg-primary/10 scale-105 z-10' : ''}`}
              >
                <h2 className={`text-3xl font-bold mb-2 ${idx === 2 ? 'text-primary' : 'text-foreground'}`}>{plan.name}</h2>
                <div className="text-4xl font-extrabold mb-2 text-primary flex items-center gap-2">
                  {mainPrice}
                  {duration && (
                    <span className="text-base font-medium text-muted-foreground ml-1">{duration}</span>
                  )}
                  {billingType === 'yearly' && plan.discount && (
                    <span className="text-green-600 text-base font-semibold ml-2">-{plan.discount}%</span>
                  )}
                </div>
                <div className="text-xs text-muted-foreground mb-4">tax not included</div>
                <ul className="text-left space-y-3 mb-6 w-full">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-base">
                      <span className="inline-block w-5 h-5 rounded-full bg-green-500 text-white flex items-center justify-center text-lg font-bold">✓</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                  {plan.limitations && plan.limitations.map((limitation) => (
                    <li key={limitation} className="flex items-center gap-3 text-base opacity-60">
                      <span className="inline-block w-5 h-5 rounded-full bg-red-400 text-white flex items-center justify-center text-lg font-bold">✗</span>
                      <span>{limitation}</span>
                    </li>
                  ))}
                </ul>
                <button
                  className={`mt-auto w-full py-3 rounded-xl font-semibold text-lg transition-all ${idx === 2 ? 'bg-primary text-white hover:bg-primary/90' : 'bg-card border border-primary text-primary hover:bg-primary/10'}`}
                  onClick={() => window.open('https://dashboard.chatb.app/', '_blank')}
                >
                  Choose {plan.name}
                </button>
              </div>
            );
          })}
        </div>
      </main>
      <section className="mt-20 max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 mb-16">
          <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-10 md:p-14">
            <h2 className="text-2xl font-semibold mb-3 text-primary">Customized Plan</h2>
            <p className="text-muted-foreground text-lg">Need a custom setup or higher limits? <a href="/contact" className="text-primary underline hover:no-underline">Contact us</a> for a tailored plan.</p>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-10 md:p-14">
            <h2 className="text-2xl font-semibold mb-3 text-primary">Third-party charges</h2>
            <p className="text-muted-foreground text-lg">Any external/third-party fees (example: Meta/WhatsApp fees, payment gateway charges) are additional and billed separately.</p>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
