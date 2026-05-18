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
import { StickyNotesActions as StickyNotesActionsService } from '../../../modules/sticky-notes/application';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';
import type { StickyNotesActions } from '../../../modules/sticky-notes/domain/StickyNotesActions';
import type { StickyNotesApi } from '../../../modules/sticky-notes/domain/StickyNotesApi';

interface StickyNotesContextValue {
    state: {
        stickyNotes: StickyNote[];
        isDraggingOverTrash: boolean;
    };
    actions: StickyNotesActions & {
        changeStickyNote: (stickyNote: StickyNote) => void;
    };
    trashZoneRef: RefObject<HTMLDivElement | null>;
    setIsDraggingOverTrash: (isDraggingOverTrash: boolean) => void;
}

const StickyNotesContext = createContext<StickyNotesContextValue | null>(null);

const useStickyNotesState = (api: StickyNotesApi): StickyNotesContextValue => {
    const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
    const [isDraggingOverTrash, setIsDraggingOverTrash] = useState(false);
    const trashZoneRef = useRef<HTMLDivElement | null>(null);

    const stickyNotesActions = useMemo(
        () => new StickyNotesActionsService(api),
        [api]
    );
    const changeStickyNote = (nextStickyNote: StickyNote) => {
        setStickyNotes((currentStickyNotes) =>
            currentStickyNotes.map((currentStickyNote) =>
                currentStickyNote.id === nextStickyNote.id
                    ? nextStickyNote
                    : currentStickyNote
            )
        );
    };

    useEffect(() => {
        stickyNotesActions
            .getStickyNotes()
            .then((nextStickyNotes) => setStickyNotes(nextStickyNotes))
            .catch((error: unknown) => console.error(error));
    }, [stickyNotesActions]);

    const createStickyNote = async (newStickyNote: StickyNote) => {
        await stickyNotesActions.createStickyNote(newStickyNote);

        setStickyNotes((currentStickyNotes) => [
            ...currentStickyNotes,
            newStickyNote,
        ]);
    };

    const updateStickyNote = async (stickyNote: StickyNote) => {
        await stickyNotesActions.updateStickyNote(stickyNote);

        changeStickyNote(stickyNote);
    };

    const deleteStickyNote = async (id: StickyNote['id']) => {
        await stickyNotesActions.deleteStickyNote(id);

        setStickyNotes((currentStickyNotes) =>
            currentStickyNotes.filter((stickyNote) => stickyNote.id !== id)
        );
    };

    const syncStickyNotes = async () => {
        await stickyNotesActions.syncStickyNotes(stickyNotes);
    };

    return {
        state: {
            stickyNotes,
            isDraggingOverTrash,
        },
        trashZoneRef,
        setIsDraggingOverTrash,
        actions: {
            getStickyNotes: stickyNotesActions.getStickyNotes,
            changeStickyNote,
            createStickyNote,
            updateStickyNote,
            deleteStickyNote,
            syncStickyNotes,
        },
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
