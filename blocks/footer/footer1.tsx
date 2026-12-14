import Link from "next/link";
import { serviceGroups } from "@/lib/service-navigation";

export const Footer1 = () => {
  const navigationItems = [
    ...serviceGroups,
    { title: "Informacje", items: [
      {title: "Wycena ze zdjęciami", href: "/zamow"},
      {title: "Systemy i producenci", href: "/systemy"},
      {title: "Realizacje", href: "/realizacje"},
      {title: "Galeria zdjęć", href: "/galeria"},
      {title: "Poradniki", href: "/blog"},
      {title: "Kontakt i wycena", href: "/kontakt"},
      {title: "Kalkulator garażu", href: "/kalkulator?typ=garaz"},
    ]},
    { title: "Gdzie wykonujemy posadzki", items: [
      {title: "Rzeszów", href: "/posadzki-zywiczne/rzeszow"},
      {title: "Kraków", href: "/posadzki-zywiczne/krakow"},
      {title: "Lublin", href: "/posadzki-zywiczne/lublin"},
      {title: "Warszawa", href: "/posadzki-zywiczne/warszawa"},
      {title: "Katowice", href: "/posadzki-zywiczne/katowice"},
    ]},
  ];

  return (
    <footer className="w-full py-14 lg:py-20 bg-[#12231e] text-white">
      <div className="site-shell">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
          <div className="flex gap-8 flex-col items-start">
            <div className="flex gap-2 flex-col">
              <h2 className="text-2xl sm:text-3xl md:text-4xl tracking-tighter max-w-xl font-bold text-left">
                PosadzkiŻywiczne.com
              </h2>
              <p className="text-lg max-w-lg leading-relaxed tracking-tight text-background/75 text-left">
                Trwałe posadzki żywiczne dopasowane do obiektu
              </p>
            </div>
            <div className="flex flex-wrap">
              <div className="flex flex-col text-sm max-w-lg leading-relaxed tracking-tight text-background/75 text-left">
                <p>Rzeszów</p>
                <p>Adres: Podwisłocze 27, 35-309 Rzeszów</p>
                <a className="inline-flex min-h-11 items-center font-bold" href="tel:+48507384619">507 384 619</a>

                <p className="mt-5">Kraków</p>
                <p>Adres: Czyżówka 14, 30-526 Kraków</p>
                <a className="inline-flex min-h-11 items-center font-bold" href="tel:+48507384619">507 384 619</a>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            {navigationItems.map((item) => (
              <div
                key={item.title}
                className="flex text-base gap-1 flex-col items-start"
              >
                <div className="flex flex-col gap-2">
                  <h3 className="mb-2 font-semibold">{item.title}</h3>
                  {item.items &&
                    item.items.map((subItem) => (
                      <Link
                        key={subItem.title}
                        prefetch={false}
                        href={subItem.href}
                        className="flex min-h-11 justify-between items-center sm:min-h-8"
                      >
                        <span className="text-background/75">
                          {subItem.title}
                        </span>
                      </Link>
                    ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
