import { getPosts, getCategories } from '@/lib/cosmic';
import CategoryFilter from '@/components/CategoryFilter';
import SearchBar from '@/components/SearchBar';

export default async function HomePage() {
  const [posts, categories] = await Promise.all([
    getPosts(),
    getCategories(),
  ]);

  const heroPost = posts[0];

  return (
    <div>
      {/* Hero Section */}
      {heroPost && heroPost.metadata?.featured_image && (
        <section className="relative h-[60vh] min-h-[400px] max-h-[600px] overflow-hidden">
          <img
            src={`${heroPost.metadata.featured_image.imgix_url}?w=1600&h=900&fit=crop&auto=format,compress`}
            alt={heroPost.title}
            width={1600}
            height={900}
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
            <div className="max-w-5xl mx-auto">
              {heroPost.metadata?.category && (
                <span className="inline-block px-3 py-1 bg-amber-500 text-white text-xs font-semibold rounded-full mb-3">
                  {heroPost.metadata.category.metadata?.name || heroPost.metadata.category.title}
                </span>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight max-w-2xl">
                <a href={`/posts/${heroPost.slug}`} className="hover:underline decoration-amber-400 underline-offset-4">
                  {heroPost.title}
                </a>
              </h1>
              {heroPost.metadata?.location && (
                <div className="flex items-center gap-1.5 mt-3 text-white/80 text-sm">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
                  </svg>
                  {heroPost.metadata.location}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* Content */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <h2 className="text-2xl font-bold text-gray-900">Latest Stories</h2>
          <CategoryFilter categories={categories} />
        </div>

        <SearchBar posts={posts} />
      </section>
    </div>
  );
}