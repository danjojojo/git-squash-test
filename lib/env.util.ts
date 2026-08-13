export function getRequiredEnv(key: string) {
  const envKey = process.env[key];
  if (!envKey) {
    throw new Error(`Missing env key: ${key}`);
  }
  return envKey;
}
