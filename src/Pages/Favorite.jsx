import "../Css/Favorite.css"
import { useMovieContext } from "../Context/MovieContext"
import MovieCard from "../Components/MovieCard"

const Favorite = () => {

  const { favorite } = useMovieContext();

  if (favorite) {
    return (
      <div className="favorites" >
        <h2>Your Favorites Movie</h2>
        <div className="movies-grid">
          {favorite.map((movie) => (<MovieCard movie={movie} key={movie.id} />))}
        </div>
      </div>
    );
  }else

  return (
    <div className='favorites-empty' >
      <h2>No favorite movies yet</h2>
      <p>Start adding movies to your favorites and they will appear here</p>
    </div>
  )
}

export default Favorite