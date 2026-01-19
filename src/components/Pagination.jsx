import React from 'react'

function Pagination({loading,index,setIndex}) {
  return (
    <div className="flex justify-center items-center gap-6 mt-12">
        <button
          disabled={index === 1 || loading}
          onClick={() => setIndex((p) => p - 1)}
          className={`px-5 py-2 rounded-lg font-semibold transition 
          ${
            index === 1 || loading
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-amber-400 text-black cursor-pointer hover:bg-amber-300 active:scale-95"
          }`}
        >
          ← Prev
        </button>

        <span className="font-semibold text-lg">Page {index}</span>

        <button
          disabled={loading}
          onClick={() => setIndex((p) => p + 1)}
          className="px-5 py-2   rounded-lg font-semibold cursor-pointer bg-amber-400 text-black hover:bg-amber-300 active:scale-95 transition"
        >
          Next →
        </button>
      </div>
  )
}

export default Pagination