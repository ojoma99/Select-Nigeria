import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/Button";
import { Card } from "@/components/Card";
import { Container } from "@/components/Container";
import { getNews, getNewsBySlug } from "@/lib/data";
import { formatDate } from "@/lib/format";

export function generateStaticParams() {
  return getNews().map((n) => ({ slug: n.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const item = getNewsBySlug(params.slug);
  if (!item) return { title: "Article not found" };
  return {
    title: item.title,
    description: item.excerpt,
  };
}

export default function NewsArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const item = getNewsBySlug(params.slug);
  if (!item) notFound();

  const paragraphs = item.content
    .split(/\n\s*\n/g)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <Container className="py-14">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <Link
          href="/news"
          className="inline-flex items-center gap-2 text-sm font-semibold text-ink/80 hover:text-emerald dark:text-foreground/80"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to News
        </Link>
        <ButtonLink href="/contact" variant="primary">
          Contact an Advisor <ArrowRight className="h-4 w-4" />
        </ButtonLink>
      </div>

      <div className="mt-8">
        <Card className="p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-full bg-emerald/10 px-3 py-1 font-semibold text-emerald ring-1 ring-emerald/20">
              {item.category}
            </span>
            <span className="text-muted">{formatDate(item.date)}</span>
          </div>

          <h1 className="mt-4 text-pretty text-3xl font-semibold tracking-tight text-ink dark:text-foreground sm:text-4xl">
            {item.title}
          </h1>

          <p className="mt-4 text-pretty text-base leading-7 text-muted">
            {item.excerpt}
          </p>

          <div className="mt-8 space-y-5 text-sm leading-7 text-ink/85 dark:text-foreground/85">
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </Card>
      </div>
    </Container>
  );
}

