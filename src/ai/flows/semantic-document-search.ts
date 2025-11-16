'use server';

/**
 * @fileOverview Semantic document search flow that uses an LLM to understand the intent and context of the query.
 *
 * - semanticDocumentSearch - A function that handles the semantic document search process.
 * - SemanticDocumentSearchInput - The input type for the semanticDocumentSearch function.
 * - SemanticDocumentSearchOutput - The return type for the semanticDocumentSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SemanticDocumentSearchInputSchema = z.object({
  query: z.string().describe('The search query in natural language.'),
  availableDocuments: z.array(z.string()).describe('The list of available document names to search through.'),
});
export type SemanticDocumentSearchInput = z.infer<typeof SemanticDocumentSearchInputSchema>;

const SemanticDocumentSearchOutputSchema = z.object({
  relevantDocuments: z.array(z.string()).describe('The list of document names that are relevant to the query.'),
});
export type SemanticDocumentSearchOutput = z.infer<typeof SemanticDocumentSearchOutputSchema>;

export async function semanticDocumentSearch(input: SemanticDocumentSearchInput): Promise<SemanticDocumentSearchOutput> {
  return semanticDocumentSearchFlow(input);
}

const prompt = ai.definePrompt({
  name: 'semanticDocumentSearchPrompt',
  input: {schema: SemanticDocumentSearchInputSchema},
  output: {schema: SemanticDocumentSearchOutputSchema},
  prompt: `You are an expert search assistant. Given a user query and a list of available documents,
you will determine which documents are most relevant to the query based on the intent and context.

User Query: {{{query}}}
Available Documents: {{#each availableDocuments}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}

Return ONLY the names of the documents that are relevant to the query.
{{#if availableDocuments.length}}
  Here are the documents that the user may be interested in:
  {{#each availableDocuments}}
  - {{{this}}}
  {{/each}}
{{else}}
  There are no relevant documents.
{{/if}}
`,
});

const semanticDocumentSearchFlow = ai.defineFlow(
  {
    name: 'semanticDocumentSearchFlow',
    inputSchema: SemanticDocumentSearchInputSchema,
    outputSchema: SemanticDocumentSearchOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
