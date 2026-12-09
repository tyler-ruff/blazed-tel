import './globals.css';
import type { Metadata } from 'next';
export const metadata: Metadata = {title:'Blazed Telecom | Programmable communications',description:'Voice, SMS, fax, voicemail and cloud PBX by Blazed Labs.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
