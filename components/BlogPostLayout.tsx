import Link from "next/link";
import Image from "next/image";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ContactButtons, PrimaryButton } from "@/components/Buttons";
import { SeoJsonLd } from "@/components/SeoJsonLd";
import { absoluteUrl, contacts } from "@/lib/site";

type BlogPostSection = {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { headers: string[]; rows: string[][] };
  links?: { title: string; href: string }[];
  subSections?: {
    heading: string;
    paragraphs?: string[];
    list?: string[];
  }[];
};

type BlogPost = {
  slug: string;
  title: string;
  h1?: string;
  seoDescription: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  excerpt: string;
  mainImage: string;
  imageAlt: string;
  imageCaption?: string;
  readingTime?: string;
  intro?: string[];
  content?: BlogPostSection[];
  faq?: { question: string; answer: string }[];
  cta?: {
    title: string;
    description: string;
    buttonLabel: string;
    href: string;
  };
};

const internalLinks = [
  { text: "клінінг Черкаси", href: "/" },
  { text: "клінінг у Черкасах", href: "/" },
  { text: "хімчистка дивана у Черкасах", href: "/himchystka-dyvana-cherkasy" },
  { text: "хімчистку дивана у Черкасах", href: "/himchystka-dyvana-cherkasy" },
  { text: "хімчистка меблів", href: "/himchystka-mebliv-cherkasy" },
  { text: "хімчистку меблів", href: "/himchystka-mebliv-cherkasy" },
  { text: "хімчистку матраца", href: "/himchystka-matratsa-cherkasy" },
  { text: "прибирання квартир у Черкасах", href: "/prybyrannya-kvartyr-cherkasy" },
  { text: "ціни на клінінг", href: "/prices" },
  { text: "генеральне прибирання квартири", href: "/generalne-prybyrannya-kvartyry-cherkasy" },
  { text: "генеральне прибирання", href: "/generalne-prybyrannya-cherkasy" },
  { text: "прибирання після ремонту", href: "/prybyrannya-pislya-remontu-cherkasy" },
  { text: "клінінгові послуги у Черкасах", href: "/poslugy" },
  { text: "вартість прибирання", href: "/prices" },
  { text: "залишити заявку", href: "/kontakty" },
  { text: "приклади наших робіт", href: "/nashi-roboty" }
];

export function BlogPostLayout({ post }: { post: BlogPost }) {
  const faq = post.faq ?? [
    { question: "Чи можна замовити консультацію перед клінінгом?", answer: "Так, ми уточнюємо площу, стан приміщення та перелік робіт перед розрахунком." },
    { question: "Чи працюєте у Черкасах з комерційними об’єктами?", answer: "Так, беремо офіси, магазини, супермаркети та інші комерційні приміщення." }
  ];

  return (
    <>
      <Breadcrumbs items={[{ name: "Блог", href: "/blog" }, { name: post.title, href: `/blog/${post.slug}` }]} />
      <article className="section bg-white">
        <div className="container max-w-3xl">
          <p className="mb-4 inline-flex rounded-md bg-brand-mist px-3 py-2 text-sm font-semibold text-brand-hover">{post.category}</p>
          <h1 className="text-4xl font-bold leading-tight md:text-5xl">{post.h1 ?? post.title}</h1>
          <div className="mt-4 flex flex-wrap gap-3 text-sm text-brand-graphite">
            <span>Автор: Формула Чистоти</span>
            <time dateTime={post.publishedAt}>Опубліковано: {new Intl.DateTimeFormat("uk-UA").format(new Date(post.publishedAt))}</time>
            <time dateTime={post.updatedAt}>Оновлено: {new Intl.DateTimeFormat("uk-UA").format(new Date(post.updatedAt))}</time>
            {post.readingTime ? <span>{post.readingTime}</span> : null}
          </div>
          <Image src={post.mainImage} alt={post.imageAlt} width={1200} height={800} priority sizes="(max-width: 768px) 92vw, 768px" className="my-8 aspect-[3/2] w-full rounded-lg object-cover" />
          {post.imageCaption ? <p className="-mt-5 mb-8 text-sm text-brand-graphite">{post.imageCaption}</p> : null}
          <p className="text-lg leading-8 text-brand-graphite">{post.excerpt}</p>

          {post.content ? (
            <div className="mt-8">
              {post.intro?.map((paragraph) => (
                <p className="mt-4 leading-8 text-brand-graphite" key={paragraph}>{renderTextWithLinks(paragraph)}</p>
              ))}
              {post.content.map((section) => (
                <section className="mt-9" key={section.heading}>
                  <h2 className="text-2xl font-bold">{section.heading}</h2>
                  {section.paragraphs?.map((paragraph) => (
                    <p className="mt-4 leading-8 text-brand-graphite" key={paragraph}>{renderTextWithLinks(paragraph)}</p>
                  ))}
                  {section.list ? <ArticleList items={section.list} /> : null}
                  {section.table ? (
                    <div className="mt-4 overflow-x-auto">
                      <table className="w-full text-left text-sm leading-6 text-brand-graphite" aria-label={section.heading}>
                        <thead className="bg-brand-mist">
                          <tr>
                            {section.table.headers.map((label) => <th className="px-3 py-2" scope="col" key={label}>{label}</th>)}
                          </tr>
                        </thead>
                        <tbody>
                          {section.table.rows.map(([label, ...cells]) => (
                            <tr className="border-b border-black/10 align-top" key={label}>
                              <th className="px-3 py-2 font-semibold" scope="row">{label}</th>
                              {cells.map((cell, index) => <td className="px-3 py-2" key={section.table?.headers[index + 1]}>{cell}</td>)}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                  {section.links?.map((link) => (
                    <p className="mt-4 leading-7" key={link.href}>
                      <Link className="font-semibold text-brand-hover underline underline-offset-4" href={link.href}>{link.title}</Link>
                    </p>
                  ))}
                  {section.subSections?.map((subSection) => (
                    <section className="mt-7" key={subSection.heading}>
                      <h3 className="text-xl font-bold">{subSection.heading}</h3>
                      {subSection.paragraphs?.map((paragraph) => (
                        <p className="mt-4 leading-8 text-brand-graphite" key={paragraph}>{renderTextWithLinks(paragraph)}</p>
                      ))}
                      {subSection.list ? <ArticleList items={subSection.list} /> : null}
                    </section>
                  ))}
                </section>
              ))}
            </div>
          ) : (
            <>
              <h2 className="mt-9 text-2xl font-bold">Головне</h2>
              <p className="mt-4 leading-8 text-brand-graphite">Вартість і результат клінінгу залежать від площі, стану поверхонь, кількості меблів, доступу до вікон і очікуваного рівня деталізації. Професійна команда допомагає скоротити час, уникнути пошкоджень і отримати прогнозований результат.</p>
              <h2 className="mt-9 text-2xl font-bold">На що звернути увагу</h2>
              <ul className="mt-4 grid gap-3 leading-7 text-brand-graphite">
                <li>• уточніть, що саме входить у стандартну послугу;</li>
                <li>• покажіть фото або відео об’єкта перед розрахунком;</li>
                <li>• погодьте додаткові роботи до старту;</li>
                <li>• обирайте компанію з реальними відгуками та зрозумілою комунікацією.</li>
              </ul>
            </>
          )}

          <section className="mt-9">
            <h2 className="text-2xl font-bold">FAQ</h2>
            <div className="mt-4 grid gap-3">
              {faq.map((item) => (
                <div className="rounded-lg bg-brand-mist p-4" key={item.question}>
                  <h3 className="font-bold text-brand-black">{item.question}</h3>
                  <p className="mt-2 leading-7 text-brand-graphite">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>

          <h2 className="mt-9 text-2xl font-bold">Корисні посилання</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link className="button-spring rounded-md bg-brand-mist px-3 py-2 text-sm font-semibold text-brand-hover" href="/poslugy">Усі послуги</Link>
            <Link className="button-spring rounded-md bg-brand-mist px-3 py-2 text-sm font-semibold text-brand-hover" href="/prices">Ціни</Link>
            <Link className="button-spring rounded-md bg-brand-mist px-3 py-2 text-sm font-semibold text-brand-hover" href="/kontakty">Контакти</Link>
            <Link className="button-spring rounded-md bg-brand-mist px-3 py-2 text-sm font-semibold text-brand-hover" href="/nashi-roboty">Наші роботи</Link>
          </div>
          <div className="mt-10 rounded-lg bg-brand-green p-6 text-white">
            <h2 className="text-2xl font-bold">{post.cta?.title ?? "Замовити прибирання"}</h2>
            <p className="mt-3 leading-7 text-white/85">{post.cta?.description ?? "Напишіть нам, і ми підкажемо, який формат клінінгу підійде для вашого об’єкта."}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <PrimaryButton href={post.cta?.href}>{post.cta?.buttonLabel ?? "Розрахувати вартість"}</PrimaryButton>
              <ContactButtons />
            </div>
          </div>
        </div>
      </article>
      <SeoJsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.seoDescription,
            datePublished: post.publishedAt,
            dateModified: post.updatedAt,
            image: absoluteUrl(post.mainImage),
            inLanguage: "uk-UA",
            author: { "@type": "Organization", name: contacts.companyName },
            publisher: { "@type": "Organization", name: contacts.companyName },
            mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`)
          },
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map((item) => ({
              "@type": "Question",
              name: item.question,
              acceptedAnswer: { "@type": "Answer", text: item.answer }
            }))
          }
        ]}
      />
    </>
  );
}

function ArticleList({ items }: { items: string[] }) {
  return (
    <ul className="mt-4 grid gap-3 leading-7 text-brand-graphite">
      {items.map((item) => (
        <li key={item}>• {renderTextWithLinks(item)}</li>
      ))}
    </ul>
  );
}

function renderTextWithLinks(text: string) {
  const parts: (string | { text: string; href: string })[] = [text];

  for (const link of internalLinks) {
    for (let index = 0; index < parts.length; index += 1) {
      const part = parts[index];
      if (typeof part !== "string" || !part.includes(link.text)) continue;

      const split = part.split(link.text);
      parts.splice(index, 1, ...split.flatMap((value, splitIndex) => splitIndex === split.length - 1 ? [value] : [value, link]).filter(Boolean));
    }
  }

  return (
    <>
      {parts.map((part, index) => typeof part === "string" ? part : (
        <Link className="font-semibold text-brand-hover underline-offset-4 hover:underline" href={part.href} key={`${part.href}-${index}`}>{part.text}</Link>
      ))}
    </>
  );
}
