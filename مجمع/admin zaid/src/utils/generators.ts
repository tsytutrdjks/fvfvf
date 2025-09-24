export function generateUniqueId() {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

export function generateRandomEmail(name: string) {
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  return `${name.toLowerCase().replace(/\s+/g, '.')}@${randomSuffix}.edu`;
}

export function generateRandomPassword(length = 12) {
  const charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";
  let password = "";
  for (let i = 0, n = charset.length; i < length; ++i) {
    password += charset.charAt(Math.floor(Math.random() * n));
  }
  return password;
}

export function generateDomain(base: string) {
  return base.toLowerCase().replace(/[^a-z0-9]/g, '');
}
