import React from 'react';
import HeroSection from './HeroSection';
import MovieSlider from './MovieSlider';
import GenreSection from './GenreSection';
import MovieDetail from './MovieDetail';
import { useMovies } from '../context/MoviesContext';

function MovieContent() {
    const { trendingMovies, popularMovies, topRatedMovies, selectedMovieId, closeMovieDetails } = useMovies();
    
    return (<>
        <HeroSection />
        <div className='bg-gradient-to-b from-neutral-900 to-neutral-950'>
            <MovieSlider
                title="Trending This Week"
                subtitle="Stay updated with what everyone's watching"
                movies={trendingMovies}
                id="trending"
            />
            <MovieSlider
                title="Popular Movies"
                subtitle="Most watched movies right now"
                movies={popularMovies}
                id="popular"
            />
            <GenreSection />
            <MovieSlider
                title="Top Rated Movies"
                subtitle="Highest rated movies of all time"
                movies={topRatedMovies}
                id="top-rated"
            />
        </div>

        {/* conditional rendering */}
        {selectedMovieId && <MovieDetail movieId={selectedMovieId} onClick={closeMovieDetails} />}
    </>
    );
}

export default MovieContent;