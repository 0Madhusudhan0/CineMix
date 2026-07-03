import React, { createContext, useContext, useState, useEffect } from 'react';
import { fetchTrendingMovies, fetchPopularMovies, fetchTopRatedMovies, fetchGenres } from '../services/api';

const MoviesContext = createContext();

export const useMovies = () => useContext(MoviesContext);

export const MoviesProvider = ({ children }) => {
    const [trendingMovies, setTrendingMovies] = useState([]);
    const [popularMovies, setPopularMovies] = useState([]);
    const [topRatedMovies, setTopRatedMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedMovieId, setSelectedMovieId] = useState(null);

    useEffect(() => {
        const fetchMovieData = async () => {
            try {
                setLoading(true);
                const [trending, popular, topRated, genreList] = await Promise.all([
                    fetchTrendingMovies(),
                    fetchPopularMovies(),
                    fetchTopRatedMovies(),
                    fetchGenres(),
                ]);

                setTrendingMovies(trending || []);
                setPopularMovies(popular || []);
                setTopRatedMovies(topRated || []);
                setGenres(genreList || []);
            } catch (err) {
                console.error('Error fetching data:', err);
                setError(err);
            } finally {
                setLoading(false);
            }
        };

        fetchMovieData();
    }, []);

    const openMoviesDetails = (movieId) => {
        setSelectedMovieId(movieId);
        document.body.style.overflow = 'hidden';
    };

    const closeMovieDetails = () => {
        setSelectedMovieId(null);
        document.body.style.overflow = '';
    };

    return (
        <MoviesContext.Provider
            value={{
                trendingMovies,
                popularMovies,
                topRatedMovies,
                genres,
                loading,
                error,
                selectedMovieId,
                openMoviesDetails,
                closeMovieDetails,
            }}
        >
            {children}
        </MoviesContext.Provider>
    );
};

