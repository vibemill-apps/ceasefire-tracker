import { TrackerData, trackerData } from '../lib/data';

const TrackerCard = ({ title, value, delta }: { title: string; value: number; delta: number }) => (
  <div className="bg-white p-4 rounded shadow-md">
    <h3 className="text-lg font-bold">{title}</h3>
    <p className="text-3xl font-bold">{value.toLocaleString()}</p>
    <p className={`text-sm ${delta > 0 ? 'text-red-600' : 'text-green-600'}`}>
      {delta > 0 ? '+' : ''}
      {delta.toLocaleString()}
    </p>
  </div>
);

const NewsItem = ({ headline, summary, source }: TrackerData['news'][0]) => (
  <div className="bg-white p-4 rounded shadow-md">
    <h3 className="text-lg font-bold">
      <a href={source} target="_blank" rel="noopener noreferrer">
        {headline}
      </a>
    </h3>
    <p className="text-sm">{summary}</p>
  </div>
);

export default function Home() {
  return (
    <main className="container mx-auto p-4 pt-6 md:p-6 lg:px-8 xl:px-12 mt-12">
      <h1 className="text-3xl font-bold mb-4">Gaza Conflict Tracker</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {trackerData.stats.map((stat, index) => (
          <TrackerCard key={index} title={stat.title} value={stat.value} delta={stat.delta} />
        ))}
      </div>
      <div className="grid grid-cols-1 gap-4">
        {trackerData.news.map((news, index) => (
          <NewsItem key={index} headline={news.headline} summary={news.summary} source={news.source} />
        ))}
      </div>
    </main>
  );
}
// idk
