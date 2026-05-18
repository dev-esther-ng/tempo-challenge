import { useEffect, useMemo, useState } from 'react';
import { stickyNotesStore } from '../../../modules/sticky-notes/application';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';
import { stickyNotesApi } from '../../../modules/sticky-notes/infrastructure/stickyNotesApi';

const emptyStickyNotesResponse: typeof fetch = async () =>
    new Response(JSON.stringify([]), {
        headers: { 'Content-Type': 'application/json' },
    });

const createNewStickyNote = (stickyNotesCount: number): StickyNote => ({
    id: crypto.randomUUID(),
    text: 'Write something here...',
    xPosition: 40 + stickyNotesCount * 24,
    yPosition: 40 + stickyNotesCount * 24,
    size: 180,
    createdAt: new Date(),
    color: '#fff7a8',
});

export const useStickyNotes = () => {
    const store = useMemo(() => {
        const api = new stickyNotesApi(emptyStickyNotesResponse, localStorage);
        return stickyNotesStore(api);
    }, []);

    const [stickyNotes, setStickyNotes] = useState<StickyNote[]>(
        store.state.stickyNotes
    );

    useEffect(() => {
        let shouldUpdateState = true;

        store.actions
            .getStickyNotes()
            .then((nextStickyNotes) => {
                if (shouldUpdateState) setStickyNotes(nextStickyNotes);
            })
            .catch((error: unknown) => {
                console.error(error);
            });

        return () => {
            shouldUpdateState = false;
        };
    }, [store]);

    const createStickyNote = async () => {
        const nextStickyNotes = await store.actions.createStickyNote(
            createNewStickyNote(stickyNotes.length)
        );

        setStickyNotes(nextStickyNotes);
    };

    const changeStickyNote = (nextStickyNote: StickyNote) => {
        setStickyNotes((currentStickyNotes) =>
            currentStickyNotes.map((stickyNote) =>
                stickyNote.id === nextStickyNote.id
                    ? nextStickyNote
                    : stickyNote
            )
        );
    };

    const commitStickyNote = async (stickyNote: StickyNote) => {
        const nextStickyNotes = await store.actions.updateStickyNote(
            stickyNote
        );

        setStickyNotes(nextStickyNotes);
    };

    const deleteStickyNote = async (id: StickyNote['id']) => {
        const nextStickyNotes = await store.actions.deleteStickyNote(id);

        setStickyNotes(nextStickyNotes);
    };

    return {
        stickyNotes,
        createStickyNote,
        changeStickyNote,
        commitStickyNote,
        deleteStickyNote,
    };
};
