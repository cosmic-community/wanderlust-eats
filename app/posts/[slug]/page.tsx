// app/posts/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getPostBySlug } from '@/lib/cosmic';
import MarkdownContent from '@/components/MarkdownContent';

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const featuredImage = post.metadata?.featured_image;
  const author = post.metadata?.author;
  const category = post.metadata?.category;
  const location = post.metadata?.location;
  const content = post.metadata?.content || '';

  return (
    <article>
      {/* Hero Image */}
      {featuredImage && (
        <div className="relative h-[50vh] min-h-[350px] max-h-[500px] overflow-hidden">
          <img
            src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={post.title}
            width={1600}
            height={800}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        </div>
      )}

      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Post Header */}
        <header className={featuredImage ? '-mt-24 relative z-10' : 'mt-12'}>
          <div className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-gray-100">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {category && (
                <Link
                  href={`/categories/${category.slug}`}
                  className="px-3 py-1 bg-amber-100 text-amber-700 text-xs font-semibold rounded-full hover:bg-amber-200 transition-colors"
                >
                  {category.metadata?.name || category.title}
                </Link>
              )}
              {location && (
                <span className="flex items-center gap-1 text-xs text-gray-400 font-medium">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                  </svg>
                  {location}
                </span>
              )}
            </div>

            <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
              {post.title}
            </h1>

            {author && (
              <Link
                href={`/authors/${author.slug}`}
                className="flex items-center gap-3 mt-6 group"
              >
                {author.metadata?.profile_photo && (
                  <img
                    src={`${author.metadata.profile_photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                    alt={author.title}
                    width={40}
                    height={40}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                )}
                <div>
                  <p className="text-sm font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
                    {author.title}
                  </p>
                  {author.metadata?.bio && (
                    <p className="text-xs text-gray-500 line-clamp-1">{author.metadata.bio}</p>
                  )}
                </div>
              </Link>
            )}
          </div>
        </header>

        {/* Post Content */}
        <div className="py-10">
          <MarkdownContent content={content} />
        </div>

        {/* Back Link */}
        <div className="pb-12 border-t border-gray-100 pt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-amber-600 hover:text-amber-700 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to all stories
          </Link>
        </div>
      </div>
    </article>
  );
}