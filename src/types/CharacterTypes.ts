export interface Character {
  id: number;
  name: string;
  status: string;
  species: string;
  image: string;
  type: string;
  gender: string;
  location: {
    name: string;
  };
}

export interface CharactersResponse {
  results: Character[];
  info: {
    count: number;
    pages: number;
    next: string | null;
    prev: string | null;
  };
}
