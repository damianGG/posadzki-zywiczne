import type { Metadata } from "next";
import { generatePageMetadata } from "@/lib/seo";

export const metadata: Metadata = generatePageMetadata({
  title: "Posadzki żywiczne na balkony i tarasy – remont i wycena",
  description:
    "Zobacz zdjęcia balkonów i tarasów, porównaj żywicę z płatkami, gładką powłokę i kamienny dywan. Dobór hydroizolacji i wycena ze zdjęć.",
  keywords: "posadzki żywiczne balkony, tarasy, posadzki zewnętrzne, wodoodporne posadzki",
  path: "/posadzki-zywiczne-na-balkony",
  image: "/remont-balkon.webp",
});

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
