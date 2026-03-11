import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'SEAMUNs Dashboard — Chairs & Delegates',
  description: 'Model UN conference dashboard for chairs and delegates. Part of SEAMUNs — South East Asia Model United Nations.'
};

function ThemeScript() {
  const script = `
    (function () {
      var themeKey = 'seamuns-dashboard-theme';
      var colorThemeKey = 'seamuns-dashboard-color-theme';
      var modeKey = 'seamuns-dashboard-color-mode';
      var validTheme = ['default','health','war','women','nature','peace','economy','education','rights'];
      var validColorTheme = ['gold-blue','red','orange','yellow','green','light-blue','blue','purple','pink','brown','monochromatic'];
      var validMode = ['light','dark'];
      try {
        var t = localStorage.getItem(themeKey);
        if (t && validTheme.indexOf(t) !== -1) document.documentElement.setAttribute('data-theme', t);
        var ct = localStorage.getItem(colorThemeKey);
        if (ct && validColorTheme.indexOf(ct) !== -1) document.documentElement.setAttribute('data-color-theme', ct);
        else document.documentElement.setAttribute('data-color-theme', 'gold-blue');
        var m = localStorage.getItem(modeKey);
        if (m && validMode.indexOf(m) !== -1) document.documentElement.setAttribute('data-color-mode', m);
        else document.documentElement.setAttribute('data-color-mode', 'light');
      } catch (e) {}
    })();
  `;
  // eslint-disable-next-line react/no-danger
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
        <ThemeScript />
      </head>
      <body>{children}</body>
    </html>
  );
}

