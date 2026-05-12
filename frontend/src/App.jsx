import React, { useState, useEffect } from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import UrlInput from './components/UrlInput';
import ShortenedUrlDisplay from './components/ShortenedUrlDisplay';
import AdminDashboard from './components/AdminDashboard';
import { fetchAllUrls } from './services/api';

function UrlShortenerPage({ shortenedUrls, latestUrl, onUrlShortened, copiedCode, onCopy }) {
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  };

  const formatUrl = (url) => {
    if (url.length > 55) return url.substring(0, 55) + '...';
  };

  return (
    <>
      <UrlInput onUrlShortened={onUrlShortened} />

      {latestUrl && (
        <ShortenedUrlDisplay
          shortUrl={latestUrl.short_url}
          shortCode={latestUrl.short_code}
          originalUrl={latestUrl.original_url}
          expirationTime={latestUrl.expires_at}
          onCopy={onCopy}
        />
      )}

      {shortenedUrls.length > 0 && (
        <div className="url-list-container">
          <h3 className="analytics-header">All Shortened URLs ({shortenedUrls.length})</h3>
          <table className="admin-table">
            <thead>
              <tr>
                <th>Short URL</th>
                <th>Original URL</th>
                <th>Created</th>
                <th>Expires</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {shortenedUrls.map((item) => (
                <tr key={item.short_code}>
                  <td className="short-code-cell">/{item.short_code}</td>
                  <td title={item.original_url}>{formatUrl(item.original_url)}</td>
                  <td>{formatDate(item.created_at)}</td>
                  <td>{formatDate(item.expires_at)}</td>
                  <td>
                    <button
                      className="copy-button table-copy-btn"
                      onClick={() => onCopy(item.short_url, item.short_code)}
                    >
                      {copiedCode === item.short_code ? 'Copied!' : 'Copy'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}

function App() {
  const [shortenedUrls, setShortenedUrls] = useState([]);
  const [latestUrl, setLatestUrl] = useState(null);
  const [copiedCode, setCopiedCode] = useState(null);
  const [copyCounts, setCopyCounts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('copyCounts') || '{}');
    } catch {
      return {};
    }
  });

  useEffect(() => {
    fetchAllUrls().then((result) => {
      if (result?.urls?.length) {
        setShortenedUrls(result.urls);
      }
    }).catch(() => {});
  }, []);

  const handleUrlShortened = (result) => {
    setLatestUrl(result);
    setShortenedUrls((prev) => {
      const exists = prev.some((u) => u.short_code === result.short_code);
      if (exists) return prev;
      return [result, ...prev];
    });
  };

  const handleCopy = (shortUrl, shortCode) => {
    navigator.clipboard.writeText(shortUrl).then(() => {
      setCopiedCode(shortCode);
      setCopyCounts((prev) => {
        const updated = { ...prev, [shortCode]: (prev[shortCode] || 0) + 1 };
        localStorage.setItem('copyCounts', JSON.stringify(updated));
        return updated;
      });
      setTimeout(() => setCopiedCode(null), 2000);
    });
  };

  return (
    <div className="app-container">
      <div className="header">
        <h1>Mini URL Shortener</h1>
        <p>Shorten your long URLs with ease</p>
      </div>

      <nav className="tab-nav">
        <NavLink to="/" end className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
          URL Shortener
        </NavLink>
        <NavLink to="/admin" className={({ isActive }) => isActive ? 'tab active' : 'tab'}>
          Admin Dashboard
        </NavLink>
      </nav>

      <Routes>
        <Route path="/" element={
          <UrlShortenerPage
            shortenedUrls={shortenedUrls}
            latestUrl={latestUrl}
            onUrlShortened={handleUrlShortened}
            copiedCode={copiedCode}
            onCopy={handleCopy}
          />
        } />
        <Route path="/admin" element={<AdminDashboard copyCounts={copyCounts} />} />
      </Routes>
    </div>
  );
}

export default App;
