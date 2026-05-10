export interface TrackerData {
  stats: { title: string; value: number; delta: number }[];
  news: { headline: string; summary: string; source: string }[];
}

export const trackerData: TrackerData = {
  stats: [
    { title: 'Total Killed', value: 500, delta: 1 },
    { title: 'Total Injured', value: 2000, delta: 5 },
    { title: 'Days Since Ceasefire', value: 210, delta: 1 },
  ],
  news: [
    {
      headline: 'One killed in Gaza as Turkish FM talks peace efforts with Hamas official',
      summary: 'Israel continues to violate a \'ceasefire\' agreed to in October with hundreds more killed across the Strip.',
      source: 'https://www.aljazeera.com/news/2026/5/9/one-killed-in-gaza-as-turkish-fm-talks-peace-efforts-with-hamas-official?traffic_source=rss',
    },
  ],
};
// good enough
// idk
// hmm
