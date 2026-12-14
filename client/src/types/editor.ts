export type BlockType =
  | 'paragraph'
  | 'heading1'
  | 'heading2'
  | 'quote'
  | 'image'
  | 'code'
  | 'embed'
  | 'divider';

export type ImageLayout = 'inset' | 'wide' | 'full';

export interface EditorBlock {
  id: string;
  type: BlockType;
  content: string;
  caption?: string;
  language?: string;
  imageUrl?: string;
  imageLayout?: ImageLayout;
  embedUrl?: string;
  dropCap?: boolean;
}
