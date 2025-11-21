import './globals.css';

export const metadata = {
  title: "MnexGenAI – AI Automation",
  description: "AI Automation & Digital Solutions"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-black text-white">{children}</body>
    </html>
  );
}
