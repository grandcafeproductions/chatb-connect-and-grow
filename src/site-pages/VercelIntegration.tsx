"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const VercelIntegration = () => {
  const sections = [
    {
      title: "Connect Your Vercel Account to ChatB",
      content: (
        <>
          <p>
            The <strong>ChatB Vercel Integration</strong> allows you to securely
            connect your Vercel account and manage your website deployments
            alongside your business operations from a single dashboard.
          </p>
          <p>
            With this integration, development teams, agencies, and businesses
            can monitor deployment activity, view project status, manage
            domains, and receive deployment notifications without switching
            between multiple platforms.
          </p>
        </>
      ),
    },
    {
      title: "About ChatB",
      content: (
        <>
          <p>
            <strong>ChatB</strong> is an all-in-one{" "}
            <strong>Business Operating System (Business OS)</strong> designed to
            help businesses manage every aspect of their operations from a
            single platform.
          </p>
          <p>
            Instead of using separate applications for communication, CRM,
            project management, website management, deployments, customer
            support, and team collaboration, ChatB brings everything together
            into one centralized workspace.
          </p>
          <p>ChatB helps businesses manage:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Customer Communication</li>
            <li>CRM &amp; Lead Management</li>
            <li>Project Management</li>
            <li>Team Collaboration</li>
            <li>Website Management</li>
            <li>Website Deployment</li>
            <li>Marketing Automation</li>
            <li>Business Analytics</li>
            <li>Business Workflows</li>
            <li>AI Assistants</li>
            <li>Integrations</li>
          </ul>
          <p>
            The Vercel Integration extends ChatB by allowing businesses to
            manage their web hosting and deployments directly from the ChatB
            dashboard.
          </p>
        </>
      ),
    },
    {
      title: "Features",
      content: (
        <>
          <p>After connecting your Vercel account, ChatB can provide:</p>

          <h3 className="text-lg font-semibold text-foreground">
            Account Management
          </h3>
          <ul className="list-disc pl-6 space-y-2">
            <li>Connect your Vercel account securely using OAuth</li>
            <li>View connected account details</li>
            <li>View Teams and Organizations</li>
            <li>Manage multiple Vercel accounts</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Project Management
          </h3>
          <p>View all your Vercel projects including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Project Name</li>
            <li>Framework</li>
            <li>Repository</li>
            <li>Production Domain</li>
            <li>Git Provider</li>
            <li>Team</li>
            <li>Environment</li>
            <li>Last Updated</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Deployment Monitoring
          </h3>
          <p>Monitor deployments in real time.</p>
          <p>Supported deployment statuses include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Ready</li>
            <li>Building</li>
            <li>Queued</li>
            <li>Failed</li>
            <li>Canceled</li>
            <li>Error</li>
          </ul>
          <p>Deployment details include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Deployment ID</li>
            <li>Commit</li>
            <li>Branch</li>
            <li>Build Duration</li>
            <li>Created Time</li>
            <li>Finished Time</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Deployment History
          </h3>
          <p>Browse complete deployment history.</p>
          <p>View:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Previous Deployments</li>
            <li>Deployment Logs</li>
            <li>Commit History</li>
            <li>Build Duration</li>
            <li>Deployment Author</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">Domains</h3>
          <p>View all connected domains.</p>
          <p>Including:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Production Domains</li>
            <li>Preview Domains</li>
            <li>SSL Status</li>
            <li>Domain Verification Status</li>
            <li>DNS Status</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Environment Variables
          </h3>
          <p>View configured environment variables.</p>
          <p>Supported actions (depending on permissions):</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>View Variables</li>
            <li>Create Variables</li>
            <li>Update Variables</li>
            <li>Delete Variables</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">Build Logs</h3>
          <p>View deployment logs directly inside ChatB.</p>
          <p>Examples include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Build Output</li>
            <li>Install Logs</li>
            <li>Runtime Errors</li>
            <li>Deployment Errors</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Notifications
          </h3>
          <p>Receive notifications when:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Deployment Started</li>
            <li>Deployment Completed</li>
            <li>Deployment Failed</li>
            <li>New Deployment Created</li>
            <li>Domain Updated</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">Analytics</h3>
          <p>Monitor:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Total Deployments</li>
            <li>Successful Deployments</li>
            <li>Failed Deployments</li>
            <li>Average Build Time</li>
            <li>Recent Activity</li>
          </ul>
        </>
      ),
    },
    {
      title: "How to Connect",
      content: (
        <>
          <h3 className="text-lg font-semibold text-foreground">Step 1</h3>
          <p>Log in to your ChatB account.</p>
          <p>Navigate to:</p>
          <p className="bg-muted p-2 rounded font-mono text-sm">
            Settings → Integrations → Vercel
          </p>

          <h3 className="text-lg font-semibold text-foreground">Step 2</h3>
          <p>Click:</p>
          <p className="bg-muted p-2 rounded font-mono text-sm">
            Connect Vercel
          </p>

          <h3 className="text-lg font-semibold text-foreground">Step 3</h3>
          <p>You'll be redirected to the Vercel authorization page.</p>
          <p>Review the requested permissions.</p>
          <p>Click:</p>
          <p className="bg-muted p-2 rounded font-mono text-sm">Authorize</p>

          <h3 className="text-lg font-semibold text-foreground">Step 4</h3>
          <p>After authorization, Vercel redirects you back to ChatB.</p>
          <p>Your account is now connected.</p>

          <h3 className="text-lg font-semibold text-foreground">Step 5</h3>
          <p>ChatB automatically synchronizes:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Projects</li>
            <li>Teams</li>
            <li>Deployments</li>
            <li>Domains</li>
            <li>Environment Settings</li>
          </ul>
        </>
      ),
    },
    {
      title: "Permissions Requested",
      content: (
        <>
          <p>
            ChatB only requests the permissions required to provide the
            integration features.
          </p>
          <p>
            Depending on your selected features, ChatB may request access to:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>User Profile</li>
            <li>Teams</li>
            <li>Projects</li>
            <li>Deployments</li>
            <li>Domains</li>
            <li>Environment Variables</li>
          </ul>
          <p>ChatB never requests unnecessary permissions.</p>
        </>
      ),
    },
    {
      title: "Security",
      content: (
        <>
          <p>
            Security is one of ChatB's highest priorities.
          </p>
          <p>The integration uses:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Secure OAuth 2.0 Authentication</li>
            <li>Encrypted Token Storage</li>
            <li>HTTPS Communication</li>
            <li>Access Tokens stored securely</li>
            <li>No password collection</li>
          </ul>
          <p>Your Vercel credentials are never stored by ChatB.</p>
        </>
      ),
    },
    {
      title: "Disconnecting the Integration",
      content: (
        <>
          <p>You can disconnect your Vercel account at any time.</p>
          <p>Navigate to:</p>
          <p className="bg-muted p-2 rounded font-mono text-sm">
            Settings → Integrations → Vercel → Disconnect
          </p>
          <p>
            Disconnecting immediately revokes ChatB's access to your Vercel
            account.
          </p>
        </>
      ),
    },
    {
      title: "Troubleshooting",
      content: (
        <>
          <h3 className="text-lg font-semibold text-foreground">
            Unable to Connect
          </h3>
          <p>Possible reasons:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Authorization was cancelled</li>
            <li>Expired login session</li>
            <li>Network connection issue</li>
          </ul>
          <p>Try reconnecting your account.</p>

          <h3 className="text-lg font-semibold text-foreground">
            No Projects Found
          </h3>
          <p>Verify:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Your account owns projects</li>
            <li>Correct Team is selected</li>
            <li>ChatB has the required permissions</li>
          </ul>

          <h3 className="text-lg font-semibold text-foreground">
            Deployment Status Not Updating
          </h3>
          <p>Deployment information is synchronized automatically.</p>
          <p>If updates are delayed:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Refresh the dashboard</li>
            <li>Reconnect the integration</li>
            <li>Verify webhook configuration (if enabled)</li>
          </ul>
        </>
      ),
    },
    {
      title: "Frequently Asked Questions",
      content: (
        <>
          <h3 className="text-lg font-semibold text-foreground">
            Does ChatB deploy my applications?
          </h3>
          <p>
            No. Deployments continue to be managed by Vercel. ChatB provides
            monitoring, visibility, and management tools through the Vercel API.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Can I connect multiple Vercel accounts?
          </h3>
          <p>
            Yes. You can connect multiple accounts and teams, depending on your
            ChatB subscription.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Does ChatB store my source code?
          </h3>
          <p>
            No. ChatB does not access or store your application source code.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Is my data secure?
          </h3>
          <p>
            Yes. ChatB uses industry-standard encryption and OAuth
            authentication to protect your account.
          </p>

          <h3 className="text-lg font-semibold text-foreground">
            Can I remove ChatB's access later?
          </h3>
          <p>
            Yes. You can disconnect the integration from ChatB or revoke access
            from your Vercel account at any time.
          </p>
        </>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Vercel Integration Documentation"
      lastUpdated="June 19, 2026"
      description="Learn how to connect your Vercel account to ChatB and manage your deployments directly from your business dashboard."
      sections={sections}
    />
  );
};

export default VercelIntegration;
