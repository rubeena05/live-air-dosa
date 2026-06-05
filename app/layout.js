import localFont from "next/font/local";
import OrderProvider from "./providers/OrderProvider";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});

export const metadata = {
  title: "AirDosa — AI-Powered Instant Dosa Delivery",
  description:
    "Crispy dosas delivered by smart drones in minutes. Bengaluru's fastest AI-powered dosa delivery.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-[family-name:var(--font-geist-sans)] antialiased`}
      >
        <OrderProvider>{children}</OrderProvider>
      </body>
    </html>
  );
}
