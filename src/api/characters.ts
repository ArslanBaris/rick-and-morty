import { gql } from 'graphql-request';
import { graphqlClient } from '@/lib/graphql-client';
import { CharactersResponse } from "@/types/CharacterTypes";

const GET_CHARACTERS_QUERY = gql`
  query GetCharacters {
    characters {
      info {
        count
        pages
        next
        prev
      }
      results {
        id
        name
        status
        species
        type
        gender
        image
      }
    }
  }
`;

export async function fetchCharacters(): Promise<CharactersResponse> {
  try {
    const data = await graphqlClient.request<{ characters: CharactersResponse }>(GET_CHARACTERS_QUERY);
    return data.characters;
  } catch (error) {
    throw new Error('Failed to fetch characters');
  }
}

// Query key - her yerde aynı key kullanılacak
export const charactersKeys = {
  all: ['characters'] as const,
  lists: () => [...charactersKeys.all, 'list'] as const,
  list: (filters: string) => [...charactersKeys.lists(), { filters }] as const,
  details: () => [...charactersKeys.all, 'detail'] as const,
  detail: (id: number) => [...charactersKeys.details(), id] as const,
};
