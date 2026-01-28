import './globals.css';
import Navbar from '../components/Navbar';

export const metadata = {
    title: 'JnU Campus',
    description: 'Jagannath University Campus Directory and Bus Schedule',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en">
            <body>
                <Navbar />
                <main>{children}</main>
            </body>
        </html>
    );
}
