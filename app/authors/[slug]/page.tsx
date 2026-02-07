// app/authors/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getAuthorBySlug, getPostsByAuthor } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';

interface AuthorPageProps {
  params: Promise<{ slug: string }>;
}

export default async function AuthorPage({ params }: AuthorPageProps) {
  const { slug } = await params;
  const author = await getAuthorBySlug(slug);

  if (!author) {
    notFound();
  }

  const posts = await getPostsByAuthor(author.id);

  const profilePhoto = author.metadata?.profile_photo;
  const bio = author.metadata?.bio;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Back Link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-600 transition-colors mb-8"
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
        </svg>
        Home
      </Link>

      {/* Author Profile */}
      <div className="flex flex-col sm:flex-row items-start gap-6 mb-12 pb-10 border-b border-gray-100">
        {profilePhoto && (
          <img
            src={`${profilePhoto.imgix_url}?w=256&h=256&fit=crop&auto=format,compress`}
            alt={author.title}
            width={120}
            height={120}
            className="w-28 h-28 rounded-2xl object-cover flex-shrink-0"
          />
        )}
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{author.title}</h1>
          {bio && (
            <p className="text-gray-500 leading-relaxed max-w-xl">{bio}</p>
          )}
          <p className="text-sm text-gray-400 mt-3">
            {posts.length} article{posts.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

      {/* Author Posts */}
      <h2 className="text-xl font-bold text-gray-900 mb-8">
        Stories by {author.title}
      </h2>

      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">📝</p>
          <p className="text-lg font-medium text-gray-900">No posts yet</p>
          <p className="text-sm text-gray-500 mt-1">Check back soon for new stories!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}