import type { StickyNote } from './StickyNote';

export interface StickyNotesActions {
    getStickyNotes: () => Promise<StickyNote[]>;
    createStickyNote: (stickyNote: StickyNote) => Promise<void>;
    updateStickyNote: (stickyNote: StickyNote) => Promise<void>;
    deleteStickyNote: (id: StickyNote['id']) => Promise<void>;
    syncStickyNotes: (stickyNotes: StickyNote[]) => Promise<void>;
}
