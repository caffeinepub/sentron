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
import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import { toast } from "sonner";

interface DeleteDeviceDialogProps {
  device: Device | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function DeleteDeviceDialog({
  device,
  open,
  onOpenChange,
}: DeleteDeviceDialogProps) {
  const setDevices = useDeviceStore((s) => s.setDevices);
  const devices = useDeviceStore((s) => s.devices);

  function handleConfirm() {
    if (!device) return;
    setDevices(devices.filter((d) => d.id !== device.id));
    toast.success(`"${device.name}" removed.`);
    onOpenChange(false);
  }

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent
        data-ocid="delete-device-dialog"
        className="bg-card border-border sm:max-w-sm"
      >
        <AlertDialogHeader>
          <AlertDialogTitle className="font-display text-base text-destructive">
            Remove Device
          </AlertDialogTitle>
          <AlertDialogDescription className="text-muted-foreground text-sm">
            Are you sure you want to remove{" "}
            <span className="font-semibold text-foreground">
              {device?.name}
            </span>
            ? All associated sensor data will be unpaired. This action cannot be
            undone.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel data-ocid="delete-device-cancel-btn">
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            data-ocid="delete-device-confirm-btn"
            onClick={handleConfirm}
            className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
          >
            Remove
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
