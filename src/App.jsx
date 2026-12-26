import { useRef, useCallback, useState} from 'react';
import useToggle from './hooks/useToggle.js';
import useClickOutside from './hooks/useClickOutside.js';
import useShortcut from './hooks/useShortcut.js';
import useRerouting from './hooks/useRerouting.js';

export default function App() {
  const [isOpen, toggle, open, close] = useToggle(false);
  const [note, setNote] = useState('');
  const modalRef = useRef(null);

  useClickOutside(modalRef, close);

  useShortcut('Escape', close);

  const handleBeforeUnload = useCallback(() => {
    if (note.trim() !== '') {
      localStorage.setItem('draft-note', note);
    }
  }, [note]);

  useRerouting(handleBeforeUnload);

 return (
    <div style={{ padding: '2rem', fontFamily: "fantasy",textAlign: 'center',fontSize: '2rem',backgroundColor: '#9d4b4b',minHeight: '100vh' }}>
      <h1>Hooks Lab</h1>

      <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', justifyContent: 'center' }}>
        <button onClick={toggle}>Toggle (смени)</button>
        <button onClick={open}>Отвори</button>
        <button onClick={close}>Затвори</button>
      </div>

      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            ref={modalRef}
            style={{
              border: '1px solid #ccc',
              borderRadius: '8px',
              padding: '1.5rem',
              width: '90%',
              maxWidth: '400px',
              backgroundColor: '#fff',
              boxShadow: '0 10px 25px rgba(0, 0, 0, 0.2)',
            }}
          >
            <h3>Нова бележка</h3>
            <p>Кликни отвън или натисни Escape, за да затвориш.</p>

            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Напиши нещо и пробвай F5..."
              style={{ width: '100%', marginBottom: '1rem', padding: '0.5rem' }}
            />

            <button onClick={close}>Затвори модала</button>
          </div>
        </div>
      )}
    </div>
  );
}
