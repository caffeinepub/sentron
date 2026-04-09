import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import { useEffect, useState } from "react";
import { toast } from "sonner";

const ROOM_OPTIONS = [
  "Kitchen",
  "Living Room",
  "Bedroom",
  "Bathroom",
  "Garage",
  "Basement",
  "Laundry Room",
  "Utility Room",
  "Other",
];

interface EditDeviceModalProps {
  device: Device | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function EditDeviceModal({
  device,
  open,
  onOpenChange,
}: EditDeviceModalProps) {
  const updateDevice = useDeviceStore((s) => s.updateDevice);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (device) {
      setName(device.name);
      setLocation(device.location);
    }
  }, [device]);

  async function handleSave() {
    if (!device || !name.trim() || !location) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));
    updateDevice(device.id, { name: name.trim(), location });
    toast.success("Device updated successfully.");
    setIsSubmitting(false);
    onOpenChange(false);
  }

  const valid = name.trim().length > 0 && location.length > 0;
  const isDirty = device
    ? name.trim() !== device.name || location !== device.location
    : false;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        data-ocid="edit-device-modal"
        className="sm:max-w-md bg-card border-border"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            Edit Device
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Update the name or location of your sensor device.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="edit-device-name" className="text-sm font-medium">
              Device Name
            </Label>
            <Input
              id="edit-device-name"
              data-ocid="edit-device-name-input"
              placeholder="e.g. Kitchen Sensor"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-input"
            />
          </div>

          <div className="space-y-2">
            <Label
              htmlFor="edit-device-location"
              className="text-sm font-medium"
            >
              Room / Location
            </Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger
                id="edit-device-location"
                data-ocid="edit-device-location-select"
                className="bg-background border-input"
              >
                <SelectValue placeholder="Select a room…" />
              </SelectTrigger>
              <SelectContent>
                {ROOM_OPTIONS.map((room) => (
                  <SelectItem key={room} value={room}>
                    {room}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Pairing code (read-only) */}
          {device && (
            <div className="space-y-1.5">
              <Label className="text-sm font-medium text-muted-foreground">
                Pairing Code
              </Label>
              <div className="rounded-md border border-border/60 bg-muted/20 px-3 py-2">
                <code className="font-mono text-[11px] text-muted-foreground tracking-wide break-all">
                  {device.id.toUpperCase()}
                </code>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            data-ocid="edit-device-save-btn"
            onClick={handleSave}
            disabled={!valid || !isDirty || isSubmitting}
          >
            {isSubmitting ? "Saving…" : "Save Changes"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
