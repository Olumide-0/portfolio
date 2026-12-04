import type { Metadata } from "next";
import { Archivo_Black, DM_Sans, Epilogue, Fraunces, Inter, Lora, Young_Serif } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({ variable: "--font-dm-sans", subsets: ["latin"] });
const epilogue = Epilogue({ variable: "--font-epilogue", subsets: ["latin"] });
const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const archivo = Archivo_Black({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: "400",
});

const youngSerif = Young_Serif({
  variable: "--font-young-serif",
  subsets: ["latin"],
  weight: "400",
});

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], axes: ["opsz"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], style: ["normal", "italic"] });

export const metadata: Metadata = {
  title: "Abdulquadri — Front-end Developer",
  description:
    "Abdulquadri is a front-end developer who loves building delightful experiences on the web.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${dmSans.variable} ${epilogue.variable} ${lora.variable} ${archivo.variable} ${youngSerif.variable} ${fraunces.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
