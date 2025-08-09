import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import axiosInstance from "@/utils/axios";
import revalidate from "@/utils/revalidate";
import { DotsHorizontalIcon } from "@radix-ui/react-icons";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "../ui/button";

interface ActionType {
  label: string;
  url: string;
  status?: boolean;
  isDownload?: boolean;
}

interface DataTableRowActionProps {
  id: number;
  deleteUrl: string;
  pathRevalidate: string;
  actions: ActionType[];
  isDelete?: boolean;
}

export default function DataTableRowAction({
  id,
  deleteUrl,
  pathRevalidate,
  actions,
  isDelete = true,
}: DataTableRowActionProps) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);

  const onDelete = async () => {
    try {
      setLoading(true);
      const response = await axiosInstance.delete(`${deleteUrl}/${id}`);
      if (response?.status === 200) {
        setLoading(false);
        await revalidate(pathRevalidate, "page");
      }
    } catch (error) {
      console.log("Error While Deleting the Product", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            className="flex h-8 w-8 p-0 data-[state=open]:bg-muted cursor-pointer"
          >
            <DotsHorizontalIcon className="h-4 w-4" />
            <span className="sr-only">Open menu</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[160px]">
          {actions?.length > 0 &&
            actions?.map((item, index) => (
              <DropdownMenuItem
                disabled={item?.status}
                key={index}
                onClick={() => router.push(item?.url)}
                className="font-medium cursor-pointer"
              >
                {item?.label}
              </DropdownMenuItem>
            ))}
          <DropdownMenuSeparator />
          {isDelete && (
            <DropdownMenuItem
              className="text-red-500 font-medium focus:text-red-500 cursor-pointer"
              onClick={() => setOpen(true)}
            >
              Delete
            </DropdownMenuItem>
          )}
        </DropdownMenuContent>
      </DropdownMenu>
      <AlertDialog open={open} onOpenChange={() => setOpen(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone this will permanently delete
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="cursor-pointer">
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              disabled={loading}
              onClick={() => onDelete()}
              className="bg-red-600 text-white hover:bg-red-500 cursor-pointer"
            >
              {loading && <Loader2 className="animate-spin" />}
              Continue
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
