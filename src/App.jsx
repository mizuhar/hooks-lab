import { useRef } from 'react';
import useToggle from './hooks/useToggle.js';
import useClickOutside from './hooks/useClickOutside.js';
import useShortcut from './hooks/useShortcut.js';

export default function App() {
  const [isOpen, toggle, open, close] = useToggle(false);
  const modalRef = useRef(null);

  useClickOutside(modalRef, close);
  useShortcut('Escape', close);

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif',textAlign: 'center',backgroundColor: '#776e6e', minHeight: '100vh' }}>
      <h1>Hooks Lab</h1>

      <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', justifyContent: 'center' }}>
        <button onClick={toggle} onMouseDown={e => e.stopPropagation()}>Toggle (смени)</button>
        <button onClick={open}>Отвори</button>
        <button onClick={close}>Затвори</button>
      </div>

      {isOpen && (
  <div
    style={{
      position: 'fixed',
      inset: 0, // съкратено за top: 0, right: 0, bottom: 0, left: 0
      backgroundColor: 'rgba(0, 0, 0, 0.5)', // лек полупрозрачен фон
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
      <p>Кликни някъде извън тази кутия и ще се затворя.</p>
      <button onClick={close}>Затвори модала</button>
    </div>
  </div>
)}
    </div>
  );
}
