export type TaskCategory = 'bill' | 'subscription' | 'document' | 'general' | 'government';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface LifeTask {
  id: string;
  title: string;
  description?: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate?: string;
  amount?: number;
  isRecurring: boolean;
  recurrenceFrequency?: 'monthly' | 'yearly' | 'one-time';
  isCompleted: boolean;
  steps?: { id: string; text: string; isCompleted: boolean }[];
  tags: string[];
}

export interface Document {
  id: string;
  name: string;
  type: string;
  expiryDate?: string;
  tags: string[];
  vaultSection: 'identity' | 'insurance' | 'finance' | 'other';
  addedAt: string;
}

export interface AIInsight {
  id: string;
  title: string;
  content: string;
  type: 'saving' | 'risk' | 'summary' | 'suggestion';
  timestamp: string;
}
