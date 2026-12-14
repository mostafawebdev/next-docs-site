import { notFound } from 'next/navigation';
import { getDoc, getDocs, getPrevNext } from '../../../lib/content';
import PrevNext from '../../../components/PrevNext';
import Toc from '../../../components/Toc';

export function generateStaticParams() {
  return getDocs()
    .filter((doc) => doc.slug !== 'index')
    .map((doc) => ({ slug: [doc.slug] }));
}

export function generateMetadata({ params }) {
  const doc = getDoc(params.slug[0]);

  return {
    title: doc ? `${doc.title} - Ledger API docs` : 'Not found',
    description: doc ? doc.description : '',
  };
}

export default function DocPage({ params }) {
  const doc = getDoc(params.slug[0]);

  if (!doc) {
    notFound();
  }

  const { previous, next } = getPrevNext(doc.slug);

  return (
    <div className="doc">
      <article>
        <p className="crumb">{doc.section}</p>
        <div className="prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
        <PrevNext previous={previous} next={next} />
      </article>
      <Toc headings={doc.headings} />
    </div>
  );
}
