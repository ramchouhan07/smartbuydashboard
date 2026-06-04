import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "../../collapsible";
import { Button } from "../../button";
import { ChevronRightIcon, FolderIcon } from "lucide-react";
import { SidebarMenuSub, SidebarMenuSubButton, SidebarMenuSubItem } from "../../sidebar";
import { Link } from "react-router-dom";

export default function NavMain({ navItems }) {
  return (
    <Collapsible key={navItems[0].name} defaultOpen={true}>
      <CollapsibleTrigger asChild>
        <Button
          size="sm"
          className="group w-full justify-start "
        >
          <ChevronRightIcon className="transition-transform group-data-[state=open]:rotate-90" />
          <FolderIcon />
          {navItems[0].name}
        </Button>
      </CollapsibleTrigger>

      <CollapsibleContent>
        <SidebarMenuSub>
          {navItems[0]?.item?.map((child, index) => (
            <SidebarMenuSubItem key={index}>
              <SidebarMenuSubButton asChild>
                <Link to={child.url} className="flex items-center gap-2">
                  {child.icon && <child.icon size={16} />}
                  <span>{child.title}</span>
                </Link>
              </SidebarMenuSubButton>
            </SidebarMenuSubItem>
          ))} 
        </SidebarMenuSub>
      </CollapsibleContent>
    </Collapsible>
  );
}