import { processSteps } from "@/config/site";
import { cn } from "@/lib/cn";

// Each step sits higher than the last on wide screens.
const rise = ["lg:mt-36", "lg:mt-24", "lg:mt-12", "lg:mt-0"];

export function Process() {
  return (
    <ol className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
      {processSteps.map((step, index) => (
        <li key={step.title} className={cn("border-t-2 border-accent pt-5", rise[index])}>
          <span aria-hidden="true" className="font-display text-4xl font-semibold tracking-tight">{index + 1}</span>
          <h3 className="mt-5 text-xl leading-snug font-medium">{step.title}</h3>
          <p className="mt-3 leading-relaxed text-muted">{step.body}</p>
        </li>
      ))}
    </ol>
  );
}
