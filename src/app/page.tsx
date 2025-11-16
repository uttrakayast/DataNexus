'use client';

import { useState, useMemo, useTransition } from 'react';
import Header from '@/components/layout/header';
import { FilterPanel } from '@/components/documents/filter-panel';
import { DocumentCard } from '@/components/documents/document-card';
import { RecategorizeDialog } from '@/components/documents/recategorize-dialog';
import { DocumentListSkeleton } from '@/components/documents/document-list-skeleton';
import { documents as allDocumentsData } from '@/lib/data';
import type { Document, DocumentTopic, DocumentTeam } from '@/lib/types';
import { performSearch } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Frown, Briefcase } from 'lucide-react';
import { SidebarProvider, Sidebar, SidebarContent, SidebarInset } from '@/components/ui/sidebar';

type Filters = {
  topics: DocumentTopic[];
  teams: DocumentTeam[];
  projects: string[];
};

export default function Home() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();

  const [allDocuments, setAllDocuments] = useState<Document[]>(allDocumentsData);
  const [searchResultDocuments, setSearchResultDocuments] = useState<Document[]>(allDocumentsData);
  
  const [filters, setFilters] = useState<Filters>({ topics: [], teams: [], projects: [] });

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedDocument, setSelectedDocument] = useState<Document | null>(null);

  const availableTopics = useMemo(() => [...new Set(allDocumentsData.map(d => d.topic))], []);
  const availableTeams = useMemo(() => [...new Set(allDocumentsData.map(d => d.team))], []);
  const availableProjects = useMemo(() => [...new Set(allDocumentsData.map(d => d.project))], []);


  const finalFilteredDocuments = useMemo(() => {
    let filtered = searchResultDocuments;

    if (filters.topics.length > 0) {
      filtered = filtered.filter(doc => filters.topics.includes(doc.topic));
    }
    if (filters.teams.length > 0) {
      filtered = filtered.filter(doc => filters.teams.includes(doc.team));
    }
    if (filters.projects.length > 0) {
      filtered = filtered.filter(doc => filters.projects.includes(doc.project));
    }
    return filtered;
  }, [filters, searchResultDocuments]);


  const handleFilterChange = (filterType: keyof Filters, value: string, checked: boolean) => {
    setFilters(prev => {
      const currentFilter = prev[filterType] as string[];
      const newFilter = checked ? [...currentFilter, value] : currentFilter.filter(item => item !== value);
      return { ...prev, [filterType]: newFilter };
    });
  };

  const handleSearch = (query: string) => {
    startTransition(async () => {
      const results = await performSearch(query);
      setSearchResultDocuments(results);
    });
  };

  const handleRecategorizeClick = (doc: Document) => {
    setSelectedDocument(doc);
    setDialogOpen(true);
  };

  const handleSaveRecategorization = (documentId: string, newTopic: DocumentTopic) => {
    const updateDocs = (docs: Document[]) => docs.map(doc =>
        doc.id === documentId ? { ...doc, topic: newTopic } : doc
      );
    
    setAllDocuments(updateDocs);
    setSearchResultDocuments(updateDocs);
    
    toast({
      title: "Document Recategorized",
      description: `"${selectedDocument?.name}" has been moved to ${newTopic}.`,
    });
  };

  const sidebarContent = (
    <FilterPanel
      topics={availableTopics}
      teams={availableTeams}
      projects={availableProjects}
      selectedFilters={filters}
      onFilterChange={handleFilterChange}
    />
  );
  
  return (
    <SidebarProvider>
        <Sidebar variant="sidebar" collapsible="icon">
            <div className="flex h-16 items-center border-b px-4">
                <a href="#" className="flex items-center gap-2 text-lg font-semibold md:text-base">
                    <Briefcase className="h-6 w-6 text-primary" />
                    <span className="font-headline group-data-[collapsible=icon]:hidden">DataNexus</span>
                </a>
            </div>
            <SidebarContent>
                <div className="p-2">
                    {sidebarContent}
                </div>
            </SidebarContent>
        </Sidebar>
        <SidebarInset>
            <Header onSearch={handleSearch} />
            <main className="flex-1 p-4 md:p-6">
            {isPending ? (
                <DocumentListSkeleton />
            ) : finalFilteredDocuments.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {finalFilteredDocuments.map(doc => (
                    <DocumentCard key={doc.id} document={doc} onRecategorize={handleRecategorizeClick} />
                ))}
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center text-center py-20 rounded-lg border-2 border-dashed bg-card">
                <Frown className="w-16 h-16 text-muted-foreground mb-4" />
                <h2 className="text-2xl font-semibold">No Documents Found</h2>
                <p className="text-muted-foreground mt-2">Try adjusting your search or filters.</p>
                </div>
            )}
            </main>
            <RecategorizeDialog
            isOpen={dialogOpen}
            onOpenChange={setDialogOpen}
            document={selectedDocument}
            onSave={handleSaveRecategorization}
            topics={availableTopics}
            />
        </SidebarInset>
    </SidebarProvider>
  );
}
