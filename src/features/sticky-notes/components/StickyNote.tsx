import {
    stickyNoteColors,
    type StickyNote as IStickyModel,
    type StickyNoteColor,
} from '../../../modules/sticky-notes/domain/StickyNote';
import { useStickyNoteMovement } from '../hooks/useStickyNoteMovement';

interface StickyNoteProps {
    stickyNote: IStickyModel;
    onChange: (stickyNote: IStickyModel) => void;
    onCommit: (stickyNote: IStickyModel) => void;
    onDelete: (id: IStickyModel['id']) => void;
}

const colorNames = Object.keys(stickyNoteColors) as StickyNoteColor[];

export const StickyNote = (props: StickyNoteProps) => {
    const { handlePointerDown, handlePointerMove, handlePointerUp } =
        useStickyNoteMovement({
            stickyNote: props.stickyNote,
            onChange: props.onChange,
            onCommit: props.onCommit,
        });

    const changeColor = () => {
        const currentColorIndex = colorNames.indexOf(props.stickyNote.color);
        const nextColor = colorNames[(currentColorIndex + 1) % colorNames.length];
        const nextStickyNote = {
            ...props.stickyNote,
            color: nextColor,
        };

        props.onChange(nextStickyNote);
        props.onCommit(nextStickyNote);
    };

    return (
        <article
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            style={{
                position: 'absolute',
                transform: `translate(${props.stickyNote.xPosition}px, ${props.stickyNote.yPosition}px)`,
                width: props.stickyNote.size,
                height: props.stickyNote.size,
                background: stickyNoteColors[props.stickyNote.color],
                padding: 12,
                boxSizing: 'border-box',
                cursor: 'grab',
                userSelect: 'none',
            }}
        >
            <button
                type="button"
                aria-label="Change note color"
                title="Change note color"
                onClick={changeColor}
            >
                🖌️
            </button>
            <button
                type="button"
                onClick={() => props.onDelete(props.stickyNote.id)}
            >
                Delete
            </button>
            <textarea
                value={props.stickyNote.text}
                onChange={(event) =>
                    props.onChange({
                        ...props.stickyNote,
                        text: event.target.value,
                    })
                }
                onBlur={() => props.onCommit(props.stickyNote)}
                style={{
                    width: '100%',
                    height: 'calc(100% - 32px)',
                    marginTop: 8,
                    resize: 'none',
                }}
            />
        </article>
    );
};
