'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import type { DocumentTopic, DocumentTeam } from "@/lib/types";
import { CategoryIcons } from "@/components/icons";

interface FilterPanelProps {
  topics: DocumentTopic[];
  teams: DocumentTeam[];
  projects: string[];
  selectedFilters: {
    topics: DocumentTopic[];
    teams: DocumentTeam[];
    projects: string[];
  };
  onFilterChange: (filterType: 'topics' | 'teams' | 'projects', value: string, checked: boolean) => void;
}

export function FilterPanel({ topics, teams, projects, selectedFilters, onFilterChange }: FilterPanelProps) {

  const renderFilterGroup = (title: 'Topics' | 'Teams' | 'Projects', items: string[], filterType: 'topics' | 'teams' | 'projects') => {
    const Icon = title === 'Topics' ? CategoryIcons.Topic : title === 'Teams' ? CategoryIcons.Team : CategoryIcons.Project;
    return (
      <AccordionItem value={filterType}>
        <AccordionTrigger className="text-base font-medium hover:no-underline">
          <div className="flex items-center gap-2">
            <Icon className="h-5 w-5 text-muted-foreground" />
            {title}
          </div>
        </AccordionTrigger>
        <AccordionContent>
          <div className="grid gap-4 pl-4 pt-2">
            {items.map(item => (
              <div key={item} className="flex items-center space-x-3">
                <Checkbox
                  id={`${filterType}-${item}`}
                  checked={(selectedFilters[filterType] as string[]).includes(item)}
                  onCheckedChange={(checked) => onFilterChange(filterType, item, !!checked)}
                />
                <Label htmlFor={`${filterType}-${item}`} className="font-normal text-sm cursor-pointer">
                  {item}
                </Label>
              </div>
            ))}
          </div>
        </AccordionContent>
      </AccordionItem>
    );
  };

  return (
    <div className="md:p-0">
        <Accordion type="multiple" defaultValue={['topics', 'teams', 'projects']} className="w-full">
            {renderFilterGroup('Topics', topics, 'topics')}
            {renderFilterGroup('Teams', teams, 'teams')}
            {renderFilterGroup('Projects', projects, 'projects')}
        </Accordion>
    </div>
  );
}
