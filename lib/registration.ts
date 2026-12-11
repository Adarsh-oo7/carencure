// ============================================================
// Single source of truth for regulatory registration claims.
// Every page that mentions NDIS / aged care registration reads from here,
// so a status change only needs to be made in one place.
// ============================================================

export const NDIS_REGISTRATION = {
  /**
   * Set to false until official NDIS Commission registration certificate
   * and registration ID are confirmed. Check service and funding eligibility for each enquiry.
   */
  isRegistered: false,
  registrationNumber: '',
  groups: [] as string[],
  registerUrl: 'https://www.ndiscommission.gov.au/provider-registration/find-registered-provider',
}

export const AGED_CARE_REGISTRATION = {
  /**
   * Care N Cure is NOT a registered Support at Home provider.
   * Do not name an associated-provider relationship without a verified written agreement.
   */
  isRegistered: false,
}

export const NDIS_STATUS_LINE =
  'Care N Cure is not an NDIS-registered provider and does not manage NDIS plans. For eligible nursing supports, self-managed or plan-managed participants may be able to use an unregistered provider. Confirm the support, available funding and billing arrangements before booking.'
