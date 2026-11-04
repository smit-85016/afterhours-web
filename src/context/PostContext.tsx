import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { Post, PostComment } from '@/types';
import { usePersonas } from './PersonaContext';
import { useAuth } from './AuthContext';
import { sanitizeInput } from '@/utils/crypto';

export const INITIAL_POSTS: Post[] = [
  {
    id: 'post-1',
    authorName: 'Neon Nomad',
    authorHandle: '@neon-nomad',
    authorAvatarId: 'vortex',
    authorColorHue: '#8B5CF6',
    timeAgo: '15m ago',
    topic: 'Late Night Thoughts',
    content:
      'Isn’t it wild how we spend all day curating personas for jobs, friends, and family, but the purest conversations happen at 2 AM with strangers who will never know your name?',
    reactionsCount: 142,
    hasReacted: false,
    commentsCount: 3,
    comments: [
      {
        id: 'c-1',
        authorName: 'Velvet Echo',
        authorHandle: '@velvet-echo',
        authorAvatarId: 'aperture',
        authorColorHue: '#C4B5FD',
        content: 'Because there is no reputation to defend or damage. Just unfiltered ideas.',
        timeAgo: '10m ago',
      },
      {
        id: 'c-2',
        authorName: 'Quiet Observer',
        authorHandle: '@quiet-obs',
        authorAvatarId: 'prism',
        authorColorHue: '#E83ECA',
        content: 'Exactly. Darkness dissolves social expectations.',
        timeAgo: '5m ago',
      },
    ],
    isSaved: false,
  },
  {
    id: 'post-2',
    authorName: 'Velvet Seeker',
    authorHandle: '@velvet-seeker',
    authorAvatarId: 'aperture',
    authorColorHue: '#E83ECA',
    timeAgo: '42m ago',
    topic: 'Unpopular Opinions',
    content:
      'What is an opinion you hold strongly, but would never say out loud in your professional circle because of social conformity?',
    reactionsCount: 89,
    hasReacted: false,
    commentsCount: 2,
    comments: [
      {
        id: 'c-3',
        authorName: 'Cipher Mind',
        authorHandle: '@cipher-mind',
        authorAvatarId: 'matrix',
        authorColorHue: '#A855F7',
        content: 'Most meetings exist solely so people feel productive without actually producing.',
        timeAgo: '28m ago',
      },
    ],
    isSaved: false,
  },
  {
    id: 'post-3',
    authorName: 'Cipher Echo',
    authorHandle: '@cipher-echo',
    authorAvatarId: 'matrix',
    authorColorHue: '#A855F7',
    timeAgo: '1h ago',
    topic: 'Deep Thoughts',
    content:
      'I deleted my main social media accounts 6 months ago. The craving for social validation never fully disappeared, but it transformed into an appetite for authentic, unfiltered ideas without personal vanity.',
    reactionsCount: 231,
    hasReacted: true,
    commentsCount: 1,
    comments: [
      {
        id: 'c-4',
        authorName: 'Curious Mind',
        authorHandle: '@CuriousMind',
        authorAvatarId: 'prism',
        authorColorHue: '#8B5CF6',
        content: 'Social validation is addictive. Authentic dialogue is nourishing.',
        timeAgo: '45m ago',
      },
    ],
    isSaved: false,
  },
  {
    id: 'post-4',
    authorName: 'Digital Drifter',
    authorHandle: '@digital-drifter',
    authorAvatarId: 'crescent',
    authorColorHue: '#06B6D4',
    timeAgo: '2h ago',
    topic: 'Technology',
    content:
      'We are building AI tools faster than we are understanding what it means to be human. When computers write prose and code, human empathy and original thought will be the rarest commodities.',
    reactionsCount: 178,
    hasReacted: false,
    commentsCount: 4,
    comments: [],
    isSaved: false,
  },
  {
    id: 'post-5',
    authorName: 'Silent Specter',
    authorHandle: '@silent-specter',
    authorAvatarId: 'phantom',
    authorColorHue: '#10B981',
    timeAgo: '3h ago',
    topic: 'Career',
    content:
      'The hardest lesson in career growth: Loyalty to a company rarely yields the same return as loyalty to your own learning and mental sanity.',
    reactionsCount: 312,
    hasReacted: false,
    commentsCount: 5,
    comments: [],
    isSaved: false,
  },
];

export type FeedSortTab = 'for-you' | 'trending' | 'latest';

interface PostContextType {
  posts: Post[];
  savedPosts: Post[];
  userPosts: Post[];
  activeTopic: string;
  setActiveTopic: (topic: string) => void;
  feedTab: FeedSortTab;
  setFeedTab: (tab: FeedSortTab) => void;
  addPost: (content: string, topic: string) => Post | null;
  toggleReaction: (postId: string) => void;
  toggleSavePost: (postId: string) => void;
  addComment: (postId: string, text: string) => void;
}

const PostContext = createContext<PostContextType | undefined>(undefined);

export const PostProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { activePersona } = usePersonas();
  const { user } = useAuth();
  const currentUserId = user?.id || 'guest';

  const [rawPosts, setRawPosts] = useState<Post[]>(() => {
    try {
      const saved = localStorage.getItem('ah_posts');
      return saved ? JSON.parse(saved) : INITIAL_POSTS;
    } catch {
      return INITIAL_POSTS;
    }
  });

  // User-scoped saved posts collection (VULN-07 Fix)
  const loadSavedIds = (userId: string): string[] => {
    try {
      const saved = localStorage.getItem(`ah_saved_${userId}`);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  };

  const [savedPostIds, setSavedPostIds] = useState<string[]>(() => loadSavedIds(currentUserId));

  // Sync saved posts when authenticated user switches
  const prevUserIdRef = useRef<string>(currentUserId);
  useEffect(() => {
    if (prevUserIdRef.current !== currentUserId) {
      prevUserIdRef.current = currentUserId;
      setSavedPostIds(loadSavedIds(currentUserId));
    }
  }, [currentUserId]);

  useEffect(() => {
    try {
      localStorage.setItem(`ah_saved_${currentUserId}`, JSON.stringify(savedPostIds));
    } catch (e) {
      console.warn('Failed to save bookmarks:', e);
    }
  }, [savedPostIds, currentUserId]);

  const [activeTopic, setActiveTopic] = useState<string>('All');
  const [feedTab, setFeedTab] = useState<FeedSortTab>('for-you');

  useEffect(() => {
    try {
      localStorage.setItem('ah_posts', JSON.stringify(rawPosts));
    } catch (e) {
      console.warn('Failed to save posts:', e);
    }
  }, [rawPosts]);

  // Compute posts with dynamic user-scoped bookmark state
  const posts: Post[] = rawPosts.map((post) => ({
    ...post,
    isSaved: savedPostIds.includes(post.id),
  }));

  // Sanitized post creation (VULN-09 Fix)
  const addPost = (content: string, topic: string): Post | null => {
    const sanitizedContent = sanitizeInput(content, 500);
    if (!sanitizedContent) return null;

    const sanitizedTopic = sanitizeInput(topic || activePersona.context || 'Deep Thoughts', 50);

    const newPost: Post = {
      id: `post-${Date.now()}`,
      authorName: activePersona.name,
      authorHandle: activePersona.handle,
      authorAvatarId: activePersona.avatarId,
      authorColorHue: activePersona.colorHue,
      timeAgo: 'Just now',
      topic: sanitizedTopic,
      content: sanitizedContent,
      reactionsCount: 1,
      hasReacted: true,
      commentsCount: 0,
      comments: [],
      isSaved: false,
    };

    setRawPosts((prev) => [newPost, ...prev]);
    return newPost;
  };

  const toggleReaction = (postId: string) => {
    setRawPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          const hasReacted = !post.hasReacted;
          return {
            ...post,
            hasReacted,
            reactionsCount: hasReacted ? post.reactionsCount + 1 : Math.max(0, post.reactionsCount - 1),
          };
        }
        return post;
      })
    );
  };

  // User-scoped bookmarking (VULN-07 Fix)
  const toggleSavePost = (postId: string) => {
    setSavedPostIds((prev) =>
      prev.includes(postId) ? prev.filter((id) => id !== postId) : [...prev, postId]
    );
  };

  // Sanitized comment creation (VULN-09 Fix)
  const addComment = (postId: string, text: string) => {
    const sanitizedText = sanitizeInput(text, 300);
    if (!sanitizedText) return;

    const newComment: PostComment = {
      id: `c-${Date.now()}`,
      authorName: activePersona.name,
      authorHandle: activePersona.handle,
      authorAvatarId: activePersona.avatarId,
      authorColorHue: activePersona.colorHue,
      content: sanitizedText,
      timeAgo: 'Just now',
    };

    setRawPosts((prev) =>
      prev.map((post) => {
        if (post.id === postId) {
          return {
            ...post,
            commentsCount: post.commentsCount + 1,
            comments: [...post.comments, newComment],
          };
        }
        return post;
      })
    );
  };

  const savedPosts = posts.filter((p) => p.isSaved);
  const userPosts = posts.filter((p) => p.authorHandle === activePersona.handle);

  return (
    <PostContext.Provider
      value={{
        posts,
        savedPosts,
        userPosts,
        activeTopic,
        setActiveTopic,
        feedTab,
        setFeedTab,
        addPost,
        toggleReaction,
        toggleSavePost,
        addComment,
      }}
    >
      {children}
    </PostContext.Provider>
  );
};

export const usePosts = () => {
  const context = useContext(PostContext);
  if (!context) {
    throw new Error('usePosts must be used within a PostProvider');
  }
  return context;
};
