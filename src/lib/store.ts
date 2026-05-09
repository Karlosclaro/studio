import { Note, Folder } from '@/types/note';

const NOTES_KEY = 'mindslate_notes';
const FOLDERS_KEY = 'mindslate_folders';

export const getNotes = (): Note[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(NOTES_KEY);
  return stored ? JSON.parse(stored) : [];
};

export const saveNote = (note: Note) => {
  const notes = getNotes();
  const index = notes.findIndex(n => n.id === note.id);
  if (index >= 0) {
    notes[index] = { ...note, updatedAt: Date.now() };
  } else {
    notes.push({ ...note, updatedAt: Date.now() });
  }
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const deleteNote = (id: string) => {
  const notes = getNotes().filter(n => n.id !== id);
  localStorage.setItem(NOTES_KEY, JSON.stringify(notes));
};

export const getFolders = (): Folder[] => {
  if (typeof window === 'undefined') return [];
  const stored = localStorage.getItem(FOLDERS_KEY);
  return stored ? JSON.parse(stored) : [{ id: 'default', name: 'General' }];
};

export const saveFolder = (folder: Folder) => {
  const folders = getFolders();
  folders.push(folder);
  localStorage.setItem(FOLDERS_KEY, JSON.stringify(folders));
};
