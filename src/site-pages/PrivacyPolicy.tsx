"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const PrivacyPolicy = () => {
  const sections = [
    {
      title: "Introduction",
      content: (
        <>
          <p>
            ChatB respects your privacy and is committed to protecting your
            personal information. This Privacy Policy describes the information
            we collect, how we use it, and the choices available to you when
            using ChatB services.
          </p>
          <p>
            By using ChatB, you agree to the practices described in this Privacy
            Policy.
          </p>
        </>
      ),
    },
    {
      title: "Information We Collect",
      content: (
        <>
          <p>We may collect the following categories of information:</p>

          <h3 className="text-lg font-semibold text-foreground">
            Account Information
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Name</li>
            <li>Email address</li>
            <li>Phone number</li>
            <li>Company name</li>
            <li>Profile information</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Usage Information
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Pages visited</li>
            <li>Features used</li>
            <li>Interaction logs</li>
            <li>Session activity</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Technical Information
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Device type</li>
            <li>Browser type</li>
            <li>IP address</li>
            <li>Operating system</li>
            <li>Cookies and analytics data</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Communications
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Messages sent through support forms</li>
            <li>Customer support interactions</li>
            <li>Feedback submissions</li>
          </ul>
        </>
      ),
    },
    {
      title: "Google Sign-In and OAuth Data",
      content: (
        <>
          <p>ChatB may allow users to authenticate using Google Sign-In.</p>
          <p>
            When you choose to sign in with Google, we may access limited
            account information associated with your Google account, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your name</li>
            <li>Email address</li>
            <li>Profile image</li>
            <li>Google account identifier</li>
          </ul>
          <p>This information is used only for:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>User authentication</li>
            <li>Account creation and login</li>
            <li>Account security</li>
            <li>Personalizing user experience</li>
          </ul>
          <p>
            ChatB does not access, read, or store Gmail content, Google Drive
            files, contacts, calendar events, or any other Google user data
            beyond the permissions explicitly granted by the user.
          </p>
          <p>We do not sell Google user data to third parties.</p>
          <p>
            Our use of information received from Google APIs adheres to the
            Google API Services User Data Policy, including the Limited Use
            requirements.
          </p>
        </>
      ),
    },
    {
      title: "Third-Party Integrations and OAuth",
      content: (
        <>
          <p>
            ChatB allows users to connect third-party services to extend the
            functionality of the platform. These integrations may include, but
            are not limited to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Vercel</li>
            <li>GitHub</li>
            <li>Cloudflare</li>
            <li>Google</li>
            <li>Meta (Facebook &amp; Instagram)</li>
            <li>WhatsApp</li>
            <li>Stripe</li>
            <li>Razorpay</li>
            <li>Other supported services</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Information We Access
          </h3>
          <p>
            When you choose to connect a third-party service, ChatB may access
            only the information necessary to provide the requested features.
            Depending on the integration and the permissions you grant, this may
            include:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>User profile information</li>
            <li>Organization or team information</li>
            <li>Projects</li>
            <li>Deployments</li>
            <li>Domains</li>
            <li>Environment variables</li>
            <li>Build logs</li>
            <li>Repository metadata</li>
            <li>Analytics data</li>
            <li>Other information explicitly authorized by you</li>
          </ul>
          <p>ChatB only accesses data required to deliver the enabled functionality.</p>

          <h3 className="text-lg font-semibold text-foreground">
            OAuth Authentication
          </h3>
          <p>
            ChatB uses industry-standard OAuth 2.0 authentication to connect with
            supported third-party services.
          </p>
          <p>
            Your third-party account passwords are <strong>never</strong> collected,
            transmitted, or stored by ChatB.
          </p>
          <p>
            Instead, ChatB securely stores encrypted access tokens or credentials
            issued by the third-party provider solely to maintain your authorized
            connection.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            How Integration Data Is Used
          </h3>
          <p>Information obtained through connected integrations is used only to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Display connected resources within ChatB</li>
            <li>Synchronize project and deployment information</li>
            <li>Provide monitoring and notifications</li>
            <li>Enable automation and workflow features</li>
            <li>Improve the functionality of the services you have enabled</li>
          </ul>
          <p>
            ChatB does <strong>not</strong> sell, rent, or use integration data for
            advertising purposes.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Revoking Access
          </h3>
          <p>
            You may disconnect any third-party integration at any time from your
            ChatB account settings or by revoking ChatB's access directly within
            the third-party service.
          </p>
          <p>
            Once disconnected, ChatB will no longer access new information from
            that service. Previously stored information may be retained only as
            required to provide your account history, comply with legal
            obligations, or enforce our agreements.
          </p>
        </>
      ),
    },
    {
      title: "How We Use Your Information",
      content: (
        <>
          <p>We use collected information to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide, maintain, and improve ChatB services</li>
            <li>Authenticate users and secure accounts</li>
            <li>Process transactions</li>
            <li>Provide customer support</li>
            <li>Send operational notices and updates</li>
            <li>Monitor performance and prevent abuse</li>
            <li>Comply with legal obligations</li>
            <li>Enforce our Terms of Service</li>
          </ul>
        </>
      ),
    },
    {
      title: "Permissions (Mobile App Only)",
      content: (
        <>
          <p>
            The following permissions may be requested in the ChatB mobile
            application:
          </p>

          <h3 className="text-lg font-semibold text-foreground">Camera</h3>
          <p>Used only when users choose to capture or upload images.</p>

          <h3 className="text-lg font-semibold text-foreground">Microphone</h3>
          <p>Used only for recording and sending voice messages.</p>

          <h3 className="text-lg font-semibold text-foreground">
            Notifications
          </h3>
          <p>Used to send real-time updates, alerts, and messages.</p>

          <h3 className="text-lg font-semibold text-foreground">Contacts</h3>
          <p>
            Used to help users select recipients and enable communication
            features. Contacts are not stored or shared without user consent.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Internet Access
          </h3>
          <p>Required for synchronization, messaging, and service functionality.</p>

          <p>
            These permissions are not used on the web version of ChatB unless
            explicitly granted by the user.
          </p>
        </>
      ),
    },
    {
      title: "Cookies and Tracking Technologies",
      content: (
        <>
          <p>We use cookies and similar technologies to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Remember user preferences</li>
            <li>Improve website performance</li>
            <li>Analyze traffic and usage patterns</li>
            <li>Maintain secure sessions</li>
          </ul>
          <p>
            Users can manage cookies through browser settings. Some features may
            not function properly if cookies are disabled.
          </p>
        </>
      ),
    },
    {
      title: "Data Sharing and Third-Party Services",
      content: (
        <>
          <p>We do not sell personal information.</p>
          <p>
            We may share information with trusted service providers that help
            operate our platform, including:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Hosting providers</li>
            <li>Analytics services</li>
            <li>Customer support tools</li>
            <li>Payment processors</li>
          </ul>
          <p>These providers are contractually obligated to protect your information.</p>
          <p>We may also disclose information:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>When required by law</li>
            <li>To enforce our legal rights</li>
            <li>To prevent fraud or abuse</li>
            <li>To protect users and platform security</li>
          </ul>
        </>
      ),
    },
    {
      title: "Data Retention",
      content: (
        <>
          <p>We retain personal information only for as long as necessary to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Provide services</li>
            <li>Comply with legal obligations</li>
            <li>Resolve disputes</li>
            <li>Enforce agreements</li>
          </ul>
          <p>
            When information is no longer required, it is securely deleted or
            anonymized.
          </p>
        </>
      ),
    },
    {
      title: "Data Security",
      content: (
        <>
          <p>
            We implement reasonable administrative, technical, and
            organizational safeguards to protect personal data against
            unauthorized access, disclosure, alteration, or destruction.
          </p>
          <p>
            However, no internet-based system can be guaranteed to be completely
            secure.
          </p>
        </>
      ),
    },
    {
      title: "Your Rights",
      content: (
        <>
          <p>Depending on your jurisdiction, you may have rights to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Access your personal data</li>
            <li>Correct inaccurate data</li>
            <li>Request deletion of data</li>
            <li>Restrict or object to processing</li>
            <li>Withdraw consent where applicable</li>
          </ul>
          <p>To submit a request, contact us using the details below.</p>
          <p>We may verify your identity before processing requests.</p>
        </>
      ),
    },
    {
      title: "Third-Party Links",
      content: (
        <p>
          ChatB may contain links to third-party websites or services. We are not
          responsible for the privacy practices or content of third-party
          services.
        </p>
      ),
    },
    {
      title: "Children's Privacy",
      content: (
        <p>
          ChatB services are not intended for children under the age required by
          applicable local laws. We do not knowingly collect personal
          information from children.
        </p>
      ),
    },
    {
      title: "Changes to This Policy",
      content: (
        <>
          <p>
            We may update this Privacy Policy periodically. Changes will be
            posted on this page with an updated revision date.
          </p>
          <p>
            Continued use of ChatB after changes become effective constitutes
            acceptance of the updated policy.
          </p>
        </>
      ),
    },
    {
      title: "Contact Us",
      content: (
        <>
          <p>
            If you have any questions, concerns, or requests related to this
            Privacy Policy, please contact:
          </p>
          <p>
            Email:{" "}
            <a
              href="mailto:privacy@chatb.app"
              className="text-primary hover:underline"
            >
              privacy@chatb.app
            </a>
          </p>
          <p>
            Website:{" "}
            <a
              href="https://www.chatb.app"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://www.chatb.app
            </a>
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Privacy Policy"
      lastUpdated="June 19, 2026"
      description='This Privacy Policy explains how ChatB ("we", "us", or "our") collects, uses, stores, shares, and protects personal information when you use the ChatB platform, mobile applications, APIs, websites, and third-party integrations.'
      sections={sections}
    />
  );
};

export default PrivacyPolicy;
