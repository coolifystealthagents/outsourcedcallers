const photos = [
  {"src": "/section-images/D-OFFICE-013.webp", "alt": "Assistant reviewing paperwork"},
  {"src": "/section-images/D-OFFICE-012.webp", "alt": "Assistant taking notes"},
  {"src": "/section-images/D-OFFICE-011.webp", "alt": "Assistant handling a call"},
  {"src": "/section-images/D-I06-001.webp", "alt": "Customer support specialist taking a call"},
  {"src": "/section-images/D-OFFICE-014.webp", "alt": "Assistant reviewing paperwork"},
];

const sections: Record<string, number[]> = {
  "inbound-call-handling": [0, 1],
  "order-confirmation-calls": [2, 1],
  "reception-overflow": [0, 1],
  "outbound-lead-qualification": [3, 1],
  "appointment-setting": [0, 1],
  "customer-follow-up-calls": [1, 2],
  "event-registration-calls": [1, 2],
  "win-back-campaign-support": [3, 1],
  "renewal-reminder-calls": [1, 2],
  "complaint-resolution-calls": [2, 1],
  "customer-payment-reminder-calls": [2, 1],
  "product-launch-announcement-calls": [1, 2],
  "survey-calling": [2, 1],
  "database-verification-calls": [0, 1],
  "call-quality-review": [4, 1],
};

export function sectionPhoto(slug: string, slot: number) {
  const route = slug.split("/").filter(Boolean).pop() || "";
  const index = sections[route]?.[slot] ?? (slot % photos.length);
  return photos[index] ?? photos[0];
}
