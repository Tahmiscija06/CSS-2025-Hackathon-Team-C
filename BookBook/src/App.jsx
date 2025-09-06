"use client"

import { useEffect, useState } from "react"
import "./App.css"

import { useNavigate } from "react-router-dom"

function App() {
  const navigate = useNavigate()
  const [query, setQuery] = useState("")
  const [result, setResults] = useState([])
  const url = "https://gutendex.com/books/?search="
  const fetchBooks = async () => {
    const response = await fetch(url + query)
    const data = await response.json()
    console.log(data.results)

    return data.results
  }
  useEffect(() => {
    if (!query) return
    const getBookData = async () => {
      const books = await fetchBooks()
      setResults(books)
    }
    getBookData()
  }, [query])

  return (
    <div className="app-container">
      <div className="search-section">
        <h1 className="app-title">Book Search</h1>
        <div className="search-input-container">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search for books..."
            className="search-input"
          />
        </div>
      </div>

      <div className="results-section">
        {result.length === 0 && query ? (
          <p className="no-results">No results found</p>
        ) : (
          <div className="books-grid">
            {result?.map((item) => (
              <div key={item.id} className="book-card">
                <div className="book-cover-container">
                  <button
                    onClick={() => navigate(`/details`, { state: { title: item.title } })}
                    className="book-cover-button"
                  >
                    <img
                      src={"https://www.gutenberg.org/cache/epub/" + item.id + "/pg" + item.id + ".cover.medium.jpg"}
                      alt={`Cover of ${item.title}`}
                      className="book-cover"
                    />
                  </button>
                </div>
                <h3 className="book-title">{item.title}</h3>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
