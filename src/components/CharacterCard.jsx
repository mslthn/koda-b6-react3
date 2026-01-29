function CharacterCard({ character }) {
  return (
    <div>
      <img src={character.image} alt={character.name} />
      <div>
        <h2 className='text-gray-400 text-lg flex font-bold'>{character.name}</h2>
        <p><span className='font-bold'>Status:</span> {character.status}</p>
        <p><span className='font-bold'>Species:</span> {character.species}</p>
        <p><span className='font-bold'>Gender:</span> {character.gender}</p>
        <p><span className='font-bold'>Origin:</span> {character.origin.name}</p>
      </div>
    </div>
  )
}

export default CharacterCard
