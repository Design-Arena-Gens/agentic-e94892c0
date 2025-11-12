export const metadata = {
  title: 'Shiva Tandav - Divine Wallpaper',
  description: 'Lord Shiva in his fierce Tandav form - 8K HDR Cinematic Wallpaper',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="hi">
      <body style={{ margin: 0, padding: 0, overflow: 'hidden' }}>{children}</body>
    </html>
  )
}
