"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const EULA = () => {
  const sections = [
    {
      title: "Introduction",
      content: (
        <>
          <p>
            Welcome to ChatB, a product developed and operated by GRANDCAFE
            PRODUCTIONS ("Company", "we", "our", or "us").
          </p>
          <p>
            This End User License Agreement ("EULA") is a legally binding
            agreement between you ("User", "Customer", or "you") and GRANDCAFE
            PRODUCTIONS governing your access to and use of the ChatB platform,
            software, applications, APIs, integrations, and related services
            (collectively, the "Services").
          </p>
          <p>
            By installing, accessing, or using ChatB or any ChatB integration,
            you acknowledge that you have read, understood, and agree to be
            bound by this Agreement.
          </p>
        </>
      ),
    },
    {
      title: "License Grant",
      content: (
        <>
          <p>
            Subject to your compliance with this Agreement, GRANDCAFE
            PRODUCTIONS grants you a limited, non-exclusive, non-transferable,
            non-sublicensable, and revocable license to access and use the
            ChatB platform and its integrations solely for your internal
            business purposes.
          </p>
          <p>
            This license does not transfer ownership of any software,
            technology, or intellectual property.
          </p>
        </>
      ),
    },
    {
      title: "Scope of Services",
      content: (
        <>
          <p>
            ChatB is an all-in-one Business Operating System (Business OS) that
            enables organizations to manage business operations from a single
            platform.
          </p>
          <p>
            Depending on your subscription and enabled features, ChatB may
            provide:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Customer Relationship Management (CRM)</li>
            <li>Team Collaboration</li>
            <li>Business Communication</li>
            <li>Website Management</li>
            <li>Website Deployment Management</li>
            <li>Marketing Automation</li>
            <li>AI-powered Business Tools</li>
            <li>Workflow Automation</li>
            <li>API Integrations</li>
            <li>Third-party Service Integrations</li>
          </ul>
        </>
      ),
    },
    {
      title: "Third-Party Integrations",
      content: (
        <>
          <p>
            ChatB supports integrations with third-party platforms including,
            but not limited to:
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
            <li>Other supported providers</li>
          </ul>
          <p>
            Your use of these services remains subject to each provider's own
            Terms of Service and Privacy Policy.
          </p>
          <p>
            ChatB is not affiliated with, endorsed by, or sponsored by any
            third-party provider unless explicitly stated.
          </p>
        </>
      ),
    },
    {
      title: "Authorization",
      content: (
        <>
          <p>
            By connecting a third-party account to ChatB, you authorize ChatB
            to access the information necessary to provide the requested
            functionality.
          </p>
          <p>Depending on the integration, ChatB may access information such as:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>User profile</li>
            <li>Teams and organizations</li>
            <li>Projects</li>
            <li>Deployments</li>
            <li>Domains</li>
            <li>Environment variables</li>
            <li>Build logs</li>
            <li>Customer messages</li>
            <li>Analytics</li>
            <li>Other data explicitly authorized by you</li>
          </ul>
          <p>ChatB only accesses information necessary to deliver the enabled features.</p>
        </>
      ),
    },
    {
      title: "Ownership",
      content: (
        <p>
          All rights, title, and interest in the ChatB platform, software,
          documentation, APIs, trademarks, logos, designs, and related
          intellectual property remain the exclusive property of GRANDCAFE
          PRODUCTIONS. Nothing in this Agreement transfers ownership to you.
        </p>
      ),
    },
    {
      title: "Restrictions",
      content: (
        <>
          <p>You agree not to:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Reverse engineer, decompile, or disassemble any part of ChatB.</li>
            <li>
              Modify, copy, or redistribute the software without authorization.
            </li>
            <li>
              Attempt unauthorized access to ChatB systems or third-party
              services.
            </li>
            <li>Use the platform for unlawful or fraudulent purposes.</li>
            <li>Circumvent security measures or access controls.</li>
            <li>Interfere with the normal operation of the Services.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Account Responsibilities",
      content: (
        <>
          <p>You are responsible for:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Maintaining the confidentiality of your account credentials.</li>
            <li>Ensuring all information provided is accurate.</li>
            <li>Managing access permissions for your organization.</li>
            <li>Securing connected third-party accounts.</li>
            <li>Complying with applicable laws and regulations.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Data Security",
      content: (
        <>
          <p>ChatB implements industry-standard security measures including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>OAuth 2.0 authentication</li>
            <li>HTTPS encryption</li>
            <li>Encrypted storage of sensitive credentials</li>
            <li>Role-based access controls</li>
            <li>Secure API communication</li>
          </ul>
          <p>ChatB never requests or stores your third-party account passwords.</p>
        </>
      ),
    },
    {
      title: "Availability",
      content: (
        <>
          <p>Some features rely on external service providers.</p>
          <p>
            ChatB does not guarantee uninterrupted availability of:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Third-party APIs</li>
            <li>Hosting providers</li>
            <li>Payment gateways</li>
            <li>Messaging platforms</li>
            <li>Cloud infrastructure</li>
          </ul>
          <p>
            Service interruptions caused by third-party providers are outside
            our control.
          </p>
        </>
      ),
    },
    {
      title: "Subscription and License Termination",
      content: (
        <>
          <p>Your license remains valid while:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your subscription is active; and</li>
            <li>You comply with this Agreement.</li>
          </ul>
          <p>We may suspend or terminate access if:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>You violate this Agreement.</li>
            <li>Fraudulent or illegal activity is detected.</li>
            <li>Required by applicable law.</li>
            <li>Necessary to protect the security or integrity of the platform.</li>
          </ul>
          <p>
            You may discontinue use or disconnect integrations at any time.
          </p>
        </>
      ),
    },
    {
      title: "Disclaimer of Warranties",
      content: (
        <>
          <p>
            The Services are provided on an "AS IS" and "AS AVAILABLE" basis.
          </p>
          <p>
            To the fullest extent permitted by law, GRANDCAFE PRODUCTIONS
            disclaims all warranties, whether express or implied, including
            warranties of:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Merchantability</li>
            <li>Fitness for a particular purpose</li>
            <li>Non-infringement</li>
            <li>Availability</li>
            <li>Accuracy</li>
            <li>Reliability</li>
          </ul>
        </>
      ),
    },
    {
      title: "Limitation of Liability",
      content: (
        <>
          <p>
            To the maximum extent permitted by applicable law, GRANDCAFE
            PRODUCTIONS shall not be liable for any indirect, incidental,
            consequential, special, exemplary, or punitive damages arising out
            of or related to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Use or inability to use the Services</li>
            <li>Third-party integrations</li>
            <li>Data loss</li>
            <li>Service interruptions</li>
            <li>Business interruption</li>
            <li>Loss of profits</li>
            <li>Unauthorized access</li>
          </ul>
          <p>
            Our total liability shall not exceed the amount paid by you for the
            Services during the twelve (12) months preceding the event giving
            rise to the claim.
          </p>
        </>
      ),
    },
    {
      title: "Updates",
      content: (
        <>
          <p>
            We may update, improve, modify, suspend, or discontinue any feature
            of ChatB or its integrations at any time.
          </p>
          <p>
            Material updates to this Agreement will be published on this page
            with a revised "Last Updated" date.
          </p>
          <p>
            Continued use of the Services after changes become effective
            constitutes acceptance of the updated Agreement.
          </p>
        </>
      ),
    },
    {
      title: "Governing Law",
      content: (
        <>
          <p>
            This Agreement shall be governed by and construed in accordance with
            the laws of India.
          </p>
          <p>
            Any disputes arising under this Agreement shall be subject to the
            exclusive jurisdiction of the competent courts located in Kerala,
            India.
          </p>
        </>
      ),
    },
    {
      title: "Contact Information",
      content: (
        <>
          <p>If you have any questions regarding this Agreement, please contact us:</p>
          <p>
            <strong>GRANDCAFE PRODUCTIONS</strong>
          </p>
          <p>
            Website:{" "}
            <a
              href="https://chatb.app"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://chatb.app
            </a>
          </p>
          <p>
            Email:{" "}
            <a
              href="mailto:info@grandcafeadvertising.com"
              className="text-primary hover:underline"
            >
              info@grandcafeadvertising.com
            </a>
          </p>
          <p>Phone: +91 94464 64195</p>
          <p>
            <strong>Registered Office:</strong>
            <br />
            Poovathumkadavil, Karupadanna P.O.,
            <br />
            Pallinada, Kodungallur,
            <br />
            Kerala – 680670, India
          </p>
        </>
      ),
    },
    {
      title: "Acceptance",
      content: (
        <p>
          By installing, connecting, accessing, or using ChatB or any ChatB
          integration, you confirm that you have read, understood, and agree to
          be legally bound by this End User License Agreement.
        </p>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="End User License Agreement (EULA)"
      lastUpdated="June 19, 2026"
      description="Read ChatB's End User License Agreement governing your access to and use of the ChatB platform, software, applications, APIs, integrations, and related services."
      sections={sections}
    />
  );
};

export default EULA;
