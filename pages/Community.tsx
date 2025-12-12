import React, { useState, useEffect } from 'react';
import { UserProfile } from '../types';
import { Heart, MessageCircle, Share2, Send, ThumbsUp } from 'lucide-react';

interface CommunityProps {
  user: UserProfile;
}

interface Post {
  id: string;
  author: string;
  role: string;
  content: string;
  likes: number;
  timeAgo: string;
  tags: string[];
  isLiked: boolean;
}

const MOCK_POSTS: Post[] = [
  {
    id: '1',
    author: 'Sarah Chen',
    role: 'Graphic Designer',
    content: 'Just landed my first remote contract! Oppurt-UNITY really helped me highlight my portfolio instead of focusing on my hearing impairment. To anyone doubting: your skills speak louder than anything else! 🎨✨',
    likes: 124,
    timeAgo: '2h ago',
    tags: ['Success Story', 'Freelance'],
    isLiked: false
  },
  {
    id: '2',
    author: 'David Kumar',
    role: 'Data Analyst',
    content: 'Interview Tip: If you need accommodations (like I need a screen reader), mention it confidently early in the process. The right employer will appreciate the clarity. #AccessibilityMatters',
    likes: 89,
    timeAgo: '5h ago',
    tags: ['Tips', 'Interview'],
    isLiked: true
  },
  {
    id: '3',
    author: 'Maria Rodriguez',
    role: 'Teacher',
    content: 'Found a great school that provides accessible classrooms for teachers with mobility aids. It feels amazing to be back in front of a whiteboard!',
    likes: 210,
    timeAgo: '1d ago',
    tags: ['Education', 'Inclusion'],
    isLiked: false
  }
];

const Community: React.FC<CommunityProps> = ({ user }) => {
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('oppurtunity_posts');
    return saved ? JSON.parse(saved) : MOCK_POSTS;
  });
  const [newPostContent, setNewPostContent] = useState('');

  useEffect(() => {
    localStorage.setItem('oppurtunity_posts', JSON.stringify(posts));
  }, [posts]);

  const handleLike = (id: string) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1,
          isLiked: !post.isLiked
        };
      }
      return post;
    }));
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: user.name,
      role: 'Community Member',
      content: newPostContent,
      likes: 0,
      timeAgo: 'Just now',
      tags: ['New'],
      isLiked: false
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-navy-950 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-navy-900 dark:text-white">Community Hub</h1>
          <p className="mt-2 text-navy-600 dark:text-navy-300">Share your journey, tips, and wins with the community.</p>
        </div>

        {/* Create Post */}
        <div className="bg-white dark:bg-navy-900 rounded-xl shadow-md p-6 mb-8 border border-beige-200 dark:border-navy-800">
          <div className="flex items-start space-x-4">
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-full bg-navy-100 dark:bg-navy-800 flex items-center justify-center text-navy-700 dark:text-white font-bold">
                {user.name.charAt(0)}
              </div>
            </div>
            <div className="min-w-0 flex-1">
              <form onSubmit={handlePostSubmit}>
                <div className="border-b border-beige-200 dark:border-navy-800 focus-within:border-navy-500 pb-2">
                  <label htmlFor="comment" className="sr-only">Share your experience</label>
                  <textarea
                    rows={3}
                    className="block w-full border-0 border-b border-transparent p-0 pb-2 resize-none focus:ring-0 focus:border-navy-500 sm:text-sm bg-transparent dark:text-white placeholder-navy-400"
                    placeholder="Share your experience, ask a question, or celebrate a win..."
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                  />
                </div>
                <div className="pt-4 flex justify-between">
                  <div className="flex items-center space-x-5">
                    {/* Add attachment icons here if needed */}
                  </div>
                  <button
                    type="submit"
                    disabled={!newPostContent.trim()}
                    className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-navy-900 hover:bg-navy-800 dark:bg-navy-700 dark:hover:bg-navy-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Post <Send className="ml-2 h-4 w-4" />
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Feed */}
        <div className="space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white dark:bg-navy-900 rounded-xl shadow-sm border border-beige-200 dark:border-navy-800 overflow-hidden hover:shadow-md transition-shadow">
              <div className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="h-10 w-10 rounded-full bg-gradient-to-br from-navy-500 to-navy-700 flex items-center justify-center text-white font-bold">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-navy-900 dark:text-white">
                        {post.author}
                      </p>
                      <p className="text-xs text-navy-500 dark:text-navy-400">
                        {post.role} • {post.timeAgo}
                      </p>
                    </div>
                  </div>
                </div>
                
                <p className="mt-4 text-base text-navy-800 dark:text-navy-100 leading-relaxed">
                  {post.content}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {post.tags.map(tag => (
                    <span key={tag} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-beige-100 dark:bg-navy-800 text-navy-800 dark:text-navy-200">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-beige-50 dark:bg-navy-950 px-6 py-3 border-t border-beige-200 dark:border-navy-800 flex items-center space-x-8">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center text-sm font-medium transition-colors ${post.isLiked ? 'text-red-600 dark:text-red-400' : 'text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-navy-200'}`}
                >
                  <Heart className={`mr-2 h-5 w-5 ${post.isLiked ? 'fill-current' : ''}`} />
                  {post.likes}
                </button>
                <button className="flex items-center text-sm font-medium text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-navy-200 transition-colors">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Comment
                </button>
                <button className="flex items-center text-sm font-medium text-navy-500 dark:text-navy-400 hover:text-navy-700 dark:hover:text-navy-200 transition-colors">
                  <Share2 className="mr-2 h-5 w-5" />
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Community;