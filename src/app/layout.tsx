import type { Metadata } from "next";
import { Archivo, IBM_Plex_Sans_KR, Source_Code_Pro } from "next/font/google";
import "./globals.css";
import { TodoProvider } from "@/context/TodoContext";
import { AppShell } from "@/components/layout/AppShell";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-archivo",
});

const ibmPlexSansKr = IBM_Plex_Sans_KR({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-sans-kr",
});

const sourceCodePro = Source_Code_Pro({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-source-code-pro",
});

export const metadata: Metadata = {
  title: "Kusa Labor — 풀뽑기 & 토벌 노트",
  description: "오리지널 파트너와 함께하는 감성 게이미피케이션 할 일 관리 앱",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body
        className={`${archivo.variable} ${ibmPlexSansKr.variable} ${sourceCodePro.variable} antialiased`}
      >
        <TodoProvider>
          <AppShell>{children}</AppShell>
        </TodoProvider>
      </body>
    </html>
  );
}
