import type { UserPlan } from "~/types/user";

export default function apiPlan() {
  const api = useApi();

  function generateCheckout(plan: Exclude<UserPlan, "free">) {
    return api<{ url: string }>(endpoint(endpoints.plan.checkout, { plan }), {
      method: "POST",
    });
  }

  function billingPortal() {
    return api<{ url: string }>(endpoint(endpoints.plan.portal));
  }

  return {
    billingPortal,
    generateCheckout,
  };
}
