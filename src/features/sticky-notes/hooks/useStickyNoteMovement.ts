import { useRef } from 'react';
import type { PointerEvent, RefObject } from 'react';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';

interface UseStickyNoteMovementParams {
    stickyNote: StickyNote;
    onChange: (stickyNote: StickyNote) => void;
    onUpdate: (stickyNote: StickyNote) => Promise<void>;
    onDelete: (id: StickyNote['id']) => Promise<void>;
    trashZoneRef: RefObject<HTMLElement | null>;
    onTrashHoverChange: (isDraggingOverTrash: boolean) => void;
}

interface DragState {
    pointerId: number;
    startPointerX: number;
    startPointerY: number;
    startNoteX: number;
    startNoteY: number;
    startViewportX: number;
    startViewportY: number;
    latestStickyNote: StickyNote;
    isOverTrash: boolean;
}

interface NoteRect {
    left: number;
    top: number;
    right: number;
    bottom: number;
}

const isOverlapping = (firstRect: NoteRect, secondRect: DOMRect): boolean => {
    return (
        firstRect.left < secondRect.right &&
        firstRect.right > secondRect.left &&
        firstRect.top < secondRect.bottom &&
        firstRect.bottom > secondRect.top
    );
};

export const useStickyNoteMovement = ({
    stickyNote,
    onChange,
    onUpdate,
    onDelete,
    trashZoneRef,
    onTrashHoverChange,
}: UseStickyNoteMovementParams) => {
    const dragState = useRef<DragState | null>(null);

    const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
        const noteRect = event.currentTarget.getBoundingClientRect();

        event.currentTarget.setPointerCapture(event.pointerId);
        dragState.current = {
            pointerId: event.pointerId,
            startPointerX: event.clientX,
            startPointerY: event.clientY,
            startNoteX: stickyNote.xPosition,
            startNoteY: stickyNote.yPosition,
            startViewportX: noteRect.left,
            startViewportY: noteRect.top,
            latestStickyNote: stickyNote,
            isOverTrash: false,
        };
    };

    const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
        const currentDragState = dragState.current;
        if (!currentDragState) return;

        const nextStickyNote = {
            ...stickyNote,
            xPosition:
                currentDragState.startNoteX +
                event.clientX -
                currentDragState.startPointerX,
            yPosition:
                currentDragState.startNoteY +
                event.clientY -
                currentDragState.startPointerY,
        };
        const noteRect = {
            left:
                currentDragState.startViewportX +
                event.clientX -
                currentDragState.startPointerX,
            top:
                currentDragState.startViewportY +
                event.clientY -
                currentDragState.startPointerY,
            right:
                currentDragState.startViewportX +
                event.clientX -
                currentDragState.startPointerX +
                nextStickyNote.size,
            bottom:
                currentDragState.startViewportY +
                event.clientY -
                currentDragState.startPointerY +
                nextStickyNote.size,
        };
        const trashZoneRect = trashZoneRef.current?.getBoundingClientRect();
        const isOverTrash = trashZoneRect
            ? isOverlapping(noteRect, trashZoneRect)
            : false;

        currentDragState.latestStickyNote = nextStickyNote;
        currentDragState.isOverTrash = isOverTrash;
        onTrashHoverChange(isOverTrash);
        onChange(nextStickyNote);
    };

    const handlePointerUp = async (event: PointerEvent<HTMLElement>) => {
        const currentDragState = dragState.current;
        if (!currentDragState) return;

        event.currentTarget.releasePointerCapture(currentDragState.pointerId);
        dragState.current = null;
        onTrashHoverChange(false);

        if (currentDragState.isOverTrash) {
            await onDelete(currentDragState.latestStickyNote.id);
            return;
        }

        await onUpdate(currentDragState.latestStickyNote);
    };

    return {
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
    };
};
