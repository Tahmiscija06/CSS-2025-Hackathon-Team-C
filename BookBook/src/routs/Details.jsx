"use client"

import { useEffect, useState } from "react"
import { useLocation } from "react-router-dom"
import { useNavigate } from "react-router-dom"
import "./Details.css"

const Details = () => {
  const location = useLocation()
  const book = location.state
  const navigation = useNavigate()
  const [result, setResults] = useState([])
  const url = "https://gutendex.com/books/?search="

  const fetchBook = async () => {
    const request = url + book.title
    console.log(request)
    const response = await fetch(request)
    const data = await response.json()
    console.log(data.results)
    setResults(data.results)
  }

  useEffect(() => {
    fetchBook()
  }, [])

  return (
    <div className="details-container">
      <div className="details-wrapper">
        <button onClick={() => navigation(-1)} className="back-button">
          <svg className="back-icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Books
        </button>

        <div className="main-card">
          <div className="card-content">
            {/* Book Cover Section */}
            <div className="cover-section">
              <div className="cover-container">
                <img
                  src={
                    "https://www.gutenberg.org/cache/epub/" +
                      result?.[0]?.id +
                      "/pg" +
                      result?.[0]?.id +
                      ".cover.medium.jpg" || "/placeholder.svg"
                  }
                  alt="Book cover"
                  className="cover-image"
                />
                <div className="cover-overlay"></div>
              </div>
            </div>

            {/* Book Details Section */}
            <div className="details-section">
              <div className="details-content">
                {/* Title */}
                <div className="title-section">
                  <h1>{result[0]?.title || "Loading..."}</h1>
                  <div className="title-underline"></div>
                </div>

                {/* Author */}
                <div className="author-section">
                  <h2 className="author-label">Author</h2>
                  <p className="author-name">{result?.[0]?.authors?.[0]?.name || "Unknown Author"}</p>
                </div>

                {/* Additional Info Cards */}
                <div className="info-grid">
                  <div className="info-card">
                    <div className="info-card-content">
                      <div className="info-icon blue">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                          />
                        </svg>
                      </div>
                      <div className="info-text">
                        <p>Book ID</p>
                        <p>#{result?.[0]?.id || "N/A"}</p>
                      </div>
                    </div>
                  </div>

                  <div className="info-card">
                    <div className="info-card-content">
                      <div className="info-icon green">
                        <svg fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                      </div>
                      <div className="info-text">
                        <p>Status</p>
                        <p>Available</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="action-buttons">
                  <button className="btn btn-primary">Read Online</button>
                  <button className="btn btn-secondary">Download</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Details
