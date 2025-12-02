import type { Metadata } from 'next';
import { dehydrate, HydrationBoundary } from '@tanstack/react-query';
import getQueryClient from '@/query-client/query-client';
import { fetchCharacters, charactersKeys } from '@/api/characters';
import CharacterList from './character-list';

const CharactersPage = async () => {
  const queryClient = getQueryClient();

  await queryClient.prefetchQuery({
    queryKey: charactersKeys.all,
    queryFn: () => fetchCharacters(),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CharacterList />
    </HydrationBoundary>
  );
};

export default CharactersPage;