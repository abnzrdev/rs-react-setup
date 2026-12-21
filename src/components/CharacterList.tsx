import { Link } from 'react-router';
import type { Character } from '../types/character';

type CharacterListProps = {
  characters: Character[];
  searchParams: string;
};

export function CharacterList({ characters, searchParams }: CharacterListProps) {
  return (
    <ul>
      {characters.map((character) => {
        const query = searchParams ? `?${searchParams}` : '';

        return (
          <li key={character.id}>
            <Link to={`/characters/${character.id}${query}`}>
              <img src={character.image} alt="" width={80} height={80} loading="lazy" />
              <span>{character.name}</span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
