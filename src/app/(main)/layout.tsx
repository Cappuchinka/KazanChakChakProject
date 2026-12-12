import { Geist, Geist_Mono } from "next/font/google";
import React, { ReactNode } from "react";
import "../globals.css";
import Toolbar from "@widgets/toolbar";
import Container from "@widgets/container";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function RootLayout({
    children
}: {
    children: ReactNode
}) {
  return (
    <>
      <Toolbar/>

      <Container>
        {children}
      </Container>
    </>
  );
}
