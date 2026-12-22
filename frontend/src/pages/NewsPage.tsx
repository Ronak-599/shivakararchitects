import NewsClient from '@/components/NewsClient';
import useFetch from '@/lib/useFetch';
import { fetchNews } from '@/lib/api';
import usePageMeta from '@/lib/usePageMeta';

export default function NewsPage() {
  usePageMeta(
    'News',
    'Awards, exhibitions, thesis highlights, site milestones and studio announcements from Shivakar Architects.',
  );
  const { data: news } = useFetch(fetchNews);

  return (
    <>
      <div className="phead">
        <h1>News</h1>
        <p>Awards, exhibitions, publications and announcements from the studio.</p>
      </div>
      <section style={{ paddingTop: 20 }}>{news && <NewsClient news={news} />}</section>
    </>
  );
}
