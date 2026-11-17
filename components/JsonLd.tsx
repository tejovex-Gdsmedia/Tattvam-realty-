/** Injects a JSON-LD script tag. Data is always generated server-side
 * from our own lib/schema.ts builders — never from user input. */
export function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[];
}) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
