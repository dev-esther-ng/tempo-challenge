import type { StickyNote } from '../domain/StickyNote';
import type { StickyNotesApi } from '../domain/StickyNotesApi';

type FetchClient = typeof fetch;
const STICKY_NOTES_STORAGE_KEY = 'sticky-notes';

export class stickyNotesApi implements StickyNotesApi {
    private readonly httpClient: FetchClient;
    private readonly localStorageClient: Storage;

    constructor(httpClient: FetchClient, localStorageClient: Storage) {
        this.httpClient = httpClient;
        this.localStorageClient = localStorageClient;
    }

    async getStickyNotes(): Promise<StickyNote[]> {
        const cachedStickyNotes = this.localStorageClient.getItem(
            STICKY_NOTES_STORAGE_KEY
        );

        if (cachedStickyNotes)
            return JSON.parse(cachedStickyNotes) as StickyNote[];

        const response = await this.httpClient('sticky-notes');
        return response.json() as Promise<StickyNote[]>;
    }

    async createStickyNote(stickyNote: StickyNote): Promise<void> {
        const stickyNotes = await this.getStickyNotes();

        this.localStorageClient.setItem(
            STICKY_NOTES_STORAGE_KEY,
            JSON.stringify([...stickyNotes, stickyNote])
        );
    }

    async syncStickyNotes(stickyNotes: StickyNote[]): Promise<void> {
        this.localStorageClient.setItem(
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
