import { createContext, useContext } from 'react';
import { Character } from '@/types/CharacterTypes';
import { cn } from '@/lib/utils';

const CharacterCardContext = createContext<Character | null>(null);

function CharacterCard({ 
  children, 
  character,
  className 
}: { 
  children: React.ReactNode; 
  character: Character;
  className?: string;
}) {
  return (
    <CharacterCardContext.Provider value={character}>
      <div className={cn(
        "border rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1",
        className
      )}>
        {children}
      </div>
    </CharacterCardContext.Provider>
  );
}

function Image({ className }: { className?: string }) {
  const character = useContext(CharacterCardContext);
  if (!character) return null;
  
  return (
    <div className={cn("relative w-full h-64 overflow-hidden", className)}>
      <img 
        src={character.image} 
        alt={character.name} 
        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
      />
    </div>
  );
}

function Content({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("p-4", className)}>
      {children}
    </div>
  );
}

function Name({ className }: { className?: string }) {
  const character = useContext(CharacterCardContext);
  if (!character) return null;
  
  return (
    <h2 className={cn("text-xl font-bold mb-2 text-gray-900 dark:text-gray-100", className)}>
      {character.name}
    </h2>
  );
}

function Status({ className }: { className?: string }) {
  const character = useContext(CharacterCardContext);
  if (!character) return null;
  
  const statusColors = {
    Alive: 'text-green-600 dark:text-green-400',
    Dead: 'text-red-600 dark:text-red-400',
    unknown: 'text-gray-600 dark:text-gray-400',
  };
  
  return (
    <p className={cn("text-sm mb-1", className)}>
      <span className="font-medium text-gray-700 dark:text-gray-300">Status: </span>
      <span className={statusColors[character.status as keyof typeof statusColors]}>
        {character.status}
      </span>
    </p>
  );
}

function Species({ className }: { className?: string }) {
  const character = useContext(CharacterCardContext);
  if (!character) return null;
  
  return (
    <p className={cn("text-sm mb-1 text-gray-600 dark:text-gray-400", className)}>
      <span className="font-medium text-gray-700 dark:text-gray-300">Species: </span>
      {character.species}
    </p>
  );
}

function Location({ className }: { className?: string }) {
  const character = useContext(CharacterCardContext);
  if (!character) return null;
  
  return (
    <p className={cn("text-sm text-gray-600 dark:text-gray-400", className)}>
      <span className="font-medium text-gray-700 dark:text-gray-300">Location: </span>
      {character.location.name}
    </p>
  );
}

function Badge({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn(
      "inline-block px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
      className
    )}>
      {children}
    </span>
  );
}

CharacterCard.Image = Image;
CharacterCard.Content = Content;
CharacterCard.Name = Name;
CharacterCard.Status = Status;
CharacterCard.Species = Species;
CharacterCard.Location = Location;
CharacterCard.Badge = Badge;

export { CharacterCard };
