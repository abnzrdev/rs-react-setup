import { useNavigate, useParams, useSearchParams } from 'react-router';
import { useCharacterDetail } from '../hooks/useCharacterDetail';

export function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const { character, isLoading, error } = useCharacterDetail(id);

  function handleClose() {
    const query = searchParams.toString();

    // Return to the same list page and preserve the search.
    navigate(query ? `/characters?${query}` : '/characters?page=1');
  }

  return (
    <section>
      <button type="button" onClick={handleClose} aria-label="Close character details">
        Close details
      </button>

      {isLoading && <output aria-live="polite">Loading character details...</output>}

      {error && <p role="alert">{error}</p>}

      {character && (
        <article>
          <h2>{character.name}</h2>

          <img src={character.image} alt={character.name} width={200} height={200} />

          <p>Status: {character.status}</p>
          <p>Species: {character.species}</p>
          <p>Gender: {character.gender}</p>
          <p>Origin: {character.origin.name}</p>
          <p>Last known location: {character.location.name}</p>
        </article>
      )}
    </section>
  );
}
