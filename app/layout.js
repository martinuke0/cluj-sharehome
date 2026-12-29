import './globals.css'

export const metadata = {
  title: 'Cluj ShareHome - Shared Housing Matching',
  description: 'Practical platform for finding and listing shared rooms in Cluj-Napoca.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}