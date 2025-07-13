export function generateWiFiQRString(
  ssid: string,
  password: string,
  encryption: string,
  hidden: boolean
): string {
  const encryptionType = encryption === 'nopass' ? '' : encryption;
  const hiddenFlag = hidden ? 'true' : 'false';
  
  return `WIFI:T:${encryptionType};S:${ssid};P:${password};H:${hiddenFlag};;`;
}

export function validateWiFiForm(ssid: string, password: string, encryption: string): string | null {
  if (!ssid.trim()) {
    return 'Network name (SSID) is required';
  }
  
  if (encryption !== 'nopass' && !password.trim()) {
    return 'Password is required for secured networks';
  }
  
  if (ssid.length > 32) {
    return 'Network name must be 32 characters or less';
  }
  
  return null;
}