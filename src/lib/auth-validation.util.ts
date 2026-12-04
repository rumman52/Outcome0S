const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateEmail(email: string): string | undefined {
  const trimmed = email.trim();
  if (!trimmed) {
    return "Enter your work email address.";
  }
  if (!EMAIL_PATTERN.test(trimmed)) {
    return "Enter a valid email address (e.g., founder@brand.com).";
  }
  return undefined;
}

export function validateRequiredText(
  value: string,
  fieldLabel: string,
  minLength = 2,
): string | undefined {
  const trimmed = value.trim();
  if (!trimmed) {
    return `${fieldLabel} is required.`;
  }
  if (trimmed.length < minLength) {
    return `${fieldLabel} must be at least ${minLength} characters.`;
  }
  return undefined;
}

export function validatePassword(
  password: string,
  requireStrong = false,
): string | undefined {
  if (!password) {
    return "Enter your password.";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters.";
  }
  if (requireStrong) {
    const hasLetter = /[A-Za-z]/.test(password);
    const hasNumber = /\d/.test(password);
    if (!hasLetter || !hasNumber) {
      return "Include at least one letter and one number.";
    }
  }
  return undefined;
}

export function validateConfirmPassword(
  password: string,
  confirmPassword: string,
): string | undefined {
  if (!confirmPassword) {
    return "Confirm your new password.";
  }
  if (password !== confirmPassword) {
    return "Passwords do not match.";
  }
  return undefined;
}

export function validateOtp(code: string, length = 6): string | undefined {
  const digits = code.replace(/\D/g, "");
  if (digits.length < length) {
    return `Enter the full ${length}-digit verification code.`;
  }
  return undefined;
}
