import React from 'react';

export default function MemeGrid({ memes = [] }) {
  if (!memes.length) {
    return <div className="text-gray-500">No templates found.</div>;
  }

  return (
    <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {memes.map((m) => (
        <article key={m.id} className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition">
          <div className="relative" style={{ paddingBottom: '56.25%' }}>
            <img
              src={m.url}
              alt={m.name}
              className="absolute inset-0 w-full h-full object-cover"
              loading="lazy"
            />
          </div>
          <div className="p-3">
            <h3 className="text-sm font-semibold truncate">{m.name}</h3>
            <div className="mt-2 text-xs text-gray-500 flex items-center justify-between">
              <span>{m.box_count} boxes</span>
              <a href={m.url} target="_blank" rel="noreferrer" className="underline">Open</a>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
