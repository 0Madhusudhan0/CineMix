import React, { useRef } from 'react'
import { getImageURL } from '../services/api'
import { useMovies } from '../context/MoviesContext'

function MovieSlider({ title, subtitle, movies, id }) {
    const scrollRef = useRef(null);
    const { openMoviesDetails } = useMovies();

    const scrollBy = (dir) => {
        const el = scrollRef.current;
        if (!el) return;
        el.scrollBy({ left: dir * 400, behavior: 'smooth' });
    };

    return (
        <section className='py-12' id={id}>
            <div className='container mx-auto px-4'>
                <div className='mb-10'>
                    <div className='flex items-baseline justify-between mb-8'>
                        <div className='text-2xl md:text-3xl font-bold text-white'>
                            <h2>{title}</h2>
                            <p className='text-neutral-400 text-sm mt-1'>{subtitle}</p>
                        </div>
                        <div className='flex space-x-2'>
                            <button onClick={() => scrollBy(-1)} className='p-2 rounded-full bg-neutral-800/70 hover:bg-neutral-700 text-white transition-all' aria-label='Scroll left'>
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M15 19l-7-7 7-7' />
                                </svg>
                            </button>
                            <button onClick={() => scrollBy(1)} className='p-2 rounded-full bg-neutral-800/70 hover:bg-neutral-700 text-white transition-all' aria-label='Scroll right'>
                                <svg xmlns='http://www.w3.org/2000/svg' className='h-5 w-5' viewBox='0 0 24 24' fill='none' stroke='currentColor'>
                                    <path strokeLinecap='round' strokeLinejoin='round' strokeWidth={2} d='M9 5l7 7-7 7' />
                                </svg>
                            </button>
                        </div>
                    </div>

                    <div className='relative'>
                        <div ref={scrollRef} className='flex space-x-4 overflow-x-auto scrollbar-hide pb-4 snap-x'>
                            {!movies || movies.length === 0 ? (
                                <div className='text-neutral-400'>Loading...</div>
                            ) : (
                                movies.map((m) => (
                                    <div key={m.id} className='min-w-[200px] md:min-w-[240px] snap-start relative group cursor-pointer'>
                                        <div className='rounded-lg overflow-hidden bg-neutral-800'>
                                            <div className='relative aspect-[2/3]'>
                                                <img
                                                    src={getImageURL(m.poster_path, 'w342')}
                                                    alt={m.title}
                                                    className='w-full h-full object-cover transition-all duration-300 group-hover:scale-110 group-hover:opacity-30'
                                                />
                                                <div
                                                    className={'absolute inset-0 bg-gradient-to-t from-neutral-900/90 via-neutral-900/40 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-all duration-300'}
                                                >
                                                    <div className='transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 space-y-3'>
                                                        <div className='flex items-center gap-3'>
                                                            <div className='flex items-center space-x-1'>
                                                                <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4 text-yellow-400' viewBox='0 0 20 20' fill='currentColor'>
                                                                    <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                                                                </svg>
                                                                <span className='text-yellow-400 text-sm font-medium'>
                                                                    {m.vote_average?.toFixed(1)}
                                                                </span>
                                                            </div>
                                                        </div>
                                                        <div className='flex justify-center'>
                                                            <button 
                                                                onClick={() => openMoviesDetails(m.id)}
                                                                className='bg-purple-600 hover:bg-purple-700 text-white py-2 px-6 rounded-md flex items-center justify-center gap-2 transition-all text-sm'
                                                            >
                                                                <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4' viewBox='0 0 20 20' fill='currentColor'>
                                                                    <path fillRule='evenodd' d='M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z' clipRule='evenodd' />
                                                                </svg>
                                                                View Details
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className='mt-3'>
                                                <h3 className='text-white text-sm font-medium truncate'>
                                                    {m.title}
                                                </h3>
                                                <div className='flex items-center justify-between'>
                                                    <div className='flex items-center space-x-1'>
                                                        <svg xmlns='http://www.w3.org/2000/svg' className='h-3 w-3 text-yellow-500' viewBox='0 0 20 20' fill='currentColor'>
                                                            <path d='M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z' />
                                                        </svg>
                                                        <span className='text-neutral-400 text-xs'>{m.vote_average?.toFixed(1)}</span>
                                                    </div>
                                                    <span className='text-neutral-500 text-xs'>{m.release_date?.substring(0, 4) || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default MovieSlider