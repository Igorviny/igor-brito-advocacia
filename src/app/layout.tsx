import type { Metadata } from "next";
import Navigation, { Footer } from "./navigation";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://igor-brito-advocacia.vercel.app"),
  title: { default: "Igor Brito Advocacia | Direito Civil em São Paulo", template: "%s | Igor Brito Advocacia" },
  description: "Igor Vinícius de Brito Santos, OAB/SP 496.791. Advocacia em contratos, responsabilidade civil, família e sucessões em São Paulo e em todo o Brasil.",
  authors: [{ name: "Igor Vinícius de Brito Santos" }],
  openGraph: { locale: "pt_BR", siteName: "Igor Brito Advocacia", type: "website", images: ["/hero-office.png"] },
  robots: process.env.VERCEL_ENV === "preview" ? {index:false, follow:false} : undefined
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><Navigation />{children}<Footer /></body></html>;
}
