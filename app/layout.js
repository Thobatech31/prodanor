import "./globals.css";

export const metadata = {
  title: "Prodanor Concepts - The Brand Boss",
  description: "Leading printing and branding agency in Nigeria. We provide innovative visual solutions for businesses.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet"/>
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
