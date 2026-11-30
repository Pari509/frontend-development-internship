import './globals.css';
import type {Metadata} from 'next';
export const metadata:Metadata={title:'Pulse | Real-Time Operations',description:'Streaming market and operations dashboard'};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
