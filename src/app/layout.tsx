import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import './globals.css';
import { RegisterServiceWorker } from '@/components/pwa/RegisterServiceWorker';
import { themeBootScript } from '@/lib/theme';

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-geist',
  display: 'swap',
});

const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Flowly — Finanças Pessoais',
  description: 'Registro manual de receitas e despesas com orçamento base zero.',
  applicationName: 'flowly',
  appleWebApp: {
    capable: true,
    title: 'flowly',
    statusBarStyle: 'default',
  },
};

export const viewport: Viewport = {
  // Uma cor por tema do sistema; a escolha manual no app não chega aqui, mas a
  // barra do navegador é o único lugar onde isso aparece.
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#F4F4F4' },
    { media: '(prefers-color-scheme: dark)', color: '#08090A' },
  ],
  // O app instalado precisa respeitar o notch e a barra inferior do iOS.
  viewportFit: 'cover',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: o `data-theme` é posto pelo script abaixo antes
    // de o React hidratar, então o atributo difere do HTML do servidor.
    <html
      lang="pt-BR"
      className={`${geist.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeBootScript() }} />
      </head>
      <body>
        {children}
        <RegisterServiceWorker />
      </body>
    </html>
  );
}
