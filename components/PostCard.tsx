import Link from 'next/link';
import { Post } from '@/types';

interface PostCardProps {
  post: Post;
}

export default function PostCard({ post }: PostCardProps) {
  const featuredImage = post.metadata?.featured_image;
  const author = post.metadata?.author;
  const category = post.metadata?.category;
  const location = post.metadata?.location;

  return (
    <article className="group">
      <Link href={`/posts/${post.slug}`} className="block">
        {featuredImage && (
          <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-4">
            <img
              src={`${featuredImage.imgix_url}?w=800&h=500&fit=crop&auto=format,compress`}
              alt={post.title}
              width={400}
              height={250}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="lazy"
            />
            {category && (
              <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-amber-700 rounded-full">
                {category.metadata?.name || category.title}
              </span>
            )}
          </div>
        )}

        <div className="space-y-2">
          {location && (
            <div className="flex items-center gap-1 text-xs text-gray-400 font-medium uppercase tracking-wide">
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 0115 0z" />
              </svg>
              {location}
            </div>
          )}

          <h2 className="text-xl font-bold text-gray-900 group-hover:text-amber-600 transition-colors leading-tight">
            {post.title}
          </h2>

          {post.metadata?.content && (
            <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">
              {post.metadata.content.replace(/[#*_\[\]()>`-]/g, '').substring(0, 160)}...
            </p>
          )}

          {author && (
            <div className="flex items-center gap-2 pt-2">
              {author.metadata?.profile_photo && (
                <img
                  src={`${author.metadata.profile_photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={author.title}
                  width={24}
                  height={24}
                  className="w-6 h-6 rounded-full object-cover"
                  loading="lazy"
                />
              )}
              <span className="text-xs font-medium text-gray-500">{author.title}</span>
            </div>
          )}
        </div>
      </Link>
    </article>
  );
}