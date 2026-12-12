import "./globals.css";
import "leaflet/dist/leaflet.css";

export const metadata = {
  title: "Asad Ali | Full Stack Developer",
  description: "Muhammad Asad Ali Akbar - Full Stack Developer Portfolio",
  icons: {
    icon: "/Asad.svg",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function () {
  try {
    var theme = localStorage.getItem("theme");
    if (theme !== "light" && theme !== "dark") {
      theme = "dark";
    }
    document.documentElement.setAttribute("data-theme", theme);
  } catch (error) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <script
          id="theme-init"
          dangerouslySetInnerHTML={{ __html: themeInitScript }}
        />
      </head>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}