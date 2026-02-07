import Link from 'next/link';
import { Author } from '@/types';

interface AuthorCardProps {
  author: Author;
}

export default function AuthorCard({ author }: AuthorCardProps) {
  const profilePhoto = author.metadata?.profile_photo;
  const bio = author.metadata?.bio;

  return (
    <Link href={`/authors/${author.slug}`} className="block group">
      <div className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 hover:border-amber-200 hover:bg-amber-50/30 transition-all">
        {profilePhoto && (
          <img
            src={`${profilePhoto.imgix_url}?w=128&h=128&fit=crop&auto=format,compress`}
            alt={author.title}
            width={48}
            height={48}
            className="w-12 h-12 rounded-full object-cover flex-shrink-0"
            loading="lazy"
          />
        )}
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-gray-900 group-hover:text-amber-600 transition-colors">
            {author.title}
          </h3>
          {bio && (
            <p className="text-xs text-gray-500 leading-relaxed mt-0.5 line-clamp-2">
              {bio}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}