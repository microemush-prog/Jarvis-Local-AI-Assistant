
export type MessageAuthor = 'user' | 'ai';

export interface Source {
  title: string;
  uri: string;
}

export interface Message {
  text: string;
  author: MessageAuthor;
  timestamp: Date;
  sources?: Source[];
}
