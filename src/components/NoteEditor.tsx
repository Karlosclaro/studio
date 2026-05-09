
"use client"

import React, { useState, useEffect } from 'react';
import { Note, NoteBlock, BlockType } from '@/types/note';
import { saveNote, deleteNote } from '@/lib/store';
import { DrawingCanvas } from './DrawingCanvas';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { 
  Type, 
  PenTool, 
  Image as ImageIcon, 
  Sparkles, 
  Save, 
  Trash2, 
  ChevronLeft,
  Loader2
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { summarizeNote } from '@/ai/flows/note-summarization';

interface NoteEditorProps {
  initialNote: Note;
}

export function NoteEditor({ initialNote }: NoteEditorProps) {
  const [note, setNote] = useState<Note>(initialNote);
  const [summarizing, setSummarizing] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleTitleChange = (title: string) => {
    setNote(prev => ({ ...prev, title }));
  };

  const addBlock = (type: BlockType) => {
    const newBlock: NoteBlock = {
      id: Math.random().toString(36).substring(7),
      type,
      content: ''
    };
    setNote(prev => ({ ...prev, blocks: [...prev.blocks, newBlock] }));
  };

  const updateBlock = (id: string, content: string) => {
    setNote(prev => ({
      ...prev,
      blocks: prev.blocks.map(b => b.id === id ? { ...b, content } : b)
    }));
  };

  const removeBlock = (id: string) => {
    setNote(prev => ({
      ...prev,
      blocks: prev.blocks.filter(b => b.id !== id)
    }));
  };

  const handleSave = () => {
    saveNote(note);
    toast({ title: 'Salvo', description: 'Sua nota foi salva com sucesso.' });
  };

  const handleDelete = () => {
    deleteNote(note.id);
    router.push('/');
    toast({ title: 'Excluída', description: 'A nota foi removida.' });
  };

  const handleSummarize = async () => {
    const textContent = note.blocks
      .filter(b => b.type === 'text')
      .map(b => b.content)
      .join('\n');
    
    if (!textContent.trim()) {
      toast({ title: 'Erro', description: 'Adicione algum texto primeiro para resumir.' });
      return;
    }

    setSummarizing(true);
    try {
      const result = await summarizeNote({ text: textContent });
      const summaryBlock: NoteBlock = {
        id: Math.random().toString(36).substring(7),
        type: 'text',
        content: `**Resumo da IA:** ${result.summary}`
      };
      setNote(prev => ({ ...prev, blocks: [...prev.blocks, summaryBlock] }));
    } catch (err) {
      toast({ title: 'Erro de IA', description: 'Falha ao gerar o resumo.' });
    } finally {
      setSummarizing(false);
    }
  };

  const handlePasteImage = async (e: React.ClipboardEvent) => {
    const items = e.clipboardData.items;
    for (const item of Array.from(items)) {
      if (item.type.indexOf('image') !== -1) {
        const file = item.getAsFile();
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            const base64 = event.target?.result as string;
            const newBlock: NoteBlock = {
              id: Math.random().toString(36).substring(7),
              type: 'image',
              content: base64
            };
            setNote(prev => ({ ...prev, blocks: [...prev.blocks, newBlock] }));
          };
          reader.readAsDataURL(file);
        }
      }
    }
  };

  return (
    <div className="flex flex-col h-full bg-background">
      {/* Barra de Ferramentas */}
      <header className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-md border-b">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.push('/')}>
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Input 
            value={note.title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Nota Sem Título"
            className="text-xl font-bold border-none shadow-none focus-visible:ring-0 bg-transparent w-full md:w-[400px]"
          />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleSummarize} disabled={summarizing}>
            {summarizing ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Sparkles className="w-4 h-4 mr-2 text-accent-foreground" />}
            Resumir
          </Button>
          <Button variant="default" size="sm" onClick={handleSave} className="bg-primary hover:bg-primary/90">
            <Save className="w-4 h-4 mr-2" /> Salvar
          </Button>
          <Button variant="ghost" size="icon" onClick={handleDelete} className="text-destructive hover:bg-destructive/10">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </header>

      {/* Conteúdo do Editor */}
      <main 
        className="flex-1 overflow-y-auto px-6 py-10 max-w-4xl mx-auto w-full"
        onPaste={handlePasteImage}
      >
        <div className="space-y-6">
          {note.blocks.map((block) => (
            <div key={block.id} className="group relative">
              <div className="absolute -left-12 top-0 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="icon" onClick={() => removeBlock(block.id)} className="text-destructive h-8 w-8">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>

              {block.type === 'text' && (
                <Textarea
                  value={block.content}
                  onChange={(e) => updateBlock(block.id, e.target.value)}
                  placeholder="Digite algo..."
                  className="min-h-[100px] border-none shadow-none focus-visible:ring-0 text-lg resize-none p-0 bg-transparent"
                />
              )}

              {block.type === 'drawing' && (
                <DrawingCanvas
                  initialData={block.content}
                  onChange={(data) => updateBlock(block.id, data)}
                />
              )}

              {block.type === 'image' && (
                <div className="relative border rounded-lg overflow-hidden bg-white shadow-sm">
                  <img src={block.content} alt="Conteúdo da nota" className="w-full h-auto" />
                </div>
              )}
            </div>
          ))}

          {note.blocks.length === 0 && (
            <div className="text-center py-20 border-2 border-dashed rounded-xl border-muted">
              <p className="text-muted-foreground mb-4">Seu canvas está vazio</p>
              <div className="flex justify-center gap-4">
                <Button variant="outline" onClick={() => addBlock('text')}>
                  <Type className="w-4 h-4 mr-2" /> Adicionar Texto
                </Button>
                <Button variant="outline" onClick={() => addBlock('drawing')}>
                  <PenTool className="w-4 h-4 mr-2" /> Desenhar
                </Button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Menu Flutuante */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2 p-2 bg-white rounded-full shadow-lg border border-primary/20 animate-in slide-in-from-bottom-4">
        <Button variant="ghost" size="icon" onClick={() => addBlock('text')} title="Adicionar Texto">
          <Type className="w-5 h-5 text-primary" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => addBlock('drawing')} title="Desenhar">
          <PenTool className="w-5 h-5 text-primary" />
        </Button>
        <Button variant="ghost" size="icon" onClick={() => addBlock('image')} title="Inserir Imagem">
          <label className="cursor-pointer">
            <ImageIcon className="w-5 h-5 text-primary" />
            <input 
              type="file" 
              className="hidden" 
              accept="image/*"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = (ev) => {
                    const base64 = ev.target?.result as string;
                    const newBlock: NoteBlock = {
                      id: Math.random().toString(36).substring(7),
                      type: 'image',
                      content: base64
                    };
                    setNote(prev => ({ ...prev, blocks: [...prev.blocks, newBlock] }));
                  };
                  reader.readAsDataURL(file);
                }
              }} 
            />
          </label>
        </Button>
      </div>
    </div>
  );
}
