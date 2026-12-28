import { policyLabels, site, type PolicyKey } from "@/config/site";

/** A business policy, or a visible placeholder until the business decides it. */
export function PolicyNote({ policy }: { policy: PolicyKey }) {
  const text = site.policies[policy];
  if (text) return <>{text}</>;
  return (
    <span className="mt-1 inline-block rounded-sm border border-dashed border-line-strong px-2 py-0.5 text-[0.9375rem] text-text">
      To be confirmed: {policyLabels[policy].charAt(0).toLowerCase() + policyLabels[policy].slice(1)}
    </span>
  );
}
