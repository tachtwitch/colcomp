import type { Metadata } from 'next'
import '../globals.css'

//const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'COLCOM - Enrollment System',
  description: 'Ontology-based Enrollment and Academic Planning System',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
      <div>{children}</div>
  )
}
