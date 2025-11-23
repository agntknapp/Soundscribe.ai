import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en" className="dark scroll-smooth">
      <Head>
        {/* You can add global meta tags or icons here */}
      </Head>
      <body className="bg-background text-foreground antialiased selection:bg-primary/30 selection:text-primary-foreground">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
