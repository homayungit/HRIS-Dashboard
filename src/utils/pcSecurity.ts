import { PCFingerprint } from '../types';

// This is the allowed PC fingerprint - update this when you want to authorize a new PC
const ALLOWED_PC_FINGERPRINT = "dev-mode-allowed"; // Set to "dev-mode-allowed" for development

export const generatePCFingerprint = (): string => {
  const fingerprint: PCFingerprint = {
    userAgent: navigator.userAgent,
    screen: `${screen.width}x${screen.height}x${screen.colorDepth}`,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    language: navigator.language,
    platform: navigator.platform
  };
  
  // Create a simple hash of the fingerprint
  const fingerprintString = JSON.stringify(fingerprint);
  let hash = 0;
  for (let i = 0; i < fingerprintString.length; i++) {
    const char = fingerprintString.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  
  return hash.toString(36);
};

export const isPCAuthorized = (): boolean => {
  // For development, always return true
  if (ALLOWED_PC_FINGERPRINT === "dev-mode-allowed") {
    return true;
  }
  
  const currentFingerprint = generatePCFingerprint();
  return currentFingerprint === ALLOWED_PC_FINGERPRINT;
};

export const getCurrentPCFingerprint = (): string => {
  return generatePCFingerprint();
};