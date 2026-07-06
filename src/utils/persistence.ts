const STORAGE_KEY = 'security_bundle_config';

export interface SavedConfiguration {
  quantities: Record<string, Record<string, number>>;
  selectedVariant: Record<string, string>;
}

export const saveConfig = (quantities: Record<string, Record<string, number>>, selectedVariant: Record<string, string>): void => {
  try {
    const config: SavedConfiguration = { quantities, selectedVariant };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch (error) {
    console.error('Failed to save configuration to localStorage:', error);
  }
};

export const loadConfig = (): SavedConfiguration | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data) as SavedConfiguration;
  } catch (error) {
    console.error('Failed to load configuration from localStorage:', error);
    return null;
  }
};

export const clearConfig = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear configuration from localStorage:', error);
  }
};
