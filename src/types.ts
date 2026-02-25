export interface Notebook {
    id: string; // The URL or a unique identifier
    title: string;
}

export interface ChatMessage {
    role: 'user' | 'model';
    content: string;
}
