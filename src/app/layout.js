import "./globals.css";

export const metadata = {
  title: "Assignment Tracker",
  description: "Keep track of your assignments and deadlines.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
