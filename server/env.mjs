export function loadEnv() {
  try {
    process.loadEnvFile();
  } catch (error) {
    if (error && error.code !== 'ENOENT') throw error;
  }
}
