import React from 'react'
import './Cards.css'

const Cards = ({ dragonballData,  narutoData, animeData }) => {
  return (

    <div className='cards-container'>

      {dragonballData?.map((character) => (
      <div className='card'>
        <img src={character.image} />
        <h2>{character.name}</h2>
        <p>{character.ki}</p>
      </div>
      ))}

      {narutoData?.map((character) => (
      <div className='card' key={character.id}>
        <img src={character.images?.[0]} alt={character.name} />
        <h2>{character.name}</h2>
        <p>{character.villages}</p>
      </div>
      ))}

      {animeData && (
      <div className='card anime-card'>
        <img src={animeData.images.jpg.large_image_url} alt={animeData.title} />
        <h2>{animeData.title}</h2>
        <p>{animeData.title_japanese}</p>
        <p>{animeData.type} - {animeData.episodes} episodes</p>
        <p>Status: {animeData.status}</p>
        <p>Aired: {animeData.aired?.string}</p>
        <p>Score: {animeData.score}</p>
        <p>Rank: #{animeData.rank}</p>
        <p>Rating: {animeData.rating}</p>
        <p>Studio: {animeData.studios?.map((s) => s.name).join(', ')}</p>
        <p>Genres: {animeData.genres?.map((g) => g.name).join(', ')}</p>
        <p className='synopsis'>{animeData.synopsis}</p>
      </div>
      )}

    </div>

  )
}

export default Cards
