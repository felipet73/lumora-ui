import { registerLicense } from '@syncfusion/ej2-base';

let licenseRegistered = false;
type GlobalWithProcess = typeof globalThis & {
  __LUMORA_SYNCFUSION_LICENSE__?: string;
  process?: {
    env?: Record<string, string | undefined>;
  };
};

function readSyncfusionLicense(explicitLicense?: string) {
  if (explicitLicense) {
    return explicitLicense;
  }
  const globalLicense = (globalThis as GlobalWithProcess).__LUMORA_SYNCFUSION_LICENSE__;
  const processEnv = (globalThis as GlobalWithProcess).process?.env;
  const processLicense = processEnv?.NEXT_PUBLIC_SYNCFUSION_LICENSE;
  const processViteLicense = processEnv?.VITE_SYNCFUSION_LICENSE;

  return globalLicense ?? processLicense ?? processViteLicense;
}

export function ensureSyncfusionLicenseRegistered(explicitLicense?: string) {
  if (licenseRegistered) {
    return;
  }

  const key = readSyncfusionLicense(explicitLicense);
  if (!key) {
    const processEnv = (globalThis as GlobalWithProcess).process?.env;
    if (processEnv?.NODE_ENV !== 'production') {
      console.warn('[Lumora] Syncfusion license key was not found. Set NEXT_PUBLIC_SYNCFUSION_LICENSE or VITE_SYNCFUSION_LICENSE.');
    }
    return;
  }

  registerLicense(key);
  licenseRegistered = true;
}
