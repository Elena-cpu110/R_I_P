export interface User {
  id: string;
  email: string;
  name: string;
  password?: string;
}

export interface Template {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  tags: string[];
  isPublic: boolean;
  authorId: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Technique {
  id: string;
  title: string;
  description: string;
  content: string;
  category: string;
  difficulty: "beginner" | "intermediate" | "advanced";
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface ApiError {
  message: string;
}
