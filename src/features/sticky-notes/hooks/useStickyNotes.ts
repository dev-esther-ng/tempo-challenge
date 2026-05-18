import {
    createContext,
    createElement,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
} from 'react';
import type { ReactNode, RefObject } from 'react';
import { stickyNotesStore } from '../../../modules/sticky-notes/application';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';
import type { StickyNotesApi } from '../../../modules/sticky-notes/domain/StickyNotesApi';

const createNewStickyNote = (): StickyNote => ({
    id: crypto.randomUUID(),
    text: 'Write something here...',
    xPosition: 0,
    yPosition: 0,
    size: 180,
    createdAt: new Date(),
    color: 'yellow',
});

interface StickyNotesContextValue {
    stickyNotes: StickyNote[];
    createStickyNote: () => Promise<void>;
    changeStickyNote: (stickyNote: StickyNote) => void;
    commitStickyNote: (stickyNote: StickyNote) => Promise<void>;
    deleteStickyNote: (id: StickyNote['id']) => Promise<void>;
    syncStickyNotes: () => Promise<void>;
    trashZoneRef: RefObject<HTMLDivElement | null>;
    isDraggingOverTrash: boolean;
    setIsDraggingOverTrash: (isDraggingOverTrash: boolean) => void;
}

const StickyNotesContext = createContext<StickyNotesContextValue | null>(null);

const useStickyNotesState = (api: StickyNotesApi): StickyNotesContextValue => {
    const store = useMemo(() => {
        return stickyNotesStore(api);
    }, [api]);

    const [stickyNotes, setStickyNotes] = useState<StickyNote[]>(
        store.state.stickyNotes
    );
    const [isDraggingOverTrash, setIsDraggingOverTrash] = useState(false);
    const trashZoneRef = useRef<HTMLDivElement | null>(null);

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
        const newStickyNote = createNewStickyNote();
        await store.actions.createStickyNote(newStickyNote);

        setStickyNotes((currentStickyNotes) => [
            ...currentStickyNotes,
            newStickyNote,
        ]);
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

    const syncStickyNotes = async () => {
        await store.actions.syncStickyNotes(stickyNotes);
    };

    return {
        stickyNotes,
        createStickyNote,
        changeStickyNote,
        commitStickyNote,
        deleteStickyNote,
        syncStickyNotes,
        trashZoneRef,
        isDraggingOverTrash,
        setIsDraggingOverTrash,
    };
};

export const StickyNotesProvider = (props: {
    children: ReactNode;
    api: StickyNotesApi;
}) => {
    const stickyNotes = useStickyNotesState(props.api);

    return createElement(
        StickyNotesContext.Provider,
        { value: stickyNotes },
        props.children
    );
};

export const useStickyNotes = () => {
    const stickyNotes = useContext(StickyNotesContext);

    if (!stickyNotes) {
        throw new Error(
            'useStickyNotes must be used inside StickyNotesProvider'
        );
    }

    return stickyNotes;
};
