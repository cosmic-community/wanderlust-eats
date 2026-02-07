// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getCategoryBySlug, getPostsByCategory, getCategories } from '@/lib/cosmic';
import PostCard from '@/components/PostCard';
import CategoryFilter from '@/components/CategoryFilter';

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;

  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategories(),
  ]);

  if (!category) {
    notFound();
  }

  const posts = await getPostsByCategory(category.id);

  const categoryName = category.metadata?.name || category.title;
  const categoryDescription = category.metadata?.description;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
      {/* Category Header */}
      <div className="mb-10">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-amber-600 transition-colors mb-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
          </svg>
          Home
        </Link>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-2">
          {categoryName}
        </h1>
        {categoryDescription && (
          <p className="text-lg text-gray-500 max-w-2xl">{categoryDescription}</p>
        )}
      </div>

      {/* Filter */}
      <div className="mb-10">
        <CategoryFilter categories={categories} activeSlug={slug} />
      </div>

      {/* Posts Grid */}
      {posts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">📝</p>
          <p className="text-lg font-medium text-gray-900">No posts in this category yet</p>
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