import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!currency) return; // don't fetch if currency is empty

    fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`
    )
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Network error: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((res) => {
        if (res[currency]) {
          setData(res[currency]);
          setError(null);
        } else {
          throw new Error("Invalid currency data");
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err.message);
        setError(err.message);
        setData({});
      });
  }, [currency]);

  return { data, error };
}

export default useCurrencyInfo;
