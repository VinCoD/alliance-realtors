import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { Footer, Header } from "@/components";
import "./globals.css";

const serif = Cormorant_Garamond({ subsets:["latin"], variable:"--serif", weight:["500","600","700"] });
const sans = Manrope({ subsets:["latin"], variable:"--sans" });

export const metadata: Metadata = {
  metadataBase: new URL("https://alliancerealtors.example"),
  title: { default:"Alliance Realtors | Exceptional Homes. Trusted Guidance.", template:"%s | Alliance Realtors" },
  description:"Alliance Realtors provides trusted local expertise for buyers and sellers of exceptional homes.",
  openGraph:{ title:"Alliance Realtors", description:"Exceptional homes. Trusted guidance.", type:"website" }
};

export default function RootLayout({children}:{children:React.ReactNode}) {
  return <html lang="en" className={`${serif.variable} ${sans.variable}`}><body><Header/><main>{children}</main><Footer/></body></html>;
}
