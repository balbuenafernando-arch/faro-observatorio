import type { Metadata } from 'next'
import './globals.css'
export const metadata: Metadata = { title: 'FARO · Integridad pública', description: 'Observatorio Ciudadano de Alertas para la Integridad Pública' }
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="es"><body>{children}</body></html> }
