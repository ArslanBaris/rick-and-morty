'use client';

import { useQuery } from '@tanstack/react-query';
import { fetchCharacters, charactersKeys } from '@/api/characters';
import { Character } from '@/types/CharacterTypes';

export default function CharacterList() {
  const { data, isLoading, error } = useQuery({
    queryKey: charactersKeys.all,
    queryFn: fetchCharacters,
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-lg text-red-500">
          Error: {error instanceof Error ? error.message : 'An error occurred'}
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Rick and Morty Characters</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {data?.results.map((character: Character) => (
          <div
            key={character.id}
            className="border rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
          >
            <img
              src={character.image}
              alt={character.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-xl font-semibold mb-2">{character.name}</h2>
              <p className="text-gray-600">
                <span className="font-medium">Status:</span> {character.status}
              </p>
              <p className="text-gray-600">
                <span className="font-medium">Species:</span> {character.species}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
