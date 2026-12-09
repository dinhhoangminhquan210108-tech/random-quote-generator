import { useCallback, useEffect, useState } from "react";
import { ArrowRight, Quote, RefreshCw, Sparkles } from "lucide-react";
import "./App.css";

const API_URL = "https://dummyjson.com/quotes/random";

export default function App() {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(API_URL);
      if (!response.ok) throw new Error("Request failed");
      const data = await response.json();
      if (!data.quote || !data.author) throw new Error("Invalid quote data");
      setQuote({ text: data.quote, author: data.author });
    } catch {
      setError("We couldn't get a quote right now. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchQuote(); }, [fetchQuote]);

  return (
    <main className="page-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <section className="quote-card" aria-label="Random quote generator">
        <div className="topline">
          <span className="brand-mark"><Sparkles size={15}/> DAILY INSPIRATION</span>
          <span className="live-dot"><span/> A LITTLE PAUSE</span>
        </div>
        <header className="heading">
          <p className="eyebrow">A thought worth keeping</p>
          <h1>Quote of the <span>Moment.</span></h1>
          <p className="intro">A fresh perspective, whenever you need one.</p>
        </header>
        <div className="quote-panel" aria-live="polite" aria-busy={loading}>
          <div className="quote-icon"><Quote size={25} fill="currentColor"/></div>
          {loading ? (
            <div className="loading-state"><span className="loader"/><p>Finding a little inspiration...</p></div>
          ) : error ? (
            <div className="error-state"><p>{error}</p><button className="text-button" onClick={fetchQuote}>Try again <ArrowRight size={15}/></button></div>
          ) : (
            <div className="quote-result">
              <p className="quote-text">“{quote.text}”</p>
              <p className="quote-author"><span/> {quote.author}</p>
            </div>
          )}
        </div>
        <div className="card-footer">
          <button className="new-quote-button" onClick={fetchQuote} disabled={loading}>
            <RefreshCw size={17} className={loading ? "spin" : ""}/>
            {loading ? "Loading..." : "New quote"}
            {!loading && <ArrowRight size={17}/>}
          </button>
          <p className="footer-note">Take what resonates. Leave what doesn't.</p>
        </div>
      </section>
      <footer className="page-footer"><span>MADE FOR YOUR NEXT BIG IDEA</span><span className="footer-divider"/><span>POWERED BY DUMMYJSON</span></footer>
    </main>
  );
}