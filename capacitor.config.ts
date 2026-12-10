import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.quiniela.champions2627",
  appName: "Quiniela Champions",
  webDir: "www",
  server: {
    // Carga la app segura en producción (HTTPS obligatorio, 0 secretos dentro del APK)
    url: "https://quiniela-champions-26-27.vercel.app",
    cleartext: false,
    allowNavigation: [
      "quiniela-champions-26-27.vercel.app",
      "*.supabase.co",
      "a.espncdn.com"
    ],
  },
  android: {
    backgroundColor: "#060b19",
    allowMixedContent: false,
    captureInput: true,
    webContentsDebuggingEnabled: false,
    adjustMarginsForEdgeToEdge: "force",
  },
  ios: {
    backgroundColor: "#060b19",
    contentInset: "automatic",
    allowsLinkPreview: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 1500,
      backgroundColor: "#060b19",
      showSpinner: false,
      androidScaleType: "CENTER_INSIDE",
    },
    StatusBar: {
      overlaysWebView: false,
      style: "DARK",
      backgroundColor: "#060b19",
    },
  },
};

export default config;
