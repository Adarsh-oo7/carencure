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
