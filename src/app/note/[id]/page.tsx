"use client"

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Note } from '@/types/note';
import { getNotes } from '@/lib/store';
import { NoteEditor } from '@/components/NoteEditor';
import { MindSlateSidebar } from '@/components/MindSlateSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Loader2 } from 'lucide-react';

export default function NotePage() {
  const { id } = useParams();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      const notes = getNotes();
      const existingNote = notes.find(n => n.id === id);
      
      if (existingNote) {
        setNote(existingNote);
      } else {
        // Create a new blank note if it doesn't exist
        const newNote: Note = {
          id: id as string,
          title: '',
          blocks: [],
          updatedAt: Date.now(),
          tags: []
        };
        setNote(newNote);
      }
      setLoading(false);
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="flex w-full">
      <MindSlateSidebar />
      <SidebarInset>
        {note && <NoteEditor initialNote={note} />}
      </SidebarInset>
    </div>
  );
}
