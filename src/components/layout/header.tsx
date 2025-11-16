'use client';

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/componentsui/button";
import { Input } from "@/components/ui/input";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Search } from "lucide-react";
import type { FC } from "react";

interface HeaderProps {
  onSearch: (query: string) => void;
}

const Header: FC<HeaderProps> = ({ onSearch }) => {
  const avatarImage = PlaceHolderImages.find(img => img.id === 'user-avatar');

  return (
    <header className="flex h-16 items-center gap-4 border-b bg-card px-4 md:px-6 sticky top-0 z-30">
        <div className="md:hidden">
            <SidebarTrigger />
        </div>
      <div className="flex w-full items-center gap-4">
        <form className="ml-auto flex-1 sm:flex-initial" onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            const query = formData.get('search') as string;
            onSearch(query);
        }}>
          <div className="relative">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              name="search"
              placeholder="Search documents..."
              className="pl-8 sm:w-[300px] md:w-[200px] lg:w-[300px] bg-background"
            />
          </div>
        </form>
        <Avatar className="hidden sm:flex">
          {avatarImage && <AvatarImage src={avatarImage.imageUrl} alt="User Avatar" />}
          <AvatarFallback>U</AvatarFallback>
        </Avatar>
      </div>
    </header>
  );
};

export default Header;
