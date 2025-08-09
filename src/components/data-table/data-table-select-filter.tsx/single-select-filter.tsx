import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import { Drawer, DrawerContent, DrawerTrigger } from "@/components/ui/drawer";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Separator } from "@/components/ui/separator";
import { useMediaQuery } from "@/hook/use-media-query";
import { cn } from "@/lib/utils";
import { CirclePlus, CircleX } from "lucide-react";
import React, { ComponentType, SVGProps } from "react";
import { Options } from ".";

export type MetaPropsOptions = {
  icon?: ComponentType<SVGProps<SVGSVGElement>>;
  label: string;
  options: Options[];
  palcehoder?: string;
};

export type SingleSelectFilterProps = {
  options?: MetaPropsOptions;
  selected?: Options | null;
  onChange?: (value: string | undefined) => void;
};

export default function SingleSelectFilter({
  options,
  selected,
  onChange,
}: SingleSelectFilterProps) {
  const [open, setOpen] = React.useState(false);
  const isDesktop = useMediaQuery("(min-width: 768px)");
  const Icon = options?.icon;

  const handleSelect = (value: string) => {
    onChange?.(value);
    setOpen(false);
  };

  const StatusList = () => {
    return (
      <Command>
        <CommandInput placeholder={options?.palcehoder} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup>
            {options?.options?.map((status) => {
              const Icon = status?.icon;
              return (
                <CommandItem
                  key={status?.value}
                  value={status?.value}
                  onSelect={handleSelect}
                  className="flex items-center gap-2 cursor-pointer"
                >
                  {Icon && <Icon className="w-4 h-4 text-muted-foreground" />}
                  {status.label}
                </CommandItem>
              );
            })}
            {selected && (
              <>
                <CommandSeparator />
                <CommandGroup>
                  <CommandItem
                    onSelect={() => {
                      onChange?.(undefined);
                    }}
                    className="justify-center text-center cursor-pointer"
                  >
                    Clear filters
                  </CommandItem>
                </CommandGroup>
              </>
            )}
          </CommandGroup>
        </CommandList>
      </Command>
    );
  };

  if (isDesktop) {
    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "border-dashed border-gray-300 gap-0 cursor-pointer",
              selected ? "[&_svg]:!size-4" : "[&_svg]:!size-3.5"
            )}
          >
            {Icon ? (
              selected ? (
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation();
                    onChange?.(undefined);
                  }}
                >
                  <CircleX className="rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring mr-1.5" />
                </div>
              ) : (
                <Icon className="mr-1" />
              )
            ) : (
              <CirclePlus className="mr-1" />
            )}
            <span className="text-sm mr-2">{options?.label}</span>
            {selected && (
              <div className="flex h-5 items-center space-x-2 text-sm">
                <Separator orientation="vertical" />
                <Badge variant="secondary" className="rounded font-normal">
                  {selected?.label}
                </Badge>
              </div>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-[200px] p-0" align="start">
          <StatusList />
        </PopoverContent>
      </Popover>
    );
  }

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <Button
          variant="outline"
          className={cn(
            "border-dashed border-gray-300 gap-0 cursor-pointer",
            selected ? "[&_svg]:!size-4" : "[&_svg]:!size-3.5"
          )}
        >
          {Icon ? (
            selected ? (
              <div
                role="button"
                tabIndex={0}
                onClick={(e) => {
                  e.stopPropagation();
                  onChange?.(undefined);
                }}
              >
                <CircleX className="rounded-sm opacity-70 transition-opacity hover:opacity-100 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring mr-1.5" />
              </div>
            ) : (
              <Icon className="mr-1" />
            )
          ) : (
            <CirclePlus className="mr-1" />
          )}
          <span className="text-sm mr-2">{options?.label}</span>
          {selected && (
            <div className="flex h-5 items-center space-x-2 text-sm">
              <Separator orientation="vertical" />
              <Badge variant="secondary" className="rounded font-normal">
                {selected?.label}
              </Badge>
            </div>
          )}
        </Button>
      </DrawerTrigger>
      <DrawerContent>
        <div className="mt-4 border-t">
          <StatusList />
        </div>
      </DrawerContent>
    </Drawer>
  );
}
