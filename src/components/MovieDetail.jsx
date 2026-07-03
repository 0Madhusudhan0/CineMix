import React, { useEffect, useState } from 'react'
import { fetchMovieDetails, getImageURL } from '../services/api'

function MovieDetail({ movieId, onClick, onClose }) {
    const [movie, setMovie] = useState(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    const handleClose = () => {
        if (typeof onClose === 'function') return onClose()
        if (typeof onClick === 'function') return onClick()
    }

    useEffect(() => {
        if (!movieId) return
        let mounted = true
        const load = async () => {
            setLoading(true)
            setError(null)
            try {
                const data = await fetchMovieDetails(movieId)
                if (mounted) setMovie(data)
            } catch (err) {
                console.error('Failed to load movie details', err)
                if (mounted) setError(err)
            } finally {
                if (mounted) setLoading(false)
            }
        }
        load()
        return () => { mounted = false }
    }, [movieId])

    if (!movieId) return null

    const formatRunTime = (minutes) => {
        if (minutes == null) return 'N/A'
        const hours = Math.floor(minutes / 60)
        const remaining = minutes % 60
        return `${hours}h ${remaining}m`
    }

    const formatRating = (rating) => {
        if (rating == null) return '—'
        return (Math.round(rating * 10) / 10).toFixed(1)
    }

    const formatRevenue = (revenue) => {
        if (!revenue) return 'N/A'
        return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(revenue)
    }

    return (
        <div className='fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-900/80 backdrop-blur-sm'>
            <div className='relative w-full max-w-5xl bg-neutral-800 rounded-lg shadow-xl max-h-[90vh] overflow-visible flex flex-col'>
                <button onClick={handleClose} aria-label='Close' className='absolute top-4 right-4 z-10 p-2 rounded-full bg-neutral-700/80 text-white hover:bg-neutral-600 transition-all'>
                    <svg xmlns='http://www.w3.org/2000/svg' className='h-6 w-6' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M6 18L18 6M6 6l12 12' />
                    </svg>
                </button>

                {/* Header image */}
                <div className='relative h-72 md:h-96 w-full flex-shrink-0'>
                    {movie?.backdrop_path ? (
                        <img src={getImageURL(movie.backdrop_path)} alt={movie.title} className='w-full h-full object-cover' />
                    ) : (
                        <div className='w-full h-full bg-neutral-700' />
                    )}
                    <div className='absolute inset-0 bg-gradient-to-t from-neutral-800 via-neutral-800/70 to-transparent' />
                </div>

                {/* Scrollable content area (pulled up to overlap the cover/backdrop) */}
                <div className='p-6 md:p-8 overflow-auto flex-1 relative z-30 -mt-24 md:-mt-32 bg-neutral-800/95 rounded-b-lg'>
                    {loading ? (
                        <div className='flex items-center justify-center h-48'>
                            <div className='animate-pulse'>
                                <div className='w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin' />
                            </div>
                        </div>
                    ) : error ? (
                        <div className='text-center py-12'>
                            <p className='text-red-400'>Failed to load movie details.</p>
                            <div className='mt-4'>
                                <button onClick={handleClose} className='bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded'>Close</button>
                            </div>
                        </div>
                    ) : (
                        <div className='md:flex gap-8 relative'>
                            <div className='w-32 md:w-64 flex-shrink-0 mb-4 md:mb-0 -translate-y-6 md:-translate-y-12'>
                                <div className='rounded-lg overflow-hidden shadow-lg border border-neutral-700'>
                                    {movie?.poster_path ? (
                                        <img src={getImageURL(movie.poster_path, 'w500')} alt={movie.title} className='w-full h-auto' />
                                    ) : (
                                        <div className='w-full aspect-[2/3] bg-neutral-700 flex items-center justify-center text-neutral-400'>No Poster Available</div>
                                    )}
                                </div>
                            </div>

                            <div className='flex-1 pt-2'>
                                <h1 className='text-3xl md:text-4xl font-bold text-white'>
                                    {movie?.title}
                                    {movie?.release_date && <span className='text-neutral-400 font-normal ml-2'>({new Date(movie.release_date).getFullYear()})</span>}
                                </h1>

                                <div className='flex flex-wrap gap-x-4 gap-y-2 mt-3 text-sm items-center'>
                                    {movie?.vote_average != null && (
                                        <div className='flex items-center'>
                                            <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 text-yellow-500' viewBox='0 0 20 20' fill='currentColor'>
                                                <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                                            </svg>
                                            <span className='ml-1 font-medium'>{formatRating(movie.vote_average)}</span>
                                        </div>
                                    )}

                                    {movie?.runtime > 0 && <span className='text-neutral-300'>{formatRunTime(movie.runtime)}</span>}
                                    {movie?.release_date && <span className='text-neutral-300'>{movie.release_date}</span>}
                                    {movie?.adult && <span className='bg-red-500/80 text-white text-xs px-2 py-0.5 rounded'>18+</span>}
                                </div>

                                {movie?.genres && movie.genres.length > 0 && (
                                    <div className='mt-4 flex flex-wrap gap-2'>
                                        {movie.genres.map((g) => (
                                            <span key={g.id} className='bg-neutral-700 text-neutral-300 px-3 py-1 rounded-full text-xs'>{g.name}</span>
                                        ))}
                                    </div>
                                )}

                                {movie?.tagline && <p className='mt-4 text-neutral-400 italic'>{movie.tagline}</p>}

                                <div className='mt-6'>
                                    <h2 className='text-xl font-semibold text-white mb-2'>Overview</h2>
                                    <p className='text-neutral-300'>{movie?.overview || 'No overview available.'}</p>
                                </div>

                                <div className='mt-8 flex flex-wrap gap-3'>
                                    <button className='bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors'>
                                        <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 20 20' fill='currentColor'>
                                            <path d='M10 18a8 8 0 100-16 8 8 0 000 16zm-1-10.5v6l5-3-5-3z' />
                                        </svg>
                                        Watch Now
                                    </button>

                                    <button className='bg-neutral-700 hover:bg-neutral-600 text-white px-6 py-3 rounded-lg flex items-center gap-3 transition-all'>
                                        <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                            <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M12 4v16m8-8H4' />
                                        </svg>
                                        Add to WatchList
                                    </button>
                                </div>

                                <div className='mt-12 grid grid-cols-1 md:grid-cols-2 gap-8'>
                                    <div>
                                        <h2 className='text-xl font-semibold text-white mb-4'>Details</h2>
                                        <div className='space-y-4 text-neutral-400 text-sm'>
                                            {movie?.production_companies && movie.production_companies.length > 0 && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Production Companies</h3>
                                                    <p className='text-white'>{movie.production_companies.map((c) => c.name).join(', ')}</p>
                                                </div>
                                            )}

                                            {movie?.production_countries && movie.production_countries.length > 0 && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Production Countries</h3>
                                                    <p className='text-white'>{movie.production_countries.map((c) => c.name).join(', ')}</p>
                                                </div>
                                            )}

                                            {movie?.spoken_languages && movie.spoken_languages.length > 0 && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Languages</h3>
                                                    <p className='text-white'>{movie.spoken_languages.map((l) => l.english_name).join(', ')}</p>
                                                </div>
                                            )}

                                            {movie?.budget > 0 && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Budget</h3>
                                                    <p className='text-white'>{formatRevenue(movie.budget)}</p>
                                                </div>
                                            )}

                                            {movie?.revenue > 0 && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Revenue</h3>
                                                    <p className='text-white'>{formatRevenue(movie.revenue)}</p>
                                                </div>
                                            )}

                                            {movie?.status && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Status</h3>
                                                    <p className='text-white'>{movie.status}</p>
                                                </div>
                                            )}

                                            {movie?.original_language && (
                                                <div>
                                                    <h3 className='text-neutral-400 text-sm mb-1'>Original Language</h3>
                                                    <p className='text-white'>{movie.original_language.toUpperCase()}</p>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <h2 className='text-xl font-semibold text-white mb-4'>Rating</h2>
                                        {movie?.vote_average > 0 ? (
                                            <div className='flex items-center'>
                                                <div className='w-24 h-24 rounded-full border-4 border-purple-500 flex items-center justify-center mr-4'>
                                                    <span className='text-3xl font-bold'>{formatRating(movie.vote_average)}</span>
                                                </div>
                                                <div>
                                                    <p className='text-neutral-300'>Votes: {movie.vote_count?.toLocaleString() || 'N/A'}</p>
                                                    <div className='w-full bg-neutral-700 rounded-full h-2.5 mt-2'>
                                                        <div className='bg-purple-600 h-2.5 rounded-full' style={{ width: `${(movie.vote_average / 10) * 100}%` }} />
                                                    </div>
                                                </div>
                                            </div>
                                        ) : (
                                            <p className='text-neutral-400'>No Rating Available</p>
                                        )}

                                        <div className='mt-8 space-y-4'>
                                            {movie?.homepage && (
                                                <a href={movie.homepage} target='_blank' rel='noopener noreferrer' className='inline-flex items-center bg-neutral-700 hover:bg-neutral-600 text-white px-4 py-2 rounded transition-all'>
                                                    <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5 mr-2' fill='none' viewBox='0 0 24 24' stroke='currentColor'>
                                                        <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9' />
                                                    </svg>
                                                    Official Website
                                                </a>
                                            )}

                                            {movie?.imdb_id && (
                                                <a href={`https://www.imdb.com/title/${movie.imdb_id}`} target='_blank' rel='noopener noreferrer' className='inline-flex items-center bg-yellow-700 hover:bg-yellow-600 text-white px-4 py-2 rounded transition-colors'>
                                                    <svg className='h-5 w-5 mr-2' viewBox='0 0 24 24' fill='currentColor'>
                                                        <path d='M14.31 9.588v.005c-.077-.048-.227-.07-.42-.07v4.815c.27.44-.06.5-.165.062-.104.095-.405.095-.885v-2.866c0-.33-.004-.54-.033-.63-.022-.096-.067-.163-.143-.204z' />
                                                    </svg>
                                                    View On IMDB
                                                </a>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default MovieDetail
