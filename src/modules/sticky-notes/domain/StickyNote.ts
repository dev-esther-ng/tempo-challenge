export interface StickyNote {
    id: string; // uuid
    text: string;
    xPosition: number;
    yPosition: number;
    size: number;
    createdAt: Date;
    color: StickyNoteColor;
}

export const stickyNoteColors = {
    yellow: '#fff7a8',
    green: '#c8f7c5',
    blue: '#bde0fe',
    red: '#ffadad',
} as const;

export type StickyNoteColor = keyof typeof stickyNoteColors;
