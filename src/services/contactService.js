export const contactEndpoint = (import.meta.env.VITE_CONTACT_ENDPOINT ?? '').trim()

export async function sendContact(details) {
  const response = await fetch(contactEndpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(Object.fromEntries(Object.entries(details).map(([key, value]) => [key, value.trim()]))),
    signal: AbortSignal.timeout(15000),
  })
  const result = await response.json().catch(() => null)
  if (!response.ok || result?.success !== true) {
    throw new Error('The hotel could not receive your message. Please try again or use the contact details above.')
  }
}
