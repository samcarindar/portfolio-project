import "./globals.css";

import { SettingsProvider, defaultSettings } from "src/components/settings";
import { ThemeProvider } from "src/theme/theme-provider";

export const metadata = {
  title: "Portfolio",
  description: "Portfolio built with the Minimal theme",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <SettingsProvider settings={defaultSettings}>
          <ThemeProvider>{children}</ThemeProvider>
        </SettingsProvider>
      </body>
    </html>
  );
}
