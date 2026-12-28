import { Plus } from "lucide-react";
import type { Faq } from "@/config/faq";
import { PolicyNote } from "./policy-note";

export function FaqList({ items }: { items: Faq[] }) {
  return (
    <div className="border-t border-line-strong">
      {items.map((faq) => (
        <details key={faq.question} className="group border-b border-line">
          <summary className="flex min-h-11 list-none items-center justify-between gap-6 rounded-sm py-5 text-lg font-medium transition-colors hover:text-accent-hover [&::-webkit-details-marker]:hidden">
            {faq.question}
            <Plus aria-hidden="true" className="size-5 shrink-0 text-accent transition-transform duration-200 group-open:rotate-45" />
          </summary>
          <p className="max-w-2xl pr-10 pb-6 leading-relaxed text-muted">
            {faq.answer} {faq.policy && <PolicyNote policy={faq.policy} />}
          </p>
        </details>
      ))}
    </div>
  );
}
