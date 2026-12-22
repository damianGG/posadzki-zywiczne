import PortfolioList from "./portfolio-list";
import { Metadata } from 'next';
import { absoluteUrl } from '@/lib/site-config';


export const revalidate = false;

export const metadata: Metadata = {
  title: 'Realizacje posadzek żywicznych | Zdjęcia i opis prac',
  description: 'Zobacz nasze najnowsze realizacje posadzek żywicznych w domach, garażach, na balkonach i tarasach. Profesjonalne wykonanie, gwarancja jakości.',
  keywords: 'realizacje posadzki żywiczne, portfolio posadzek, projekty epoksydowe, realizacje garaż, posadzka balkon realizacja',
  openGraph: {
    title: 'Realizacje posadzek żywicznych | Zdjęcia i opis prac',
    description: 'Zobacz nasze najnowsze realizacje posadzek żywicznych w domach, garażach, na balkonach i tarasach.',
    url: absoluteUrl("/realizacje"),
    images: [
      {
        url: 'https://posadzkizywiczne.com/garaz/garaz-zywica-2.jpg',
        width: 1200,
        height: 630,
        alt: 'Realizacje posadzek żywicznych',
      },
    ],
  },
  alternates: {
    canonical: absoluteUrl("/realizacje"),
  },
};

export default function RealizacjePage() {
  return <PortfolioList />;
}
