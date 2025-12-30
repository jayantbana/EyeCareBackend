import type { Metadata } from "next";
import "./globals.css";
import DisclaimerModal from '@/components/DisclaimerModal';
import FloatingContactButton from '@/components/FloatingContactButton';

export const metadata: Metadata = {
  title: "Office of Viren Sibal - Legal Services",
  description: "Result-oriented legal excellence",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <DisclaimerModal />
        <FloatingContactButton />
        {children}
      </body>
    </html>
  );
}
