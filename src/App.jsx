import { useRef, useCallback, useState } from "react";
import useToggle from "./hooks/useToggle.js";
import useClickOutside from "./hooks/useClickOutside.js";
import useShortcut from "./hooks/useShortcut.js";
import useCopyToClipboard from "./hooks/useCopyToClipboard.js";
import useLocalStorage from "./hooks/useLocalStorage.js";
import useDebounce from "./hooks/useDebounce.js";
import useFetch from "./hooks/useFetch.js";
import useWindowSize from "./hooks/useWindowSize.js";

export default function App() {
  const [isOpen, toggle, open, close] = useToggle(false);
  const [note, setNote] = useLocalStorage("draft-note", "");
  const [isCopied, copy] = useCopyToClipboard(2000);
  const [todoId, setTodoId] = useState(1);
  const { data, loading, error } = useFetch(
    `https://jsonplaceholder.typicode.com/todos/${todoId}`,
  );
  const debouncedNote = useDebounce(note, 500);
  const modalRef = useRef(null);

  useClickOutside(modalRef, close);

  useShortcut("Escape", close);

  const { width, height } = useWindowSize();
  const isMobile = width < 768;

  return (
    <div
      style={{
        padding: "2rem",
        fontFamily: "fantasy",
        textAlign: "center",
        fontSize: "2rem",
        backgroundColor: "#9d4b4b",
        minHeight: "100vh",
      }}
    >
      <div>
        <p>
          Екран: {width} x {height}px ({isMobile ? "Мобилен" : "Десктоп"})
        </p>
      </div>

      <h1>Hooks Lab</h1>

      <div
        style={{
          display: "flex",
          gap: "1rem",
          marginBottom: "1rem",
          justifyContent: "center",
        }}
      >
        <button onClick={toggle}>Toggle (смени)</button>
        <button onClick={open}>Отвори</button>
        <button onClick={close}>Затвори</button>
      </div>

      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            ref={modalRef}
            style={{
              border: "1px solid #ccc",
              borderRadius: "8px",
              padding: "1.5rem",
              width: "90%",
              maxWidth: "400px",
              backgroundColor: "#fff",
              boxShadow: "0 10px 25px rgba(0, 0, 0, 0.2)",
            }}
          >
            <h3>Нова бележка</h3>
            <p>Кликни отвън или натисни Escape, за да затвориш.</p>

            <textarea
              rows={4}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Напиши нещо и пробвай F5..."
              style={{ width: "100%", marginBottom: "1rem", padding: "0.5rem" }}
            />
            <div
              style={{ marginTop: "1rem", fontSize: "0.9rem", color: "#555" }}
            >
              <p>
                <strong>Веднага (note):</strong> {note}
              </p>
              <p>
                <strong>Забавено (debouncedNote):</strong> {debouncedNote}
              </p>
            </div>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button onClick={() => copy(note)} disabled={!note.trim()}>
                {isCopied ? "Копирано! ✓" : "Копирай бележката"}
              </button>
              <button onClick={close}>Затвори модала</button>
            </div>
          </div>
        </div>
      )}
      <div
        style={{
          marginTop: "2rem",
          padding: "1rem",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <h3>Тест на useFetch (Todo #{todoId})</h3>

        <button onClick={() => setTodoId((prev) => prev + 1)}>
          Зареди следващото Todo
        </button>

        {loading && <p>Зареждане...</p>}
        {error && <p style={{ color: "red" }}>Грешка: {error}</p>}
        {data && !loading && (
          <pre
            style={{
              background: "#f4f4f4",
              padding: "0.75rem",
              borderRadius: "4px",
            }}
          >
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </div>
  );
}
