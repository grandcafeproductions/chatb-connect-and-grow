"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const Support = () => {
  const sections = [
    {
      title: "Contact Support",
      content: (
        <>
          <p>
            If you need assistance with your ChatB account or integrations,
            contact our support team.
          </p>
          <p>
            <strong>Email:</strong>{" "}
            <a
              href="mailto:support@chatb.app"
              className="text-primary hover:underline"
            >
              support@chatb.app
            </a>
          </p>
          <p>
            <strong>Business Hours:</strong>
            <br />
            Monday – Friday
            <br />
            9:00 AM – 6:00 PM (IST)
          </p>
        </>
      ),
    },
    {
      title: "Integration Support",
      content: (
        <>
          <p>We provide support for:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Vercel Account Connection</li>
            <li>OAuth Authorization Issues</li>
            <li>Deployment Status Synchronization</li>
            <li>Project Synchronization</li>
            <li>Domain Synchronization</li>
            <li>Environment Variables</li>
            <li>Build Logs</li>
            <li>Deployment Notifications</li>
            <li>Website Deployment Monitoring</li>
            <li>ChatB Dashboard Issues</li>
          </ul>
        </>
      ),
    },
    {
      title: "Frequently Asked Questions",
      content: (
        <>
          <h3 className="text-lg font-semibold text-foreground">
            I can't connect my Vercel account.
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Verify you're signed in to the correct Vercel account.</li>
            <li>
              Ensure you approve all requested permissions during authorization.
            </li>
            <li>Try disconnecting and reconnecting the integration.</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            No projects are displayed.
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Verify your Vercel account contains projects.</li>
            <li>Confirm the correct team or organization is selected.</li>
            <li>Refresh the ChatB dashboard.</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Deployment status isn't updating.
          </h3>
          <p>
            Deployment information is synchronized automatically. If updates
            appear delayed:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Refresh the page.</li>
            <li>Wait a few moments for synchronization.</li>
            <li>Reconnect the integration if necessary.</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Can I disconnect my Vercel account?
          </h3>
          <p>Yes.</p>
          <p>Navigate to:</p>
          <p className="bg-muted p-2 rounded font-mono text-sm">
            Settings → Integrations → Vercel → Disconnect
          </p>
          <p>
            You can also revoke ChatB's access from your Vercel account
            settings.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Does ChatB store my source code?
          </h3>
          <p>No.</p>
          <p>ChatB does not access or store your application source code.</p>

          <h3 className="text-lg font-semibold text-foreground">
            Is my data secure?
          </h3>
          <p>Yes.</p>
          <p>
            ChatB uses OAuth 2.0 authentication, encrypted communications
            (HTTPS), and secure storage for integration tokens. Your passwords
            are never stored by ChatB.
          </p>
        </>
      ),
    },
    {
      title: "Report an Issue",
      content: (
        <>
          <p>When contacting support, please include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your ChatB account email</li>
            <li>Integration name (e.g., Vercel)</li>
            <li>Project name (if applicable)</li>
            <li>Error message or screenshot</li>
            <li>Steps to reproduce the issue</li>
          </ul>
          <p>This helps us resolve your issue more quickly.</p>
        </>
      ),
    },
    {
      title: "Documentation",
      content: (
        <>
          <p>For setup instructions and integration guides, visit:</p>
          <p>
            <a
              href="https://chatb.app/vercel-integration"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://chatb.app/vercel-integration
            </a>
          </p>
        </>
      ),
    },
    {
      title: "Legal",
      content: (
        <>
          <h3 className="text-lg font-semibold text-foreground">
            Privacy Policy
          </h3>
          <p>
            <a
              href="https://www.chatb.app/privacy-policy"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://www.chatb.app/privacy-policy
            </a>
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Terms &amp; Conditions
          </h3>
          <p>
            <a
              href="https://chatb.app/terms-of-service"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://chatb.app/terms-of-service
            </a>
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            End User License Agreement (EULA)
          </h3>
          <p>
            <a
              href="https://chatb.app/eula"
              className="text-primary hover:underline"
              target="_blank"
              rel="noreferrer"
            >
              https://chatb.app/eula
            </a>
          </p>
        </>
      ),
    },
    {
      title: "Company Information",
      content: (
        <>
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
              href="mailto:support@chatb.app"
              className="text-primary hover:underline"
            >
              support@chatb.app
            </a>
          </p>
          <p>
            <strong>Registered Office:</strong>
            <br />
            Poovathumkadavil, Karupadanna P.O., Pallinada, Kodungallur,
            Kerala – 680670, India
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="ChatB Support"
      lastUpdated="June 19, 2026"
      description="Welcome to the ChatB Support Center. Get help with your ChatB account and integrations, including Vercel Integration support."
      sections={sections}
    />
  );
};

export default Support;
