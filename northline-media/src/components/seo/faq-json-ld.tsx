import { settledFaqs } from "@/config/faq";
import { JsonLd } from "./json-ld";

export function FaqJsonLd() {
  return (
    <JsonLd
      data={{
        "@type": "FAQPage",
        mainEntity: settledFaqs.map((faq) => ({ "@type": "Question", name: faq.question, acceptedAnswer: { "@type": "Answer", text: faq.answer } })),
      }}
    />
  );
}
