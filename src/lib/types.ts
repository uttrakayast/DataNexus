export type DocumentType = 'Document' | 'Presentation' | 'Spreadsheet' | 'Image';
export type DocumentTopic = 'Marketing' | 'Finance' | 'Engineering' | 'HR' | 'Legal';
export type DocumentTeam = 'Product' | 'Sales' | 'Design' | 'Core Infra' | 'HR';

export interface Document {
  id: string;
  name: string;
  type: DocumentType;
  topic: DocumentTopic;
  project: string;
  team: DocumentTeam;
  url: string;
  createdAt: string;
  image: string;
}
