'use client';

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import type { Document } from "@/lib/types";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { DocumentTypeIcons } from "@/components/icons";
import { formatDistanceToNow } from 'date-fns';
import { Button } from "@/components/ui/button";
import { ExternalLink, MoreVertical, Pencil, Tag, Users, Folder } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

interface DocumentCardProps {
  document: Document;
  onRecategorize: (document: Document) => void;
}

export function DocumentCard({ document, onRecategorize }: DocumentCardProps) {
  const placeholder = PlaceHolderImages.find(p => p.id === document.image);
  const Icon = DocumentTypeIcons[document.type];

  return (
    <Card className="overflow-hidden flex flex-col transition-all hover:shadow-lg rounded-xl">
      <CardHeader className="p-0">
        <div className="relative">
          <Image
            src={placeholder?.imageUrl || "https://picsum.photos/seed/placeholder/600/400"}
            alt={document.name}
            width={600}
            height={400}
            className="w-full h-48 object-cover"
            data-ai-hint={placeholder?.imageHint}
          />
          <Badge variant="secondary" className="absolute top-3 right-3 gap-1.5 pl-2">
            <Icon className="h-3.5 w-3.5" />
            {document.type}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-lg mb-2 line-clamp-2 font-semibold">{document.name}</CardTitle>
        <p className="text-xs text-muted-foreground">
          Last updated {formatDistanceToNow(new Date(document.createdAt), { addSuffix: true })}
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant="outline" className="gap-1.5 font-normal"><Tag className="h-3.5 w-3.5 text-muted-foreground" />{document.topic}</Badge>
            <Badge variant="outline" className="gap-1.5 font-normal"><Folder className="h-3.5 w-3.5 text-muted-foreground" />{document.project}</Badge>
            <Badge variant="outline" className="gap-1.5 font-normal"><Users className="h-3.5 w-3.5 text-muted-foreground" />{document.team}</Badge>
        </div>
      </CardContent>
      <CardFooter className="p-4 bg-muted/50 flex justify-between items-center">
        <Button asChild variant="link" className="p-0 h-auto text-primary">
            <Link href={document.url} target="_blank" rel="noopener noreferrer">
                View Original
                <ExternalLink className="ml-2 h-4 w-4" />
            </Link>
        </Button>

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="h-8 w-8">
                    <MoreVertical className="h-4 w-4" />
                    <span className="sr-only">Document options</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => onRecategorize(document)}>
                    <Pencil className="mr-2 h-4 w-4" />
                    <span>Recategorize</span>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </CardFooter>
    </Card>
  );
}
