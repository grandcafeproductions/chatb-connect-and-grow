"use client";

import Image from "next/image";
import Head from "next/head";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const CHAT_WIDGET_PARTNER_LEAD_KEY = "chatWidgetPartnerLead";

export default function PartnerPage() {
  const router = useRouter();
  const pathname = usePathname();
  const [showForm, setShowForm] = useState<null | "partner" | "demo">(null);
  const [form, setForm] = useState({
    name: "",
    company: "",
    role: "",
    phone: "",
    email: "",
    website: "",
    instagram: "",
    referral: "",
    datetime: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const payload = {
      formType: showForm || "partner",
      submittedAt: new Date().toISOString(),
      ...form,
    };

    if (typeof window !== "undefined") {
      localStorage.setItem(CHAT_WIDGET_PARTNER_LEAD_KEY, JSON.stringify(payload));
    }

    setSubmitted(true);

    setTimeout(() => {
      setShowForm(null);
      setSubmitted(false);
      setForm({ name: "", company: "", role: "", phone: "", email: "", website: "", instagram: "", referral: "", datetime: "" });
      router.push(`${pathname}?chat=open&source=partner_form_submit`);
    }, 900);
  }

  return (
    <>
      <Head>
        <title>Partner with Us | Chatb</title>
        <meta name="description" content="Become a Chatb partner and offer your customers a white-labeled CRM + automation platform under your brand. Agencies, consultants, and resellers can deliver a complete business system and earn recurring revenue." />
        <meta property="og:title" content="Partner with Us | Chatb" />
        <meta property="og:description" content="Become a Chatb partner and offer your customers a white-labeled CRM + automation platform under your brand." />
        <meta property="og:image" content="/assets/chatb%20partner%20with%20us.jpg" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://chatb.app/partner" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Partner with Us | Chatb" />
        <meta name="twitter:description" content="Become a Chatb partner and offer your customers a white-labeled CRM + automation platform under your brand." />
        <meta name="twitter:image" content="/assets/chatb%20partner%20with%20us.jpg" />
        <link rel="canonical" href="https://chatb.app/partner" />
      </Head>
      <div className="min-h-screen bg-background flex flex-col overflow-x-hidden">
      <Header />
      <main className="flex-1 pt-24 md:pt-28 pb-16 md:pb-20 container mx-auto px-4 md:px-6 max-w-7xl">
        {/* Modal Forms */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-3 sm:p-4">
            <div className="bg-white dark:bg-background rounded-2xl shadow-2xl p-5 md:p-8 w-full max-w-md max-h-[90vh] overflow-y-auto relative animate-fade-in-up">
              <button
                type="button"
                aria-label="Close"
                className="absolute top-3 right-4 text-2xl text-muted-foreground hover:text-primary transition-colors z-10"
                onClick={() => setShowForm(null)}
              >
                &times;
              </button>
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-4 md:space-y-5">
                  <h3 className="text-xl md:text-2xl font-bold mb-2 text-primary">
                    {showForm === "partner" ? "Become a Partner" : "Book a Partner Demo"}
                  </h3>
                  <input name="name" value={form.name} onChange={handleChange} required placeholder="Name" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  <input name="company" value={form.company} onChange={handleChange} required placeholder="Company Name" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-2 text-black dark:text-white"
                  >
                    <option value="" disabled className="text-gray-400">Select Role</option>
                    <option>Owner</option>
                    <option>Director</option>
                    <option>Manager</option>
                    <option>Consultant</option>
                    <option>Developer</option>
                    <option>Other</option>
                  </select>
                  <input name="phone" value={form.phone} onChange={handleChange} required placeholder="Phone Number" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  <input name="email" value={form.email} onChange={handleChange} required placeholder="Email" type="email" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  {showForm === "demo" && (
                    <input name="datetime" value={form.datetime} onChange={handleChange} required placeholder="Preferred Date & Time" type="datetime-local" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  )}
                  <input name="website" value={form.website} onChange={handleChange} placeholder="Company Website" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  <input name="instagram" value={form.instagram} onChange={handleChange} placeholder="Instagram URL" className="w-full border rounded-lg px-4 py-2 text-black dark:text-white" />
                  <select
                    name="referral"
                    value={form.referral}
                    onChange={handleChange}
                    required
                    className="w-full border rounded-lg px-4 py-2 text-black dark:text-white"
                  >
                    <option value="" disabled className="text-gray-400">Who told you about Chatb?</option>
                    <option>Friend/Colleague</option>
                    <option>Social Media</option>
                    <option>Existing Customer</option>
                    <option>Event/Expo</option>
                    <option>Online Search</option>
                    <option>Other</option>
                  </select>
                  <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all">Submit</button>
                </form>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[200px]">
                  <span className="text-2xl text-green-600 mb-2">✓</span>
                  <div className="text-lg font-semibold mb-1">Submitted successfully!</div>
                  <div className="text-muted-foreground text-sm">Our team will contact you soon.</div>
                </div>
              )}
            </div>
          </div>
        )}
        {/* Redesigned Hero Section */}
        <section className="relative flex flex-col md:flex-row items-center gap-8 md:gap-20 mb-16 md:mb-24">
          <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-extrabold mb-5 md:mb-6 text-primary leading-tight drop-shadow-lg">
              Partner with Chatb
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 max-w-xl">
              Offer your customers a white-labeled CRM + automation platform — under your brand.
            </p>
            <p className="text-sm sm:text-base text-muted-foreground mb-6 md:mb-8 max-w-xl">
              Chatb Partner Program lets agencies, consultants, freelancers, and software resellers deliver a complete business system to clients with your logo, your domain, and your pricing. Give your customers a powerful CRM + WhatsApp & Instagram automation + orders + website tools while you earn recurring revenue.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start mb-4">
              <button
                className="w-full sm:w-auto bg-primary text-white px-6 sm:px-8 py-3 rounded-xl font-semibold text-base md:text-lg shadow-lg hover:bg-primary/90 transition-all"
                onClick={() => setShowForm("partner")}
              >
                Become a Partner
              </button>
              <button
                className="w-full sm:w-auto bg-card border border-primary text-primary px-6 sm:px-8 py-3 rounded-xl font-semibold text-base md:text-lg shadow-lg hover:bg-primary/10 transition-all"
                onClick={() => setShowForm("demo")}
              >
                Book a Partner Demo
              </button>
            </div>
          </div>
          <div className="flex-1 flex justify-center relative">
            <div className="absolute -top-10 -left-10 w-52 h-52 md:w-80 md:h-80 bg-primary/10 rounded-full blur-3xl z-0" />
            <Image
              src="/assets/chatb partner with us.jpg"
              alt="Partner with Chatb Hero"
              width={600}
              height={420}
              className="w-full max-w-[560px] h-auto rounded-2xl md:rounded-3xl shadow-2xl object-cover border-4 border-primary/20 z-10"
              priority
            />
            <div className="absolute -bottom-8 -right-8 md:-bottom-10 md:-right-10 w-40 h-40 md:w-64 md:h-64 bg-primary/20 rounded-full blur-2xl z-0" />
          </div>
        </section>

        {/* White-Label & Customer Modules Section */}
        <section className="mb-16 grid md:grid-cols-2 gap-6 md:gap-10">
          <div className="rounded-2xl border border-border/60 bg-card/70 p-5 md:p-8 shadow-lg">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-primary">What you get (White-Label)</h2>
            <ul className="space-y-3 text-muted-foreground text-sm md:text-base list-inside list-disc">
              <li>White-labeled CRM for your customers (your brand, your identity)</li>
              <li>Custom domain (example: app.yourbrand.com)</li>
              <li>Your logo & brand colors across the dashboard</li>
              <li>Custom plans & pricing (sell your way)</li>
              <li>Client onboarding support (optional)</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-border/60 bg-card/70 p-5 md:p-8 shadow-lg">
            <h2 className="text-xl md:text-2xl font-bold mb-4 text-primary">What your customers get (Built-in modules)</h2>
            <ul className="space-y-3 text-muted-foreground text-sm md:text-base list-inside list-disc">
              <li>Lead Management CRM (pipeline, follow-ups, assignments)</li>
              <li>WhatsApp Automation (inbox + automation flows)</li>
              <li>Instagram Automation (DM + comment-to-DM)</li>
              <li>Chatbot Builder</li>
              <li>Order Management + Invoices</li>
              <li>POS System</li>
              <li>Website Builder + Catalogue website</li>
              <li>Digital Marketing tools + customer retargeting</li>
              <li>Proposals/Quotations</li>
            </ul>
          </div>
        </section>

      </main>
      <Footer />
    </div>
    </>
  );
}
