import '../globals.css';
import { localizedMetadata } from '../localized-metadata';
export const metadata = localizedMetadata('en');
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
