"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const DataDeletionInstructions = () => {
  const sections = [
    {
      title: "Requesting Data Deletion",
      content: (
        <p>
          You can request deletion of your personal data by emailing our support team from your registered
          account email address, or by contacting us through your account support channel.
        </p>
      ),
    },
    {
      title: "Information to Include",
      content: (
        <>
          <p>To process your request quickly, include the following details:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Registered email address and account or organization name.</li>
            <li>Reason for the deletion request (optional).</li>
            <li>Whether you want account closure in addition to data deletion.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Verification Process",
      content: (
        <p>
          For security, we may verify your identity before acting on deletion requests. Additional verification may
          be required for organization-level or admin-managed accounts.
        </p>
      ),
    },
    {
      title: "Processing Timeline",
      content: (
        <p>
          Once verified, we begin processing your request promptly. Processing time may vary depending on account
          complexity, legal requirements, and backup retention windows.
        </p>
      ),
    },
    {
      title: "What Gets Deleted",
      content: (
        <>
          <p>Depending on your request, deletion may include:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Profile and account-identifying details.</li>
            <li>Stored contact records and conversation history associated with your account.</li>
            <li>Operational metadata linked to your personal data where feasible.</li>
          </ul>
        </>
      ),
    },
    {
      title: "Data We May Retain",
      content: (
        <p>
          We may retain limited information when required for legal compliance, dispute resolution, fraud
          prevention, security, or enforcement of agreements, as permitted by applicable law.
        </p>
      ),
    },
    {
      title: "Contact for Requests",
      content: (
        <p>
          Send deletion requests to{" "}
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
      title="Data Deletion Instructions"
      lastUpdated="February 22, 2026"
      description="Use these instructions to request deletion of personal data associated with your ChatB account."
      sections={sections}
    />
  );
};

export default DataDeletionInstructions;
