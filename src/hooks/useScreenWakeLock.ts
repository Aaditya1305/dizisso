import { useEffect } from "react";
import type { Room } from "../network/room";

export function useScreenWakeLock(room: Room | null) {
  useEffect(() => {
    if (!room || !navigator.wakeLock) return;

    let lock: WakeLockSentinel | undefined;
    let pending = false;
    let closed = false;
    const requestWake = async () => {
      if (
        document.visibilityState !== "visible" ||
        pending ||
        (lock && !lock.released)
      )
        return;
      pending = true;
      try {
        const acquired = await navigator.wakeLock.request("screen");
        if (closed || document.visibilityState !== "visible") {
          await acquired.release();
        } else {
          lock = acquired;
        }
      } catch {
        /* Recurso opcional; sem bloquear a partida. */
      } finally {
        pending = false;
      }
    };

    void requestWake();
    document.addEventListener("visibilitychange", requestWake);
    return () => {
      closed = true;
      document.removeEventListener("visibilitychange", requestWake);
      if (lock && !lock.released) void lock.release().catch(() => {});
    };
  }, [room]);
}
