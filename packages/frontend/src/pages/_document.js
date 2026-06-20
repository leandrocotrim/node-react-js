/**
 * Custom Document — sets lang and initial theme to prevent flash on dark mode.
 * Runs only on the server; not re-rendered on client navigation.
 */
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta name="description" content="TaskBoard — full-stack study project" />
      </Head>
      <body>
        {/* Inline script prevents theme flash before React hydrates */}
        <script
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 'light';
                document.documentElement.setAttribute('data-theme', theme);
              } catch(e) {}
            `,
          }}
        />
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
