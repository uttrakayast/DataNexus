'use server';

import { semanticDocumentSearch } from "@/ai/flows/semantic-document-search";
import { documents } from "@/lib/data";
import type { Document } from "@/lib/types";

export async function performSearch(query: string): Promise<Document[]> {
  if (!query) {
    return documents;
  }

  try {
    const availableDocuments = documents.map(doc => doc.name);
    const result = await semanticDocumentSearch({ query, availableDocuments });
    
    if (!result || !result.relevantDocuments) {
        return [];
    }
    
    const relevantDocs = documents.filter(doc => result.relevantDocuments.includes(doc.name));
    return relevantDocs;
  } catch (error) {
    console.error("Error performing semantic search:", error);
    // Fallback to simple text search
    return documents.filter(doc => doc.name.toLowerCase().includes(query.toLowerCase()));
  }
}
