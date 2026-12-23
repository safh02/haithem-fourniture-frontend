// Root layout required by Next.js for app/page.tsx (the "/" redirect).
// The real <html>/<body> live in app/[locale]/layout.tsx (next-intl pattern).
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
