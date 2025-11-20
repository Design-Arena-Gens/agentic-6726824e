export const metadata = {
  title: 'La Flor - Chicano Arte',
  description: 'Hyper-detailed digital illustration in Chicano arte style',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0, backgroundColor: '#000' }}>
        {children}
      </body>
    </html>
  )
}
