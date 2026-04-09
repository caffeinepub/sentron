import { AddDeviceModal } from "@/components/devices/AddDeviceModal";
import { DeleteDeviceDialog } from "@/components/devices/DeleteDeviceDialog";
import { DeviceCard } from "@/components/devices/DeviceCard";
import { EditDeviceModal } from "@/components/devices/EditDeviceModal";
import { Button } from "@/components/ui/button";
import { useDeviceStore } from "@/store/devices";
import type { Device } from "@/types";
import { Plus, Radio } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

export default function DevicesPage() {
  const devices = useDeviceStore((s) => s.devices);

  const [showAdd, setShowAdd] = useState(false);
  const [editDevice, setEditDevice] = useState<Device | null>(null);
  const [deleteDevice, setDeleteDevice] = useState<Device | null>(null);

  const onlineCount = devices.filter((d) => d.isOnline).length;

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground tracking-tight">
            Devices
          </h1>
          <p className="text-sm text-muted-foreground mt-0.5">
            {devices.length === 0
              ? "No devices paired yet"
              : `${devices.length} device${devices.length !== 1 ? "s" : ""} · ${onlineCount} online`}
          </p>
        </div>
        <Button
          data-ocid="add-device-open-btn"
          onClick={() => setShowAdd(true)}
          className="gap-2 shrink-0"
        >
          <Plus size={16} />
          Add Device
        </Button>
      </div>

      {/* Device grid */}
      {devices.length === 0 ? (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          data-ocid="devices-empty-state"
          className="flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/40 py-20 gap-4 text-center"
        >
          <div className="rounded-full bg-muted/40 p-4">
            <Radio size={28} className="text-muted-foreground" />
          </div>
          <div>
            <p className="font-display font-semibold text-foreground">
              No devices paired
            </p>
            <p className="text-sm text-muted-foreground mt-1 max-w-xs">
              Add your first Sentron LPG sensor to start monitoring gas levels
              in real time.
            </p>
          </div>
          <Button
            data-ocid="add-device-empty-cta"
            onClick={() => setShowAdd(true)}
            className="gap-2 mt-2"
          >
            <Plus size={15} />
            Pair Your First Device
          </Button>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {devices.map((device, i) => (
            <motion.div
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
            >
              <DeviceCard
                device={device}
                onEdit={(d) => setEditDevice(d)}
                onDelete={(d) => setDeleteDevice(d)}
              />
            </motion.div>
          ))}
        </div>
      )}

      {/* Modals */}
      <AddDeviceModal open={showAdd} onOpenChange={setShowAdd} />
      <EditDeviceModal
        device={editDevice}
        open={editDevice !== null}
        onOpenChange={(open) => {
          if (!open) setEditDevice(null);
        }}
      />
      <DeleteDeviceDialog
        device={deleteDevice}
        open={deleteDevice !== null}
        onOpenChange={(open) => {
          if (!open) setDeleteDevice(null);
        }}
      />
    </div>
  );
}
