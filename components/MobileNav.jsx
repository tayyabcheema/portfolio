import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { AlignJustify } from "lucide-react";

import Nav from "./Nav";
import Logo from "./Logo";
import Socials from "./Socials";

const MobileNav = () => {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label="Open menu"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <AlignJustify className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <div className="flex h-full flex-col items-center justify-between py-8">
          <div className="flex flex-col items-center gap-y-24">
            <Logo />
            <Nav
              containerStyles="flex flex-col items-center gap-y-6"
              linkStyles="relative font-mono text-base font-medium uppercase tracking-[0.18em] text-muted-foreground transition-colors hover:text-foreground"
            />
          </div>
          <Socials
            containerStyles="flex items-center gap-x-6"
            iconsStyles="text-lg text-muted-foreground hover:text-primary"
          />
        </div>
      </SheetContent>
    </Sheet>
  );
};

export default MobileNav;
