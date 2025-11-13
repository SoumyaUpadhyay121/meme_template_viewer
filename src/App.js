import React, { useEffect, useState } from 'react';

export default function App() {
  const [memes, setMemes] = useState([]);
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchMemes() {
      try {
        const res = await fetch('https://api.imgflip.com/get_memes');
        const data = await res.json();
        if (data.success) setMemes(data.data.memes);
      } catch (err) {
        console.error('Error fetching memes:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchMemes();
  }, []);

  const filtered = memes.filter(m =>
    m.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 p-6">
      <h1 className="text-4xl font-bold text-center mb-4">Meme Template Viewer</h1>

      <div className="max-w-md mx-auto mb-8">
        <input
          type="text"
          placeholder="Search meme by name..."
          value={query}
          onChange={e => setQuery(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg shadow focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      {loading ? (
        <p className="text-center">Loading memes...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filtered.map(meme => (
            <div
              key={meme.id}
              className="bg-white rounded-lg shadow hover:shadow-lg transition overflow-hidden"
            >
              <img
                src={meme.url}
                alt={meme.name}
                className="w-full h-48 object-cover"
              />
              <p className="text-center font-semibold p-2">{meme.name}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
