"use client";

import LegalPageTemplate from "@/components/legal/LegalPageTemplate";

const CancellationPolicy = () => {
  const sections = [
    {
      title: "Overview",
      content: (
        <p>
          This Cancellation Policy explains how subscription cancellation, plan downgrades, and service
          termination work for ChatB products and services.
        </p>
      ),
    },
    {
      title: "Subscription Cancellation",
      content: (
        <p>
          You can cancel your subscription at any time from your account settings or by contacting our support
          team. Cancellation prevents future renewals after the current billing cycle ends.
        </p>
      ),
    },
    {
      title: "Effective Date of Cancellation",
      content: (
        <p>
          Unless otherwise required by law, cancellation takes effect at the end of your active paid term. You
          will continue to have access to paid features until that term expires.
        </p>
      ),
    },
    {
      title: "Refunds",
      content: (
        <p>
          Fees already paid are generally non-refundable except where required by applicable law or where
          explicitly stated in a separate written agreement.
        </p>
      ),
    },
    {
      title: "Plan Changes",
      content: (
        <p>
          If you downgrade your plan, the change may apply immediately or at the next billing cycle based on your
          subscription terms. Feature access may be adjusted according to the selected plan.
        </p>
      ),
    },
    {
      title: "Account Deletion",
      content: (
        <p>
          You may request account deletion by contacting support. Deletion requests are handled in accordance with
          our Privacy Policy and applicable data retention obligations.
        </p>
      ),
    },
    {
      title: "Contact",
      content: (
        <p>
          For cancellation-related requests, contact us at{" "}
          <a href="mailto:billing@chatb.app" className="text-primary hover:underline">
            billing@chatb.app
          </a>
          .
        </p>
      ),
    },
  ];

  return (
    <LegalPageTemplate
      title="Cancellation Policy"
      lastUpdated="February 22, 2026"
      description="This policy explains cancellation timing, renewals, refunds, and account closure for ChatB subscriptions."
      sections={sections}
    />
  );
};

export default CancellationPolicy;
