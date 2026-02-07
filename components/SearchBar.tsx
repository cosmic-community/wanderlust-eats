'use client';

import { useState, useMemo } from 'react';
import { Post } from '@/types';
import PostCard from '@/components/PostCard';

interface SearchBarProps {
  posts: Post[];
}

export default function SearchBar({ posts }: SearchBarProps) {
  const [query, setQuery] = useState('');

  const filteredPosts = useMemo(() => {
    if (!query.trim()) return posts;

    const lower = query.toLowerCase();
    return posts.filter((post) => {
      const title = post.title.toLowerCase();
      const content = (post.metadata?.content || '').toLowerCase();
      const location = (post.metadata?.location || '').toLowerCase();
      const authorName = (post.metadata?.author?.title || '').toLowerCase();
      const categoryName = (post.metadata?.category?.metadata?.name || '').toLowerCase();

      return (
        title.includes(lower) ||
        content.includes(lower) ||
        location.includes(lower) ||
        authorName.includes(lower) ||
        categoryName.includes(lower)
      );
    });
  }, [query, posts]);

  return (
    <div>
      <div className="relative mb-8">
        <svg
          className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
        </svg>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search posts by title, location, or author..."
          className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition-all"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Clear search"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {query.trim() && (
        <p className="text-sm text-gray-500 mb-6">
          {filteredPosts.length} result{filteredPosts.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
        </p>
      )}

      {filteredPosts.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">🔍</p>
          <p className="text-lg font-medium text-gray-900">No posts found</p>
          <p className="text-sm text-gray-500 mt-1">Try adjusting your search terms</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}