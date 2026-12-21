import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // PROVISIONAL. The app ID becomes permanent once the app is published to either store.
  // Confirm it (ideally a reverse of a domain the gym owns) before the first native build.
  appId: 'com.point1fitness.app',
  appName: 'Point 1 Fitness',
  webDir: 'dist',
};

export default config;
