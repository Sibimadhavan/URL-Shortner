import React, { useState, useEffect, useMemo } from 'react';
import { fetchAllUrls } from '../services/api';

function AdminDashboard({ copyCounts = {} }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [sortBy, setSortBy] = useState('click_count');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, []);

  const loadData = async () => {
    try {
      setError('');
      const result = await fetchAllUrls();
      setData(result);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(field);
      setSortDir('desc');
    }
  };

  const urls = useMemo(() => {
    if (!data) return [];
    return data.urls.map((url) => ({
      ...url,
      click_count: url.click_count + (copyCounts[url.short_code] || 0)
    }));
  }, [data, copyCounts]);

  const totalClicks = useMemo(() => {
    if (!data) return 0;
    return data.total_clicks + Object.values(copyCounts).reduce((sum, c) => sum + c, 0);
  }, [data, copyCounts]);

  const sortedUrls = useMemo(() => {
    return [...urls].sort((a, b) => {
      let valA = a[sortBy];
      let valB = b[sortBy];
      if (sortBy === 'created_at' || sortBy === 'expires_at') {
        valA = new Date(valA).getTime();
        valB = new Date(valB).getTime();
      }
      if (sortDir === 'asc') return valA > valB ? 1 : -1;
      return valA < valB ? 1 : -1;
    });
  }, [urls, sortBy, sortDir]);

  const formatUrl = (url) => {
    if (url.length > 50) return url.substring(0, 50) + '...';
    return url;
  };

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });
  };

  const sortIndicator = (field) => {
    if (sortBy !== field) return ' ↕';
    return sortDir === 'asc' ? ' ↑' : ' ↓';
  };

  if (loading) return <div className="loading">Loading dashboard...</div>;
  if (error) return <div className="loading">{error}</div>;

  return (
    <div className="admin-dashboard">
      <div className="admin-summary">
        <div className="stat-card">
          <div className="stat-value">{data?.total_urls || 0}</div>
          <div className="stat-label">Total URLs</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#2ecc71' }}>{totalClicks}</div>
          <div className="stat-label">Total Clicks</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#3498db' }}>{data?.active_urls || 0}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value" style={{ color: '#e74c3c' }}>{data?.expired_urls || 0}</div>
          <div className="stat-label">Expired</div>
        </div>
      </div>

      <div className="admin-table-container">
        <h2 className="analytics-header">All URLs</h2>
        {!urls.length ? (
          <div className="admin-empty">No URLs created yet</div>
        ) : (
          <table className="admin-table">
            <thead>
              <tr>
                <th onClick={() => handleSort('short_code')}>Short Code{sortIndicator('short_code')}</th>
                <th onClick={() => handleSort('original_url')}>Original URL{sortIndicator('original_url')}</th>
                <th onClick={() => handleSort('click_count')}>Clicks{sortIndicator('click_count')}</th>
                <th onClick={() => handleSort('created_at')}>Created{sortIndicator('created_at')}</th>
                <th onClick={() => handleSort('expires_at')}>Expires{sortIndicator('expires_at')}</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {sortedUrls.map((url) => (
                <tr key={url.short_code}>
                  <td className="short-code-cell">/{url.short_code}</td>
                  <td title={url.original_url}>{formatUrl(url.original_url)}</td>
                  <td className="click-count-cell">{url.click_count}</td>
                  <td>{formatDate(url.created_at)}</td>
                  <td>{formatDate(url.expires_at)}</td>
                  <td>
                    <span className={`status-badge ${url.is_active ? 'status-active' : 'status-expired'}`}>
                      {url.is_active ? 'Active' : 'Expired'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

export default AdminDashboard;
