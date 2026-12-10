import { createFileRoute } from "@tanstack/react-router";
import { services } from "@/data/services";

export const Route = createFileRoute("/institucije/digitalni-sertifikati/")({
  component: DigitalCertificatesIndex,
});

function DigitalCertificatesIndex() {
  const section = services.find((service) => service.slug === "digitalni-sertifikati")?.content?.[0];

  if (!section) return null;

  return (
    <section>
      <h2>{section.heading}</h2>
      {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {section.list && (
        <ul>
          {section.list.map((item) => {
            const boldText = item.match(/^\*\*(.+?)\*\*(.*)$/);
            return <li key={item}>{boldText ? <><strong>{boldText[1]}</strong>{boldText[2]}</> : item}</li>;
          })}
        </ul>
      )}
    </section>
  );
}
