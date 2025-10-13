import "./globals.css";

export const metadata = {
  title: "Mehriddin Saidov — Frontend Developer (React, Next.js, Tailwind)",
  description:
    "Portfolio of Mehriddin Saidov — Frontend Developer specializing in React, Next.js, and modern web UI design. Explore my projects and contact for collaboration.",
  keywords: [
    "Mehriddin Saidov",
    "Frontend Developer",
    "React",
    "Next.js",
    "Tailwind CSS",
    "Web Developer",
    "UI/UX",
    "Portfolio",
  ],
  authors: [{ name: "Mehriddin Saidov" }],
  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },
  verification: {
    google: "CqG0SbNbqHE1HLvUYweObAi7ydDQw13wbdMnvEP7CmU", // Google meta tag verification
  },
  openGraph: {
    title: "Mehriddin Saidov — Frontend Developer Portfolio",
    description:
      "Explore Mehriddin Saidov’s projects in React, Next.js, and Tailwind. Creative and modern frontend interfaces.",
    url: "https://mehriddin-portfolio.vercel.app",
    siteName: "Mehriddin Saidov Portfolio",
    images: [
      {
        url: "https://mehriddin-portfolio.vercel.app/logo.png",
        width: 800,
        height: 600,
        alt: "Mehriddin Saidov Portfolio Logo",
      },
    ],
    type: "website",
    locale: "en_US",
  },
};


export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
