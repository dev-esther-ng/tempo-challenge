import { useRef } from 'react';
import type { PointerEvent } from 'react';
import type { StickyNote } from '../../../modules/sticky-notes/domain/StickyNote';

const MIN_STICKY_NOTE_SIZE = 120;

interface UseStickyNoteResizeParams {
    stickyNote: StickyNote;
    onChange: (stickyNote: StickyNote) => void;
    onCommit: (stickyNote: StickyNote) => void;
}

interface ResizeState {
    pointerId: number;
    startPointerX: number;
    startPointerY: number;
    startSize: number;
    latestStickyNote: StickyNote;
}

export const useStickyNoteResize = ({
    stickyNote,
    onChange,
    onCommit,
}: UseStickyNoteResizeParams) => {
    const resizeState = useRef<ResizeState | null>(null);

    const handleResizePointerDown = (event: PointerEvent<HTMLElement>) => {
        event.stopPropagation();
        event.currentTarget.setPointerCapture(event.pointerId);
        resizeState.current = {
            pointerId: event.pointerId,
            startPointerX: event.clientX,
            startPointerY: event.clientY,
            startSize: stickyNote.size,
            latestStickyNote: stickyNote,
        };
    };

    const handleResizePointerMove = (event: PointerEvent<HTMLElement>) => {
        const currentResizeState = resizeState.current;
        if (!currentResizeState) return;

        const pointerDelta = Math.max(
            event.clientX - currentResizeState.startPointerX,
            event.clientY - currentResizeState.startPointerY
        );
        const nextStickyNote = {
            ...stickyNote,
            size: Math.max(
                MIN_STICKY_NOTE_SIZE,
                currentResizeState.startSize + pointerDelta
            ),
        };

        currentResizeState.latestStickyNote = nextStickyNote;
        onChange(nextStickyNote);
    };

    const handleResizePointerUp = (event: PointerEvent<HTMLElement>) => {
        const currentResizeState = resizeState.current;
        if (!currentResizeState) return;

        event.currentTarget.releasePointerCapture(
            currentResizeState.pointerId
        );
        resizeState.current = null;
        onCommit(currentResizeState.latestStickyNote);
    };

    return {
        handleResizePointerDown,
        handleResizePointerMove,
        handleResizePointerUp,
    };
};
