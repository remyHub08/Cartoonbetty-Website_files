import  { Play, Search, Star, Clock, Users, Film } from 'lucide-react'

export default function App() {
  const movies = [
    { title: 'Action Hero', genre: 'Action', rating: 8.5, duration: '2h 15m' },
    { title: 'Mystery Night', genre: 'Thriller', rating: 9.1, duration: '1h 48m' },
    { title: 'Love Story', genre: 'Romance', rating: 7.8, duration: '2h 3m' },
    { title: 'Space Adventure', genre: 'Sci-Fi', rating: 8.9, duration: '2h 32m' },
    { title: 'Comedy Gold', genre: 'Comedy', rating: 8.2, duration: '1h 55m' },
    { title: 'Horror House', genre: 'Horror', rating: 7.5, duration: '1h 42m' }
  ]

  return (
    <div className="min-h-screen bg-gray-900">
      <nav className="bg-black/80 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Film className="h-8 w-8 text-red-500" />
              <span className="ml-2 text-xl font-bold text-white">MovieStream</span>
            </div>
            <div className="flex space-x-8">
              <a href="#" className="text-gray-300 hover:text-white font-medium">Home</a>
              <a href="#" className="text-gray-300 hover:text-white font-medium">Movies</a>
              <a href="#" className="text-gray-300 hover:text-white font-medium">TV Shows</a>
              <a href="#" className="text-gray-300 hover:text-white font-medium">My List</a>
            </div>
            <div className="flex items-center space-x-4">
              <Search className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
              <Users className="h-5 w-5 text-gray-400 hover:text-white cursor-pointer" />
            </div>
          </div>
        </div>
      </nav>

      <main>
        <section className="relative h-96 bg-gradient-to-r from-red-900/90 to-black/90 flex items-center">
          <img 
            src="https://images.unsplash.com/photo-1489599511946-aab4b2159b04?w=1200&h=400&fit=crop"
            alt="Hero"
            className="absolute inset-0 w-full h-full object-cover -z-10"
          />
          <div className="max-w-7xl mx-auto px-4 z-10">
            <h1 className="text-5xl font-bold mb-4">Stream Unlimited Movies</h1>
            <p className="text-xl mb-8 max-w-2xl">
              Watch thousands of movies and TV shows in HD quality. Start streaming now!
            </p>
            <div className="flex space-x-4">
              <button className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-semibold flex items-center">
                <Play className="h-5 w-5 mr-2" />
                Watch Now
              </button>
              <button className="bg-gray-700 hover:bg-gray-600 text-white px-8 py-3 rounded-lg font-semibold">
                More Info
              </button>
            </div>
          </div>
        </section>

        <section className="py-12 px-4">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Trending Now</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
              {movies.map((movie, i) => (
                <div key={i} className="group cursor-pointer">
                  <div className="relative overflow-hidden rounded-lg">
                    <img 
                      src={`https://images.unsplash.com/photo-1489599511946-aab4b2159b04?w=300&h=450&fit=crop&crop=center&auto=format&q=80&${i}`}
                      alt={movie.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <Play className="h-12 w-12 text-white" />
                    </div>
                  </div>
                  <div className="mt-3">
                    <h3 className="font-semibold text-white">{movie.title}</h3>
                    <div className="flex items-center justify-between text-sm text-gray-400 mt-1">
                      <span>{movie.genre}</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 mr-1" />
                        <span>{movie.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center text-xs text-gray-500 mt-1">
                      <Clock className="h-3 w-3 mr-1" />
                      <span>{movie.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 px-4 bg-gray-800/50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-bold mb-8">Popular Categories</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Romance', 'Thriller', 'Documentary'].map((genre, i) => (
                <div key={i} className="relative h-32 rounded-lg overflow-hidden cursor-pointer group">
                  <img 
                    src={`https://images.unsplash.com/photo-1489599511946-aab4b2159b04?w=300&h=200&fit=crop&${i}`}
                    alt={genre}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                    <h3 className="text-xl font-bold text-white">{genre}</h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center items-center mb-4">
            <Film className="h-6 w-6 text-red-500 mr-2" />
            <span className="text-xl font-bold">MovieStream</span>
          </div>
          <p className="text-gray-400 mb-4">Your ultimate destination for movies and entertainment</p>
          <div className="flex justify-center space-x-8 text-sm text-gray-500">
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Support</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
 