import CharacterCard from './CharacterCard'

function CharacterList({ characters }) {
  if (characters.length === 0) {
    return <p className='text-red-600'>No characters found!!!</p>
  }

  return (
    <div className="grid grid-cols-3 gap-5">
      {characters.map((character) => (
        <CharacterCard key={character.id} character={character} />
      ))}
    </div>
  )
}

export default CharacterList
