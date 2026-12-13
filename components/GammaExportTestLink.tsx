import Link from 'next/link';
import { getBlogPostBySlug } from '@/data/blog';

const gammaExportTestSlug = 'gamma-free-pptx-export-test';

export default function GammaExportTestLink() {
  const article = getBlogPostBySlug(gammaExportTestSlug);
  if (!article) return null;

  return (
    <Link
      href={`/blog/${article.slug}`}
      className="block rounded-xl border border-violet-200 bg-violet-50 p-4 text-violet-900 transition-colors hover:border-violet-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 dark:border-violet-800 dark:bg-violet-950/40 dark:text-violet-100"
    >
      <span className="block text-xs font-medium">实测指南</span>
      <span className="mt-1 block text-sm font-semibold">{article.title}</span>
    </Link>
  );
}
