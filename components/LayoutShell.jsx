import "@/app/globals.css";
import Navbar from "./Navbar";
import Footer from "./Footer";
import FloatButtons from "./FloatButtons";
import SiteSchema from "./SiteSchema";

export default function LayoutShell({ lang, children }) {
  return (
    <html lang={lang}>
      <head>
        {/* Google Tag Manager */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-N48BNCKN"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());`,
          }}
        />
        <meta name="google-site-verification" content="csWJCNwtY2EF4ngXSRtivTbM1_i6L7ku2EcPQDvxOb4" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:ital,wght@0,600;0,700;0,800;1,700&family=Inter:wght@400;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteSchema lang={lang} />
        <Navbar lang={lang} />
        <main>{children}</main>
        <FloatButtons lang={lang} />
        <Footer lang={lang} />
      </body>
    </html>
  );
}
