import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { StickyNotesPage } from './features/sticky-notes';

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <StickyNotesPage />
    </StrictMode>
);
