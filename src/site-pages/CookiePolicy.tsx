"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const CookiePolicy = () => {
  const sections = [
    {
      title: "What Are Cookies?",
      content: (
        <p>
          Cookies are small text files stored on your device when you visit a website. They help websites
          remember your preferences, understand usage patterns, and improve overall functionality.
        </p>
      ),
    },
    {
      title: "How We Use Cookies",
      content: (
        <>
          <p>ChatB uses cookies and similar technologies to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Keep you signed in and maintain secure sessions.</li>
            <li>Remember preferences such as language and display settings.</li>
            <li>Measure traffic, performance, and usage analytics.</li>
            <li>Improve product features and user experience.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Types of Cookies We Use",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <span className="text-foreground font-medium">Essential Cookies:</span> Required for core
            functionality and security.
          </li>
          <li>
            <span className="text-foreground font-medium">Performance Cookies:</span> Help us understand how
            visitors interact with pages.
          </li>
          <li>
            <span className="text-foreground font-medium">Preference Cookies:</span> Store user settings for a
            more personalized experience.
          </li>
        </ul>
      ),
    },
    {
      title: "Third-Party Cookies",
      content: (
        <p>
          Some cookies may be set by trusted third-party services we use for analytics, hosting, or support. These
          providers process data under their own privacy terms and applicable legal obligations.
        </p>
      ),
    },
    {
      title: "Managing Cookies",
      content: (
        <p>
          You can control or disable cookies through your browser settings. Please note that disabling certain
          cookies may affect the availability and functionality of parts of our website.
        </p>
      ),
    },
    {
      title: "Updates to This Policy",
      content: (
        <p>
          We may update this Cookie Policy from time to time. Any changes will be posted on this page with an
          updated revision date.
        </p>
      ),
    },
    {
      title: "Contact",
      content: (
        <p>
          If you have questions about our use of cookies, contact us at{" "}
          <a href="mailto:privacy@chatb.app" className="text-primary hover:underline">
            privacy@chatb.app
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Cookie Policy"
      lastUpdated="February 22, 2026"
      description="This page explains what cookies are, why ChatB uses them, and how you can manage your cookie preferences."
      sections={sections}
    />
  );
};

export default CookiePolicy;
