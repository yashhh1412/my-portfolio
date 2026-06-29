import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {

  title: "Yash | Full Stack Developer",

  description:
  "Yash's personal portfolio website. Full Stack Developer building modern web applications.",

};



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {


  return (

    <html lang="en">

      <body>

        {children}

      </body>

    </html>

  );

}