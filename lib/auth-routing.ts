/**
 * Where to send a user after authentication, based on their profile status.
 * Keeps successful logins out of the pre-auth Welcome/CTA screen (which made a
 * successful login look like a failure). Draft or missing profile → onboarding;
 * pending/rejected → the verification-pending screen; verified → into the app.
 */
export function destinationForStatus(status: string | null | undefined): string {
  switch (status) {
    case "verified":
      return "/search";
    case "pending_review":
    case "rejected":
      return "/pending";
    default:
      return "/onboarding/account-type";
  }
}
