import "./globals.css";

export const metadata = {
  title: "Revina Chitra Sagita | Professional Portfolio",
  description:
    "Professional portfolio of Revina Chitra Sagita. Technology, Innovation, Project Leadership, and Digital Product Development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}