import { useEffect, useState } from "react";

const useDebounce = (query) => {
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(query);
    }, 600);

    return () => {
      clearTimeout(timer);
    };
  }, [query]);

  return debouncedQuery;
};

export default useDebounce;
