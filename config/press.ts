/**
 * Media coverage of Datamarcos and founder Deepesh Mishra (Deepesh, 22 Dec 2026).
 * Headlines, dates and URLs are taken from each publisher's article page. Logos are the publishers' own header logos.
 */
export type PressItem = {
  publisher: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  headline: string;
  /** ISO date of publication (IST). */
  date: string;
  dateLabel: string;
  url: string;
};

export const pressCoverage: PressItem[] = [
  {
    publisher: "ANI",
    logo: "/images/press/ani.png",
    logoWidth: 307,
    logoHeight: 86,
    headline: "2 Years Before Elon Musk Founded Neuralink, This Indian Engineer Was Building a Mind-Controlled Wheelchair; Now He Trains Professionals in Agentic AI",
    date: "2026-12-21",
    dateLabel: "21 December 2026",
    url: "https://www.aninews.in/news/business/2-years-before-elon-musk-founded-neuralink-this-indian-engineer-was-building-a-mind-controlled-wheelchair-now-he-trains-professionals-in-agentic-ai20261221183755/"
  },
  {
    publisher: "The Tribune",
    logo: "/images/press/the-tribune.png",
    logoWidth: 324,
    logoHeight: 79,
    headline: "2 Years Before Elon Musk Founded Neuralink, This Indian Engineer Was Building a Mind-Controlled Wheelchair; Now He Trains Professionals in Agentic AI",
    date: "2026-12-21",
    dateLabel: "21 December 2026",
    url: "https://www.tribuneindia.com/news/business/2-years-before-elon-musk-founded-neuralink-this-indian-engineer-was-building-a-mind-controlled-wheelchair-now-he-trains-professionals-in-agentic-ai/"
  },
  {
    publisher: "Lokmat Times",
    logo: "/images/press/lokmat-times.png",
    logoWidth: 299,
    logoHeight: 27,
    headline: "Indian Engineer Built Mind-Controlled Wheelchair Before Neuralink, Now Trains Professionals in Agentic AI",
    date: "2026-12-21",
    dateLabel: "21 December 2026",
    url: "https://www.lokmattimes.com/business/indian-engineer-built-mind-controlled-wheelchair-before-neuralink-now-trains-professionals-in-agentic-ai-a001-w01/"
  }
];
