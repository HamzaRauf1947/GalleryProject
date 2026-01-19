import React from 'react'

function Gallery({error,loading,userData}) {
  return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {loading &&
          Array.from({ length: 24 }).map((_, i) => (
            <div
              key={i}
              className="h-48 rounded-xl bg-gray-800 animate-pulse"
            />
          ))}

        {error && (
          <div className="col-span-full text-center text-red-500 text-xl font-semibold">
            {error}
          </div>
        )}

        {!loading &&
          !error &&
          userData.map((elm) => (
            <a
              key={elm.id}
              href={elm.url}
              target="_blank"
              className="group"
            >
              <div className="relative h-48 rounded-xl overflow-hidden shadow-lg">
                <img
                  src={elm.download_url}
                  alt={elm.author}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end p-3">
                  <p className="text-sm font-semibold">{elm.author}</p>
                </div>
              </div>
            </a>
          ))}
      </div>
  )
}

export default Gallery