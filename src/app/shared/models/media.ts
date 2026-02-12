export type MediaKind = 'moment' | 'episode' | 'future';

export interface MediaItem {
    id: string;
    title: string;
    subtitle?: string;
    description: string;
    imageUrl: string;
    kind: MediaKind;
    tags?: string[];
}

export interface Slide {
    imageUrl: string;
    line1: string;
    line2?: string;
    mode?: 'normal' | 'question';
}
