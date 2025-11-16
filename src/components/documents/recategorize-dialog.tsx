'use client';

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Document, DocumentTopic } from "@/lib/types";
import { useState, useEffect } from "react";

interface RecategorizeDialogProps {
  document: Document | null;
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onSave: (documentId: string, newTopic: DocumentTopic) => void;
  topics: DocumentTopic[];
}

export function RecategorizeDialog({ document, isOpen, onOpenChange, onSave, topics }: RecategorizeDialogProps) {
  const [selectedTopic, setSelectedTopic] = useState<DocumentTopic | undefined>(document?.topic);

  useEffect(() => {
    if(document) {
      setSelectedTopic(document.topic);
    }
  }, [document])

  if (!document) return null;

  const handleSave = () => {
    if (selectedTopic && document) {
      onSave(document.id, selectedTopic);
      onOpenChange(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Recategorize Document</DialogTitle>
          <DialogDescription>
            Change the topic for "{document.name}".
          </DialogDescription>
        </DialogHeader>
        <div className="py-4">
          <Select
            value={selectedTopic}
            onValueChange={(value: DocumentTopic) => setSelectedTopic(value)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Select a new topic" />
            </SelectTrigger>
            <SelectContent>
              {topics.map(topic => (
                <SelectItem key={topic} value={topic}>{topic}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSave}>Save Changes</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
