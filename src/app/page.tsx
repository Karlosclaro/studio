
"use client"

import React, { useEffect, useState } from 'react';
import { Note } from '@/types/note';
import { getNotes } from '@/lib/store';
import { BulSidebar } from '@/components/BulSidebar';
import { SidebarInset } from '@/components/ui/sidebar';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText, Plus, Clock, Tag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Logo } from '@/components/Logo';

export default function Home() {
  const [notes, setNotes] = useState<Note[]>([]);
  const router = useRouter();

  useEffect(() => {
    setNotes(getNotes());
  }, []);

  const handleCreateNote = () => {
    const newId = Math.random().toString(36).substring(7);
    router.push(`/note/${newId}`);
  };

  return (
    <div className="flex w-full">
      <BulSidebar />
      <SidebarInset className="bg-background">
        <div className="p-8 max-w-6xl mx-auto w-full">
          <header className="flex justify-between items-end mb-10">
            <div className="flex items-start gap-4">
              <Logo size={48} className="mt-1 shadow-lg rounded-xl" />
              <div>
                <h1 className="text-4xl font-extrabold tracking-tight text-foreground mb-1">MinhasNotas</h1>
                <p className="text-muted-foreground">Bem-vindo de volta ao seu espaço de ideias.</p>
              </div>
            </div>
            <Button onClick={handleCreateNote} className="rounded-full h-12 px-6 bg-primary shadow-lg hover:shadow-xl transition-all">
              <Plus className="w-5 h-5 mr-2" /> Criar Nova
            </Button>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.length === 0 ? (
              <div className="col-span-full py-32 text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-secondary mb-6">
                  <FileText className="w-10 h-10 text-primary" />
                </div>
                <h2 className="text-2xl font-bold mb-2">Nenhuma nota ainda</h2>
                <p className="text-muted-foreground mb-8">Comece sua jornada criando sua primeira nota criativa.</p>
                <Button variant="outline" onClick={handleCreateNote}>
                  Vamos começar
                </Button>
              </div>
            ) : (
              notes.map((note) => (
                <Link key={note.id} href={`/note/${note.id}`}>
                  <Card className="h-full hover:border-primary/50 transition-colors cursor-pointer group shadow-sm hover:shadow-md">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <CardTitle className="text-xl group-hover:text-primary transition-colors truncate">
                          {note.title || 'Sem título'}
                        </CardTitle>
                        <FileText className="w-4 h-4 text-muted-foreground" />
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-col gap-3">
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {note.blocks.find(b => b.type === 'text')?.content || 'Sem conteúdo de texto...'}
                        </p>
                        <div className="flex items-center gap-4 mt-auto pt-4 border-t border-muted">
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Clock className="w-3 h-3 mr-1" />
                            {new Date(note.updatedAt).toLocaleDateString()}
                          </div>
                          <div className="flex items-center text-xs text-muted-foreground">
                            <Tag className="w-3 h-3 mr-1" />
                            {note.tags?.length || 0} tags
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))
            )}
          </div>
        </div>
      </SidebarInset>
    </div>
  );
}
