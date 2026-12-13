export const FORMSUBMIT_ENDPOINT = 'https://formsubmit.co/ajax/a9d6b96eba2c033545f0f8f196ac6e70'

// Accept only a successful HTTP response with explicit transport confirmation.
export async function requireAcceptedEnquiry(response: Response): Promise<void> {
  if (!response.ok) throw new Error('Enquiry request rejected')
  const result: unknown = await response.json()
  if (
    !result ||
    typeof result !== 'object' ||
    !('success' in result) ||
    (result.success !== true && result.success !== 'true')
  ) {
    throw new Error('Enquiry acceptance not confirmed')
  }
}

export async function submitEnquiry(
  payload: Record<string, unknown>,
  timeoutMs: number = 10000
): Promise<void> {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const response = await fetch(FORMSUBMIT_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    })
    await requireAcceptedEnquiry(response)
  } finally {
    clearTimeout(timer)
  }
}
