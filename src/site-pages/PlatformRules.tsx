"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const PlatformRules = () => {
  const sections = [
    {
      title: "Acceptable Use",
      content: (
        <p>
          ChatB is designed to help businesses automate their operations. You agree to use the platform only for lawful business purposes and in compliance with all applicable laws.
        </p>
      ),
    },
    {
      title: "Prohibited Activities",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>Send spam or unsolicited messages</li>
          <li>Engage in fraudulent activities</li>
          <li>Violate intellectual property rights</li>
          <li>Distribute malware or harmful code</li>
          <li>Harass, abuse, or harm others</li>
          <li>Violate privacy rights</li>
          <li>Circumvent security measures</li>
          <li>Scrape or harvest data without permission</li>
        </ul>
      ),
    },
    {
      title: "Messaging Guidelines",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>Obtain proper consent before messaging customers</li>
          <li>Provide clear opt-out mechanisms</li>
          <li>Respect messaging frequency limits</li>
          <li>Follow platform-specific policies and guidelines</li>
          <li>Do not use automation for spam or bulk unsolicited messages</li>
        </ul>
      ),
    },
    {
      title: "Content Standards",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>Be accurate and not misleading</li>
          <li>Not infringe on intellectual property rights</li>
          <li>Comply with advertising standards</li>
          <li>Not contain offensive or harmful material</li>
          <li>Respect privacy and data protection laws</li>
        </ul>
      ),
    },
    {
      title: "Data Usage",
      content: (
        <p>
          You are responsible for ensuring that any customer data you collect and process through ChatB complies with applicable data protection regulations, including GDPR and CCPA.
        </p>
      ),
    },
    {
      title: "Account Security",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>Keep your login credentials confidential</li>
          <li>Use strong passwords</li>
          <li>Enable two-factor authentication</li>
          <li>Notify us immediately of any unauthorized access</li>
          <li>Not share your account with others</li>
        </ul>
      ),
    },
    {
      title: "Enforcement",
      content: (
        <p>
          We reserve the right to investigate violations of these rules and take appropriate action, including warning, suspension, or termination of accounts that violate these guidelines.
        </p>
      ),
    },
    {
      title: "Reporting Violations",
      content: (
        <p>
          If you become aware of any violations of these rules, please report them to <a href="mailto:support@grandcafeadvertising.com" className="text-primary hover:underline">support@grandcafeadvertising.com</a>
        </p>
      ),
    },
    {
      title: "Changes to Rules",
      content: (
        <p>
          We may update these rules from time to time. Continued use of the platform after changes constitutes acceptance of the updated rules.
        </p>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Platform Rules"
      lastUpdated="07/12/2025"
      description="These rules outline acceptable use, prohibited activities, messaging guidelines, content standards, and other requirements for using ChatB."
      sections={sections}
    />
  );
};

export default PlatformRules;
