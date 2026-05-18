import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import StickyNotesFeature from './features/sticky-notes';
import './index.css';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <StickyNotesFeature />
    </StrictMode>
);
