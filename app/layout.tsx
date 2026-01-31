export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
        {//just like a index.html file means the root of the html document or entry point
        }
      <body>{children}</body>
    </html>
  )
}