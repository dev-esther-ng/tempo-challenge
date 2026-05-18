export interface StickyNote {
    id: string; // uuid
    text: string;
    xPosition: number;
    yPosition: number;
    size: number;
    createdAt: Date;
    color: string;
}
