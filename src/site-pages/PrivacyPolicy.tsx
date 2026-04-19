"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "Introduction",
      content: (
        <p>
          ChatB ("we", "us", or "our") respects your privacy and is committed to
          protecting your personal information. This Privacy Policy explains
          what data we collect, how we use it, and your choices when using our
          website and services.
        </p>
      ),
    },
    {
      title: "Information We Collect",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>
            Account details such as your name, email address, phone number, and
            company name.
          </li>
          <li>
            Usage data such as pages visited, features used, and interaction
            logs.
          </li>
          <li>
            Technical data such as device type, browser, IP address, and
            cookies.
          </li>
          <li>
            Communications you send to us through forms, support, or chat
            channels.
          </li>
        </ul>
      ),
    },
    {
      title: "How We Use Your Information",
      content: (
        <ul className="list-disc pl-6 space-y-2">
          <li>
            To provide, maintain, and improve our platform and customer
            experience.
          </li>
          <li>To authenticate users and keep accounts secure.</li>
          <li>To process transactions and deliver customer support.</li>
          <li>
            To send service notices, product updates, and important operational
            messages.
          </li>
          <li>To comply with legal obligations and enforce our terms.</li>
        </ul>
      ),
    },
    {
      title: "Permissions (Mobile App Only)",
      content: (
        <>
          <p>
            The following permissions are used only in the ChatB mobile
            application:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Camera: Used only when the user chooses to capture or upload
              images.
            </li>
            <li>
              Microphone: Used only when the user records and sends voice
              messages.
            </li>
            <li>
              Notifications: Used to send real-time updates such as new messages
              and alerts.
            </li>
            <li>
              Contacts: Used to access contact list for selecting recipients and
              enabling messaging features within the app. We do not store or
              share contacts without user consent.
            </li>
            <li>
              Internet: Required to send and receive messages and sync data with
              our servers.
            </li>
          </ul>
          <p>These permissions are not used on the web version of ChatB.</p>
        </>
      ),
    },
    {
      title: "Cookies and Tracking",
      content: (
        <p>
          We use cookies and similar technologies to understand usage, remember
          preferences, and improve site performance. You can control cookies
          through your browser settings; disabling some cookies may affect site
          functionality.
        </p>
      ),
    },
    {
      title: "Data Sharing",
      content: (
        <>
          <p>
            We do not sell your personal data. We may share information with
            trusted third-party service providers who help us operate the
            platform (for example hosting, analytics, and support tools), under
            appropriate contractual and security safeguards.
          </p>
          <p>
            We may also disclose information when required by law, regulation,
            legal process, or to protect the rights, safety, and security of
            ChatB, our users, or others.
          </p>
        </>
      ),
    },
    {
      title: "Data Retention",
      content: (
        <p>
          We retain personal information for as long as needed to provide our
          services, fulfill legal and accounting obligations, resolve disputes,
          and enforce agreements. When data is no longer required, we delete or
          anonymize it according to our retention practices.
        </p>
      ),
    },
    {
      title: "Security",
      content: (
        <p>
          We apply reasonable administrative, technical, and physical safeguards
          to protect personal data. No system is completely secure, so we cannot
          guarantee absolute security of information transmitted over the
          internet.
        </p>
      ),
    },
    {
      title: "Your Rights",
      content: (
        <>
          <p>
            Depending on your location, you may have rights to access, correct,
            delete, or restrict the use of your personal data, and to object to
            certain processing activities.
          </p>
          <p>
            To make a request, contact us using the details below. We may need
            to verify your identity before processing certain requests.
          </p>
        </>
      ),
    },
    {
      title: "Contact Us",
      content: (
        <p>
          If you have questions about this Privacy Policy, please contact us at{" "}
          <a
            href="mailto:privacy@chatb.app"
            className="text-primary hover:underline"
          >
            privacy@chatb.app
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Privacy Policy"
      lastUpdated="February 22, 2026"
      description="This policy explains how ChatB collects, uses, shares, and protects personal information when you use our website and services."
      sections={sections}
    />
  );
};

export default PrivacyPolicy;
