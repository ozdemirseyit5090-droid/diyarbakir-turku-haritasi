import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import type { ReactNode } from 'react';

type AuthorizedAudioLibrary = {
  files: ReadonlyMap<string, File>;
  setFile: (songId: string, file: File) => void;
  removeFile: (songId: string) => void;
};

const AudioLibraryContext = createContext<AuthorizedAudioLibrary | null>(null);

export function AuthorizedAudioProvider({ children }: { children: ReactNode }) {
  const [files, updateFiles] = useState<Map<string, File>>(() => new Map());
  const setFile = useCallback((songId: string, file: File) => {
    updateFiles((current) => new Map(current).set(songId, file));
  }, []);
  const removeFile = useCallback((songId: string) => {
    updateFiles((current) => {
      const next = new Map(current);
      next.delete(songId);
      return next;
    });
  }, []);
  const value = useMemo(() => ({ files, setFile, removeFile }), [files, setFile, removeFile]);

  return <AudioLibraryContext.Provider value={value}>{children}</AudioLibraryContext.Provider>;
}

export function useAuthorizedAudio() {
  const library = useContext(AudioLibraryContext);
  if (!library) throw new Error('AuthorizedAudioProvider uygulama köküne eklenmelidir.');
  return library;
}
