export interface UserProfile {
  uid: string;
  username: string;
  email: string;
  avatarUrl?: string;
  bio?: string;
  createdAt: string;
}

export interface ArtPost {
  postId: string;
  authorId: string;
  authorName?: string;
  authorAvatar?: string;
  title: string;
  description: string;
  imageUrl: string;
  tags: string[];
  likesCount: number;
  createdAt: string;
}

export interface ForumThread {
  threadId: string;
  authorId: string;
  authorName?: string;
  title: string;
  content: string;
  category: string;
  repliesCount: number;
  createdAt: string;
}

export interface ForumReply {
  replyId: string;
  threadId: string;
  authorId: string;
  authorName?: string;
  content: string;
  createdAt: string;
}
