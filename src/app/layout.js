import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata = {
  title: "RDO Trust | Healthcare for Rural Tamil Nadu",
  description: "Rural Development Organisation Trust - Building healthier rural communities across Tamil Nadu through accessible healthcare, dignity, and compassion.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={cn("antialiased min-h-screen flex flex-col")}>
        {children}
      </body>
    </html>
  );
}
