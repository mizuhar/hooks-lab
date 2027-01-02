import { useEffect, useState } from "react";

export default function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
          setData(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      controller.abort();
    };
  }, [url]);

  return { data, loading, error };
}

// export default function useFetch(url) {
//   const [data, setData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     if (!url) return;

//     const controller = new AbortController();

//     async function fetchData() {
//       setLoading(true);
//       setError(null);

//       try {
//         // 1. Изчакваме Promise-а от fetch
//         const response = await fetch(url, { signal: controller.signal });

//         // 2. Проверяваме дали HTTP статусът е успешен (200-299)
//         if (!response.ok) {
//           throw new Error(`HTTP грешка! Статус: ${response.status}`);
//         }

//         // 3. Изчакваме Promise-а, който парсва отговора като JSON
//         const result = await response.json();
//         setData(result);
//         setError(null);
//       } catch (err) {
//         // Игнорираме грешката, ако ние сами сме прекратили заявката
//         if (err.name !== 'AbortError') {
//           setError(err.message);
//             setData(null);
//         }
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();

//     // 4. Cleanup: прекратяваме заявката, ако компонентът изчезне или url се смени
//     return () => {
//       controller.abort();
//     };
//   }, [url]);

//   return { data, loading, error };
// }
