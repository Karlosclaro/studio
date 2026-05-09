export type BlockType = 'text' | 'drawing' | 'image';

export interface NoteBlock {
  id: string;
  type: BlockType;
  content: string; // text content, svg data for drawings, or base64 for images
}

export interface Note {
  id: string;
  title: string;
  blocks: NoteBlock[];
  updatedAt: number;
  tags: string[];
  folderId?: string;
}

export interface Folder {
  id: string;
  name: string;
}