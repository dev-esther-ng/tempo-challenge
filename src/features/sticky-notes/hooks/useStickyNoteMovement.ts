import { useRef } from 'react';
import type { PointerEvent } from 'react';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';

interface UseStickyNoteMovementParams {
    stickyNote: StickyNote;
    onChange: (stickyNote: StickyNote) => void;
    onCommit: (stickyNote: StickyNote) => void;
}

interface DragState {
    pointerId: number;
    startPointerX: number;
    startPointerY: number;
    startNoteX: number;
    startNoteY: number;
    latestStickyNote: StickyNote;
}

export const useStickyNoteMovement = ({
    stickyNote,
    onChange,
    onCommit,
}: UseStickyNoteMovementParams) => {
    const dragState = useRef<DragState | null>(null);

    const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
        if (event.target !== event.currentTarget) return;

        event.currentTarget.setPointerCapture(event.pointerId);
        dragState.current = {
            pointerId: event.pointerId,
            startPointerX: event.clientX,
            startPointerY: event.clientY,
            startNoteX: stickyNote.xPosition,
            startNoteY: stickyNote.yPosition,
            latestStickyNote: stickyNote,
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

        currentDragState.latestStickyNote = nextStickyNote;
        onChange(nextStickyNote);
    };

    const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
        const currentDragState = dragState.current;
        if (!currentDragState) return;

        event.currentTarget.releasePointerCapture(currentDragState.pointerId);
        dragState.current = null;
        onCommit(currentDragState.latestStickyNote);
    };

    return {
        handlePointerDown,
        handlePointerMove,
        handlePointerUp,
    };
};
