export type PilotRequestFields = {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  organisationName: string;
};

export const pilotStorageKey = 'complibridge_pilot_requests';

export function savePilotRequest(fields: PilotRequestFields): void {
  const storedValue = window.localStorage.getItem(pilotStorageKey);
  const previousSubmissions: unknown =
    storedValue === null ? [] : JSON.parse(storedValue);

  if (!Array.isArray(previousSubmissions)) {
    throw new Error('Invalid pilot request storage format');
  }

  const submission = {
    fullName: fields.fullName.trim(),
    phoneNumber: fields.phoneNumber.trim(),
    emailAddress: fields.emailAddress.trim(),
    organisationName: fields.organisationName.trim(),
    submittedAt: new Date().toISOString(),
  };

  const updatedSubmissions = [...previousSubmissions, submission];
  window.localStorage.setItem(
    pilotStorageKey,
    JSON.stringify(updatedSubmissions)
  );
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,25}$/;

export function validatePilotFields(
  fields: PilotRequestFields
): Partial<Record<keyof PilotRequestFields, string>> {
  const errors: Partial<Record<keyof PilotRequestFields, string>> = {};

  if (fields.fullName.trim().length === 0) {
    errors.fullName = 'Please enter your full name.';
  }

  const trimmedPhone = fields.phoneNumber.trim();
  const digitCount = trimmedPhone.replace(/\D/g, '').length;
  if (
    trimmedPhone.length === 0 ||
    !PHONE_PATTERN.test(trimmedPhone) ||
    digitCount < 7
  ) {
    errors.phoneNumber = 'Please enter a valid phone number.';
  }

  const trimmedEmail = fields.emailAddress.trim();
  if (trimmedEmail.length === 0 || !EMAIL_PATTERN.test(trimmedEmail)) {
    errors.emailAddress = 'Please enter a valid email address.';
  }

  if (fields.organisationName.trim().length === 0) {
    errors.organisationName = 'Please enter your organisation name.';
  }

  return errors;
}
