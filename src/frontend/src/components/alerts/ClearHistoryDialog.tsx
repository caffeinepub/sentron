import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface ClearHistoryDialogProps {
  onConfirm: () => void;
  disabled?: boolean;
}

export function ClearHistoryDialog({
  onConfirm,
  disabled,
}: ClearHistoryDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 gap-2"
          disabled={disabled}
          data-ocid="clear-history-trigger"
        >
          <Trash2 className="w-4 h-4" />
          <span className="hidden sm:inline">Clear History</span>
        </Button>
      </AlertDialogTrigger>

      <AlertDialogContent className="bg-card border-border max-w-sm">
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-foreground">
            Clear Alert History?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground">
            This will permanently delete all resolved alerts from your history.
            Active alerts will remain. This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel
            className="bg-muted text-foreground border-border hover:bg-muted/70"
            data-ocid="clear-history-cancel"
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={onConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            data-ocid="clear-history-confirm"
          >
            Clear History
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
