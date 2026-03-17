import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div className='home-container'>
      <Navbar />
      {/* Hero Section */}
      <div className="hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <span className="badge">Now Showing</span>
          <h1 className="hero-title">Guardians of The Galaxy</h1>
          <div className="metadata">
            <span className="release-year">2014</span>
            <span className="duration">2h 15m</span>
            <span className="tag">Action | Adventure | Sci-Fi | Comedy</span>
          </div>
          <p className="description">
            A group of intergalactic criminals must pull together to stop a fanatical warrior with plans to purge the universe...
          </p>
          <button className="watch-now">Watch Now</button>
        </div>
      </div>

      {/* Now Showing Movies */}
      <div className="now-showing">
        <h2>Now Showing</h2>
        <button className="view-all">View All →</button>
        <div className="movie-list">
          <div className="card-holder">
            <div className="movie-card">
              <img src="https://m.media-amazon.com/images/I/81aA7hEEykL._AC_SY679_.jpg" alt="Guardians of The Galaxy" />
              <div className="movie-info">
                <h3>Guardians of The Galaxy</h3>
                <p>2014 | 2h 15m | Action, Adventure, Sci-Fi, Comedy</p>
              </div>
            </div>
            <div className="movie-card">
              {/* Placeholder for another movie card */}
            </div>
          </div>
        </div>
        <button className="show-more">Show More</button>
      </div>

      {/* Trailers Section */}
      <div className="trailer-holder">
        {/* Trailer content will be rendered here */}
      </div>
      <Footer />
    </div>
  )
}

export default Home;
