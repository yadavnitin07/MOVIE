import React, { useEffect, useState } from 'react'
import MovieCard from '../Components/MovieCard'
import { searchMovies, getPopularMovies } from '../Services/api'
import "../Css/Home.css"

const Home = () => {

    const [searchQuery, setSearchQuery] = useState("");
    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies();
                setMovies(popularMovies);
            } catch (error) {
                console.log(error)
                setError("Failed to load movies...")
            }
            finally {
                setLoading(false)
            }                   
        }
        loadPopularMovies()
    }, []);


    const handleSearch = async (e) => {
        e.preventDefault();
        if(!searchQuery.trim()) return;
        if(loading) return

        setLoading(true)
        setError(null);

        try {
            const searchResults = await searchMovies(searchQuery);
            setMovies(searchResults);
            setError(null)
        } catch (error) {
            console.log(error);
            setError("Failed to search...")
        }finally{
            setLoading(false)
        }

    };

    return (
        <div className='home' >
            <form onSubmit={handleSearch} className='search-form'>
                <input
                    type="text"
                    placeholder='search for movies...'
                    className='search-input'
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
                <button type='submit' className='search-button'>Search</button>
            </form>

            {error && <div className='error-message' >{error}</div>}

            {loading ? (<div className='loading' > Loading... </div>) : <div className="movies-grid">
                {movies.map((movie) => (<MovieCard movie={movie} key={movie.id} />))}
            </div>}
        </div>
        
    )
}

export default Home

// import React, { useEffect, useState } from 'react'
// import MovieCard from '../Components/MovieCard'
// import { searchMovies, getPopularMovies } from '../Services/api'
// import { MovieProvider } from '../Context/MovieContext'  // Add this
// import "../Css/Home.css"

// const Home = () => {
//   const [searchQuery, setSearchQuery] = useState("");
//   const [movies, setMovies] = useState([]);
//   const [error, setError] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const loadPopularMovies = async () => {
//       try {
//         const popularMovies = await getPopularMovies();
//         setMovies(popularMovies);
//       } catch (error) {
//         console.log(error);
//         setError("Failed to load movies...");
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadPopularMovies();
//   }, []);

//   const handleSearch = async (e) => {
//     e.preventDefault();
//     if (!searchQuery.trim()) return;  // ✅ Fixed: No loading check here
    
//     setLoading(true);  // ✅ Start loading
//     setError(null);    // ✅ Clear previous errors
    
//     try {
//       const searchResults = await searchMovies(searchQuery);
//       setMovies(searchResults);
//     } catch (error) {
//       console.log(error);
//       setError("Failed to search movies...");
//     } finally {
//       setLoading(false);
//     }
//     // ✅ FIXED: Don't clear input here - let user see what they searched
//   };

//   return (
//     <MovieProvider>  {/* ✅ Context wrapper */}
//       <div className="home">
//         {/* ✅ ADD SEARCH FORM */}
//         <form onSubmit={handleSearch} className="search-form">
//           <input
//             type="text"
//             value={searchQuery}
//             onChange={(e) => setSearchQuery(e.target.value)}
//             placeholder="Search for movies..."
//             className="search-input"
//           />
//           <button type="submit" disabled={loading}>
//             {loading ? "Searching..." : "Search"}
//           </button>
//         </form>

//         <div className="movies-grid">
//           {loading ? (
//             <p>Loading movies...</p>
//           ) : error ? (
//             <p className="error">{error}</p>
//           ) : movies.length === 0 ? (
//             <p>No movies found</p>
//           ) : (
//             movies.map(movie => (
//               <MovieCard key={movie.id} movie={movie} />
//             ))
//           )}
//         </div>
//       </div>
//     </MovieProvider>
//   );
// };

// export default Home;
