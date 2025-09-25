import { useEffect, useState } from "react";

function useCurrencyInfo(baseCurrency = "USD") {
  const [data, setData] = useState({});
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!baseCurrency) return;

    const API_KEY = "fca_live_WiDqPvPQrxmFAGJadguwlt9BvYSAFirQBNqkflpp"; 
    const url = `https://api.freecurrencyapi.com/v1/latest?apikey=${API_KEY}&base_currency=${baseCurrency}`;

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Network error: ${res.status} ${res.statusText}`);
        }
        return res.json();
      })
      .then((res) => {
        if (res && res.data) {
          setData(res.data);   // ✅ correct: use res.data
          setError(null);
        } else {
          throw new Error("Invalid API response");
        }
      })
      .catch((err) => {
        console.error("Fetch error:", err.message);
        setError(err.message);
        setData({});
      });
  }, [baseCurrency]);

  return { data, error };
}

export default useCurrencyInfo;
