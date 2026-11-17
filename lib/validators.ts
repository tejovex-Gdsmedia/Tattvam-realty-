// Shared validation used by both EnquiryForm (client) and
// app/api/enquiry/route.ts (server), so the rules can never drift apart.

export interface EnquiryInput {
  name: string;
  phone: string;
  email?: string;
  service?: string;
  message?: string;
  /** Honeypot field — must stay empty. Filled in = bot. */
  company?: string;
}

export interface ValidationError {
  field: keyof EnquiryInput;
  message: string;
}

export function isValidPhone(value: string): boolean {
  return value.replace(/[^0-9]/g, "").length >= 7;
}

export function isValidEmail(value: string): boolean {
  if (!value) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function validateEnquiry(input: Partial<EnquiryInput>): ValidationError[] {
  const errors: ValidationError[] = [];

  if (!input.name || !input.name.trim()) {
    errors.push({ field: "name", message: "Please enter your full name." });
  }

  if (!input.phone || !input.phone.trim()) {
    errors.push({ field: "phone", message: "Please enter your phone number." });
  } else if (!isValidPhone(input.phone)) {
    errors.push({ field: "phone", message: "Please enter a valid phone number." });
  }

  if (input.email && !isValidEmail(input.email)) {
    errors.push({ field: "email", message: "Please enter a valid email address." });
  }

  return errors;
}
