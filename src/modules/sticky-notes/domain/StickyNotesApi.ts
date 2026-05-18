import type { StickyNote } from './StickyNote';

export interface StickyNotesApi {
    getStickyNotes(): Promise<StickyNote[]>;
    createStickyNote(stickyNote: StickyNote): Promise<void>;
    updateStickyNote(stickyNote: StickyNote): Promise<void>;
    syncStickyNotes(stickyNotes: StickyNote[]): Promise<void>;
    deleteStickyNote(id: string): Promise<void>;
}
