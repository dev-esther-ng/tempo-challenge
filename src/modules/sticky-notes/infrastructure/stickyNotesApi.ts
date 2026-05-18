import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

const STICKY_NOTES_STORAGE_KEY = 'sticky-notes';

export class stickyNotesApi implements StickyNotesApi {
    async getStickyNotes(): Promise<StickyNote[]> {
        const cachedStickyNotes = localStorage.getItem(
            STICKY_NOTES_STORAGE_KEY
        );

        if (cachedStickyNotes)
            return JSON.parse(cachedStickyNotes) as StickyNote[];

        const response = await fetch('sticky-notes');
        return response.json() as Promise<StickyNote[]>;
    }

    async createStickyNote(stickyNote: StickyNote): Promise<void> {
        const stickyNotes = await this.getStickyNotes();

        localStorage.setItem(
            STICKY_NOTES_STORAGE_KEY,
            JSON.stringify([...stickyNotes, stickyNote])
        );
    }

    async syncStickyNotes(stickyNotes: StickyNote[]): Promise<void> {
        localStorage.setItem(
            STICKY_NOTES_STORAGE_KEY,
            JSON.stringify(stickyNotes)
        );
    }

    async deleteStickyNote(id: string): Promise<void> {
        const stickyNotes = await this.getStickyNotes();
        await this.syncStickyNotes(
            stickyNotes.filter((stickyNote) => stickyNote.id !== id)
        );
    }
}
