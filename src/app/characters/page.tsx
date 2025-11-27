import { getQueryClient } from '@/core/query-client/utils';
import { charactersPageSearchParamsSchema } from '@/core/routing/schemas';
import type { SearchParams } from '@/core/routing/types';
import { parseSearchParams } from '@/core/routing/utils';
import { getMetadata } from '@/core/seo/utils';
import { Card, CardTitle } from '@/core/ui/components/card';
import { CharacterInfiniteList } from '@/features/characters/components/character-infinite-list';
import { CharacterSearchForm } from '@/features/characters/components/character-search-form';
import { characterInfiniteListQueryOptions } from '@/features/characters/queries';
import { HydrationBoundary, dehydrate } from '@tanstack/react-query';
import type { Metadata } from 'next';

export const metadata: Metadata = getMetadata({
    title: 'Characters',
    description: 'Search characters of Rick and Morty series.',
    pathname: '/characters',
  });



const Characters = () => {
  const { data, isLoading, error } = useQuery({ queryKey: ['characters'], queryFn: fetchCharacters });

  const queryClient = new QueryClient();

  // Example: Prefetching data for characters
  await queryClient.prefetchQuery(['characters'], async () => {
    const res = await fetch('https://rickandmortyapi.com/api/character');
    if (!res.ok) throw new Error('Failed to fetch characters');
    return res.json();
  });

  

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      <h1>Rick and Morty Characters</h1>
      <ul>
        {data.results.map((character: any) => (
          <li key={character.id}>{character.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default CharactersPage;