"use client";

import Image from "next/image";
import Head from "next/head";
import Header from "@/components/landing/Header";
import Footer from "@/components/landing/Footer";
import { useState } from "react";
import {
  websiteChatWidgetSendMessageApi,
  websiteChatWidgetSendPhoneNumberOtpApi,
  websiteChatWidgetVerifyPhoneNumberOtpApi,
} from "@/api/businessWebsite/chatWidget/chatWidgetApi";
import { encryptData } from "@/utils/cryptoJS/cryptoJs";
import { setCustomerToken } from "@/utils/tokenKey";

export default function PartnerPage() {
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
  const [otpCode, setOtpCode] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [pendingFormType, setPendingFormType] = useState<null | "partner" | "demo">(null);
  const [pendingPhone, setPendingPhone] = useState({ countryCode: "+91", phoneNumber: "" });
  const [loading, setLoading] = useState(false);
  const [errorText, setErrorText] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function parsePhoneInput(rawPhone: string) {
    const trimmed = rawPhone.trim();
    if (!trimmed) {
      return { countryCode: "+91", phoneNumber: "" };
    }

    if (trimmed.startsWith("+")) {
      const parts = trimmed.split(/\s+/).filter(Boolean);
      if (parts.length > 1) {
        return {
          countryCode: parts[0],
          phoneNumber: parts.slice(1).join(" ").replace(/\D/g, ""),
        };
      }
    }

    return {
      countryCode: "+91",
      phoneNumber: trimmed.replace(/\D/g, ""),
    };
  }

  function buildPartnerLeadMessageHtml(values: typeof form, formType: "partner" | "demo") {
    const escapeHtml = (value: string) =>
      value
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

    const rows = [
      ["Type", formType === "demo" ? "Partner Demo" : "Partner Enquiry"],
      ["Name", values.name],
      ["Company", values.company],
      ["Role", values.role],
      ["Phone", values.phone],
      ["Email", values.email],
      ["Website", values.website],
      ["Instagram", values.instagram],
      ["Referral", values.referral],
      ["Preferred Date & Time", values.datetime],
    ]
      .filter(([, value]) => Boolean(value))
      .map(
        ([label, value]) => `
          <div style="display:flex;justify-content:space-between;gap:10px;border-bottom:1px solid #e5e7eb;padding:6px 0;">
            <span style="color:#6b7280;flex-shrink:0;">${escapeHtml(String(label))}</span>
            <span style="text-align:right;overflow-wrap:anywhere;word-break:break-word;max-width:65%;">${escapeHtml(String(value))}</span>
          </div>
        `
      )
      .join("");

    return `
      <div style="display:flex;flex-direction:column;gap:8px;background:#f9fafb;border:1px solid #e5e7eb;border-radius:10px;padding:12px;font-size:13px;max-width:360px;">
        <h3 style="margin:0;font-weight:600;">Partner Lead Request</h3>
        <div style="display:flex;flex-direction:column;">${rows}</div>
      </div>
    `;
  }

  function resetModalState() {
    setOtpCode("");
    setOtpSent(false);
    setPendingFormType(null);
    setPendingPhone({ countryCode: "+91", phoneNumber: "" });
    setLoading(false);
    setErrorText("");
    setSubmitted(false);
    setForm({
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
  }

  function storeVerifiedSession(values: {
    customerId: string;
    phoneNumber: string;
    countryCode: string;
    hostname: string;
    expiration: number;
    [key: string]: any;
  }) {
    const { expiration } = values;
    const sessionData = {
      ...values,
      expiresAt: new Date(Date.now() + expiration).toISOString(),
    };
    const encryptedData = encryptData(sessionData);
    localStorage.setItem("chatSession", JSON.stringify(encryptedData));
    document.cookie = `chatSession=${JSON.stringify(
      encryptedData
    )}; Secure; SameSite=Strict; path=/; max-age=${expiration / 1000}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorText("");
    setLoading(true);

    try {
      const formType = showForm || "partner";
      const phoneData = parsePhoneInput(form.phone);
      if (!phoneData.phoneNumber) {
        setErrorText("Please enter a valid phone number.");
        return;
      }

      const response = await websiteChatWidgetSendPhoneNumberOtpApi({
        phoneNumber: phoneData.phoneNumber,
        countryCode: phoneData.countryCode,
        subdomain: window.location.hostname,
      });

      if (response?.message !== "success") {
        setErrorText(response?.message || "Failed to send OTP. Please try again.");
        return;
      }

      setPendingFormType(formType);
      setPendingPhone(phoneData);
      setOtpSent(true);
    } catch (error) {
      console.error(error);
      setErrorText("Failed to send OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleVerifyOtp() {
    if (!otpCode.trim()) return;
    if (!pendingFormType) return;

    setErrorText("");
    setLoading(true);

    try {
      const verifyResponse = await websiteChatWidgetVerifyPhoneNumberOtpApi({
        phoneNumber: pendingPhone.phoneNumber,
        countryCode: pendingPhone.countryCode,
        otp: otpCode.trim(),
        subdomain: window.location.hostname,
      });

      if (
        verifyResponse?.message !== "success" ||
        !verifyResponse?.customerId ||
        !verifyResponse?.token
      ) {
        setErrorText("Invalid OTP. Please try again.");
        return;
      }

      setCustomerToken(verifyResponse.token);
      storeVerifiedSession({
        customerId: verifyResponse.customerId,
        phoneNumber: pendingPhone.phoneNumber,
        countryCode: pendingPhone.countryCode,
        hostname: window.location.hostname,
        expiration: 240 * 60 * 60 * 1000,
        ...(verifyResponse?.customerData || {}),
      });

      const messageContent = buildPartnerLeadMessageHtml(form, pendingFormType);
      const sendResponse = await websiteChatWidgetSendMessageApi({
        senderId: verifyResponse.customerId,
        customerId: verifyResponse.customerId,
        message: messageContent,
        type: "component",
        caption: "",
        contentType: "",
      });

      if (sendResponse?.message !== "success") {
        setErrorText(sendResponse?.message || "OTP verified, but failed to submit request.");
        return;
      }

      setSubmitted(true);
      setTimeout(() => {
        setShowForm(null);
        resetModalState();
      }, 1800);
    } catch (error) {
      console.error(error);
      setErrorText("OTP verification failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleResendOtp() {
    if (!pendingPhone.phoneNumber) return;
    setErrorText("");
    setLoading(true);
    try {
      const response = await websiteChatWidgetSendPhoneNumberOtpApi({
        phoneNumber: pendingPhone.phoneNumber,
        countryCode: pendingPhone.countryCode,
        subdomain: window.location.hostname,
      });
      if (response?.message !== "success") {
        setErrorText(response?.message || "Failed to resend OTP.");
      }
    } catch (error) {
      console.error(error);
      setErrorText("Failed to resend OTP.");
    } finally {
      setLoading(false);
    }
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
                onClick={() => {
                  setShowForm(null);
                  resetModalState();
                }}
              >
                &times;
              </button>
              {!submitted ? (
                <>
                  {!otpSent ? (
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
                      {errorText ? <p className="text-sm text-red-600">{errorText}</p> : null}
                      <button type="submit" disabled={loading} className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all disabled:opacity-60">
                        {loading ? "Sending OTP..." : "Send OTP"}
                      </button>
                    </form>
                  ) : (
                    <div className="space-y-4">
                      <h3 className="text-xl md:text-2xl font-bold text-primary">Verify OTP</h3>
                      <p className="text-sm text-muted-foreground">
                        OTP sent to {pendingPhone.countryCode} {pendingPhone.phoneNumber}
                      </p>
                      <input
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="Enter OTP"
                        className="w-full border rounded-lg px-4 py-2 text-black dark:text-white"
                        inputMode="numeric"
                      />
                      {errorText ? <p className="text-sm text-red-600">{errorText}</p> : null}
                      <button
                        type="button"
                        disabled={!otpCode.trim() || loading}
                        onClick={handleVerifyOtp}
                        className="w-full bg-primary text-white py-2 rounded-lg font-semibold hover:bg-primary/90 transition-all disabled:opacity-60"
                      >
                        {loading ? "Verifying..." : "Verify & Submit"}
                      </button>
                      <button
                        type="button"
                        disabled={loading}
                        onClick={handleResendOtp}
                        className="w-full border border-primary text-primary py-2 rounded-lg font-semibold hover:bg-primary/10 transition-all disabled:opacity-60"
                      >
                        Resend OTP
                      </button>
                    </div>
                  )}
                </>
              ) : (
                <div className="flex flex-col items-center justify-center min-h-[200px]">
                  <span className="text-2xl text-green-600 mb-2">✓</span>
                  <div className="text-lg font-semibold mb-1">Submitted successfully!</div>
                  <div className="text-muted-foreground text-sm">OTP verified and request sent.</div>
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
                onClick={() => {
                  resetModalState();
                  setShowForm("partner");
                }}
              >
                Become a Partner
              </button>
              <button
                className="w-full sm:w-auto bg-card border border-primary text-primary px-6 sm:px-8 py-3 rounded-xl font-semibold text-base md:text-lg shadow-lg hover:bg-primary/10 transition-all"
                onClick={() => {
                  resetModalState();
                  setShowForm("demo");
                }}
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
