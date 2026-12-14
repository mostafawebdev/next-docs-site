import { getNavigation } from '../lib/content';
import Sidebar from '../components/Sidebar';
import Search from '../components/Search';
import './globals.css';

export const metadata = {
  title: 'Ledger API docs',
  description: 'Invoicing for products that cannot afford to lose a number.',
};

export default function RootLayout({ children }) {
  const navigation = getNavigation();

  return (
    <html lang="en">
      <body>
        <header className="topbar">
          <a className="brand" href="/">
            <span className="mark" aria-hidden="true" />
            <span>
              <strong>Ledger API</strong>
              <small>docs</small>
            </span>
          </a>
          <Search />
          <a className="repo" href="https://github.com/mostafawebdev/next-docs-site" rel="noopener">
            Source
          </a>
        </header>

        <div className="shell">
          <Sidebar navigation={navigation} />
          <main>{children}</main>
        </div>

        <footer>
          <span>Built by Mostafa Ahmed. MIT licensed.</span>
          <span>Static export, no server. Content is invented for the demo.</span>
        </footer>
      </body>
    </html>
  );
}
