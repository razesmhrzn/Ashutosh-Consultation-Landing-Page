import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Script from "next/script";
import { getSiteUrl } from "@/lib/config";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-plus-jakarta",
});

const description =
  "Download a free 30-point facility supplies and cleaning operations audit for hospitals, schools, hotels, commercial buildings, and offices.";

export const metadata: Metadata = {
  metadataBase: getSiteUrl(),
  title: "Free Facility Supplies Audit Toolkit | Ashutosh Trade",
  description,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Free Facility Supplies Audit Toolkit | Ashutosh Trade",
    description,
    url: "/",
    siteName: "Ashutosh Trade",
    type: "website",
    images: [
      {
        url: "/logo.png",
        alt: "Ashutosh Trade",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Facility Supplies Audit Toolkit | Ashutosh Trade",
    description,
    images: ["/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${plusJakartaSans.variable} font-sans`}>
        {children}
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            src="https://www.facebook.com/tr?id=1505433024815751&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
      <Script id="meta-pixel" strategy="afterInteractive">
        {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1505433024815751');
fbq('track', 'PageView');`}
      </Script>
    </html>
  );
}
