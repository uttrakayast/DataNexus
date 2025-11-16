import { FileCode2, FileImage, FileText, Folder, Presentation, Users, Tag, type LucideIcon } from 'lucide-react';
import type { DocumentType } from '@/lib/types';

export const DocumentTypeIcons: Record<DocumentType, LucideIcon> = {
  Document: FileText,
  Presentation: Presentation,
  Spreadsheet: FileCode2,
  Image: FileImage,
};

export const CategoryIcons = {
  Topic: Tag,
  Project: Folder,
  Team: Users,
};
