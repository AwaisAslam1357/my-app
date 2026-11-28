import Providers from "./component/Provider";
import "./globals.css";

export const metadata = {
  title: "Expense Tracker",
  description: "Track your income, expenses, and transaction history",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
       <Providers>{children}</Providers>
      </body>
    </html>
  );
}