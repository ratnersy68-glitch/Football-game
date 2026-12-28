"use client";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/ui/section-intro";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return (
    <PageHeader title="Something went wrong" actions={<Button onClick={reset}>Try again</Button>}>
      This page didn&apos;t load properly. Trying again often fixes it.
    </PageHeader>
  );
}
