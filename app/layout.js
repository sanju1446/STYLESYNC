import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display"
});

const body = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body"
});

export const metadata = {
  title: "AI Wardrobe — Your Personal Stylist",
  description: "An AI stylist that learns your wardrobe and your taste."
};

// Runs before paint so the site never flashes light-mode before switching
// to the persisted (or default) dark theme (spec §1).
const themeBootScript = `
(function() {
  try {
    var stored = localStorage.getItem('theme');
    var isLight = stored === 'light';
    document.documentElement.classList.toggle('dark', !isLight);
  } catch (e) {}
})();
`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript }} />
      </head>
      <body className={`${display.variable} ${body.variable} font-body`}>
        {children}
      </body>
    </html>
  );
}
