import { getDoc } from '../lib/content';
import Toc from '../components/Toc';

export const metadata = {
  title: 'Ledger API docs',
};

export default function HomePage() {
  const doc = getDoc('index');

  return (
    <div className="doc">
      <article>
        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
      </article>
      <Toc headings={doc.headings} />
    </div>
  );
}
