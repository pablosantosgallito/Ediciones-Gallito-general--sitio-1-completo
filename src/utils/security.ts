export function sanitizeInput(input: string): string {
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .replace(/data:text\/html/gi, '')
    .trim();
}

export function sanitizeEmail(email: string): string {
  return email.toLowerCase().trim().replace(/[<>()[\]\\,;:\s@"]/g, (match) => {
    if (match === '@' || match === '.') return match;
    return '';
  });
}

export function sanitizeHTML(html: string): string {
  const div = document.createElement('div');
  div.textContent = html;
  return div.innerHTML;
}

export function validateEmail(email: string): boolean {
  const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  return emailRegex.test(email) && email.length <= 254;
}

export function validateName(name: string): boolean {
  return name.length >= 2 && name.length <= 100 && /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s'-]+$/.test(name);
}

export function validateMessage(message: string): boolean {
  return message.length >= 10 && message.length <= 5000;
}

export function detectSuspiciousPatterns(text: string): boolean {
  const suspiciousPatterns = [
    /<script/i,
    /javascript:/i,
    /on\w+=/i,
    /data:text\/html/i,
    /<iframe/i,
    /eval\(/i,
    /expression\(/i,
    /import\s+/i,
    /document\./i,
    /window\./i,
  ];

  return suspiciousPatterns.some(pattern => pattern.test(text));
}

export function rateLimit(key: string, maxAttempts: number, timeWindowMs: number): boolean {
  const now = Date.now();
  const attemptsKey = `attempts_${key}`;
  const timestampKey = `timestamp_${key}`;

  const attempts = parseInt(sessionStorage.getItem(attemptsKey) || '0');
  const firstAttemptTime = parseInt(sessionStorage.getItem(timestampKey) || String(now));

  if (now - firstAttemptTime > timeWindowMs) {
    sessionStorage.setItem(attemptsKey, '1');
    sessionStorage.setItem(timestampKey, String(now));
    return true;
  }

  if (attempts >= maxAttempts) {
    return false;
  }

  sessionStorage.setItem(attemptsKey, String(attempts + 1));
  return true;
}
