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
import { Copy, RefreshCw } from "lucide-react";
import { useState } from "react";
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

function generatePairingCode(): string {
  const hex = () =>
    Math.floor(Math.random() * 0x10000)
      .toString(16)
      .padStart(4, "0");
  return `dev-${hex()}${hex()}-${hex()}-${hex()}-${hex()}-${hex()}${hex()}${hex()}`.toUpperCase();
}

interface AddDeviceModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddDeviceModal({ open, onOpenChange }: AddDeviceModalProps) {
  const setDevices = useDeviceStore((s) => s.setDevices);
  const devices = useDeviceStore((s) => s.devices);

  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [pairingCode, setPairingCode] = useState(() => generatePairingCode());
  const [isSubmitting, setIsSubmitting] = useState(false);

  function regenerate() {
    setPairingCode(generatePairingCode());
  }

  function copyCode() {
    navigator.clipboard.writeText(pairingCode);
    toast.success("Pairing code copied!");
  }

  async function handleAdd() {
    if (!name.trim() || !location) return;
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 400));

    const newDevice: Device = {
      id: pairingCode.toLowerCase(),
      name: name.trim(),
      location,
      status: "safe",
      valveStatus: "open",
      ppmLevel: 0,
      batteryLevel: 100,
      signalStrength: 0,
      lastSeen: Date.now(),
      isOnline: false,
    };

    setDevices([...devices, newDevice]);
    toast.success(`"${newDevice.name}" added. Waiting for device pairing…`);
    setIsSubmitting(false);
    onOpenChange(false);
    setName("");
    setLocation("");
    setPairingCode(generatePairingCode());
  }

  function handleClose() {
    onOpenChange(false);
    setName("");
    setLocation("");
    setPairingCode(generatePairingCode());
  }

  const valid = name.trim().length > 0 && location.length > 0;

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent
        data-ocid="add-device-modal"
        className="sm:max-w-md bg-card border-border"
      >
        <DialogHeader>
          <DialogTitle className="font-display text-lg">
            Add New Device
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm">
            Configure your LPG sensor and retrieve its pairing code.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label htmlFor="device-name" className="text-sm font-medium">
              Device Name
            </Label>
            <Input
              id="device-name"
              data-ocid="add-device-name-input"
              placeholder="e.g. Kitchen Sensor"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="bg-background border-input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="device-location" className="text-sm font-medium">
              Room / Location
            </Label>
            <Select value={location} onValueChange={setLocation}>
              <SelectTrigger
                id="device-location"
                data-ocid="add-device-location-select"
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

          {/* Pairing code */}
          <div className="space-y-2">
            <Label className="text-sm font-medium">Pairing Code</Label>
            <div className="rounded-md border border-border bg-muted/30 px-3 py-3">
              <p className="text-[9px] font-semibold uppercase tracking-widest text-muted-foreground mb-1.5">
                Enter this code on your device
              </p>
              <code className="font-mono text-xs text-primary tracking-wide break-all leading-relaxed">
                {pairingCode}
              </code>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs h-8"
                onClick={copyCode}
                type="button"
              >
                <Copy size={12} />
                Copy
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="gap-1.5 text-xs h-8"
                onClick={regenerate}
                type="button"
              >
                <RefreshCw size={12} />
                Regenerate
              </Button>
            </div>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            variant="outline"
            onClick={handleClose}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
          <Button
            data-ocid="add-device-submit-btn"
            onClick={handleAdd}
            disabled={!valid || isSubmitting}
          >
            {isSubmitting ? "Adding…" : "Add Device"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
