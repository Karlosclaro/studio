
"use client"

import React, { useEffect, useState } from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarFooter,
  SidebarMenu, 
  SidebarMenuItem, 
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent
} from "@/components/ui/sidebar";
import { Plus, FileText, Folder, Search } from 'lucide-react';
import { Note, Folder as FolderType } from '@/types/note';
import { getNotes, getFolders } from '@/lib/store';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Input } from './ui/input';

export function BulSidebar() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [folders, setFolders] = useState<FolderType[]>([]);
  const [search, setSearch] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    setNotes(getNotes());
    setFolders(getFolders());
  }, [pathname]);

  const filteredNotes = notes.filter(n => n.title.toLowerCase().includes(search.toLowerCase()));

  const handleCreateNote = () => {
    const newId = Math.random().toString(36).substring(7);
    router.push(`/note/${newId}`);
  };

  return (
    <Sidebar className="border-r bg-sidebar">
      <SidebarHeader className="p-4 flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold shadow-sm transition-transform hover:scale-110 duration-200">B</div>
          <span className="text-xl font-bold tracking-tight">Bul</span>
        </div>
        <div className="relative">
          <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Busca rápida..." 
            className="pl-8 bg-background/50 border-sidebar-border focus-visible:ring-primary" 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton asChild isActive={pathname === '/'} className="font-medium">
                <Link href="/">
                  <FileText className="w-4 h-4" />
                  Todas as Notas
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={handleCreateNote} className="text-primary hover:bg-primary/10">
                <Plus className="w-4 h-4" />
                Nova Nota
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Recentes</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {filteredNotes.slice(0, 10).map((note) => (
                <SidebarMenuItem key={note.id}>
                  <SidebarMenuButton asChild isActive={pathname === `/note/${note.id}`}>
                    <Link href={`/note/${note.id}`}>
                      <FileText className="w-4 h-4 text-muted-foreground" />
                      <span className="truncate">{note.title || 'Sem título'}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
              {filteredNotes.length === 0 && (
                <div className="px-3 py-2 text-xs text-muted-foreground italic text-center">Nenhuma nota encontrada</div>
              )}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Espaços</SidebarGroupLabel>
          <SidebarMenu>
            {folders.map((folder) => (
              <SidebarMenuItem key={folder.id}>
                <SidebarMenuButton>
                  <Folder className="w-4 h-4" />
                  {folder.name}
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold animate-pulse group-hover:animate-none group-hover:scale-110 transition-transform duration-300">
            B
          </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-sm font-semibold truncate group-hover:text-primary transition-colors">Usuário Bul</span>
            <span className="text-xs text-muted-foreground truncate">Plano Gratuito</span>
          </div>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
