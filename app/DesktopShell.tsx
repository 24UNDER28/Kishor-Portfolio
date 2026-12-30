"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { OSProvider, useOS } from "@/app/os/store";
import { routeToWindow } from "@/app/os/routes";
import BootScreen from "@/app/components/os/BootScreen";
import CRTOverlay from "@/app/components/os/CRTOverlay";
import Desktop from "@/app/components/os/Desktop";
import Taskbar from "@/app/components/os/Taskbar";
import WindowFrame from "@/app/components/os/WindowFrame";
import WindowContent from "@/app/components/windows/WindowContent";

function ShellInner() {
  const { booted, theme, windows, focusedId, actions } = useOS();
  const pathname = usePathname();
  const router = useRouter();
  const screenRef = useRef<HTMLDivElement>(null);

  // URL drives which window is open (deep links + back button).
  useEffect(() => {
    const target = routeToWindow(pathname);
    if (target) actions.openWindow(target);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // The OS viewport is the SCREEN area (inside the monitor), not the window.
  useEffect(() => {
    const el = screenRef.current;
    if (!el) return;
    const measure = () => actions.setViewport(el.clientWidth, el.clientHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [actions]);

  function openRoute(route: string) {
    const t = routeToWindow(route);
    if (t) {
      const id = t.slug ? `${t.type}:${t.slug}` : t.type;
      if (windows.some((w) => w.id === id)) actions.focusWindow(id);
    }
    router.push(route);
  }

  function closeWin(id: string, route: string) {
    if (route === pathname) router.push("/");
    actions.closeWindow(id);
  }

  return (
    <div className="os-root" data-theme={theme}>
      <div className="monitor">
        <div className="monitor-casing">
          <div className="monitor-vents" aria-hidden />
          <div className="screen" ref={screenRef}>
            {booted ? (
              <div className="power-on" style={{ position: "absolute", inset: 0 }}>
                <Desktop onOpenIcon={openRoute}>
                  {windows.map((w) => (
                    <WindowFrame
                      key={w.id}
                      win={w}
                      focused={focusedId === w.id}
                      onClose={() => closeWin(w.id, w.route)}
                    >
                      <WindowContent win={w} onOpenRoute={openRoute} />
                    </WindowFrame>
                  ))}
                </Desktop>
                <Taskbar onOpenRoute={openRoute} />
              </div>
            ) : (
              <BootScreen />
            )}
            <CRTOverlay />
          </div>
          <div className="monitor-brand">
            NOSTALGIA-PC <span className="monitor-led" aria-hidden />
          </div>
        </div>
        <div className="monitor-neck" aria-hidden />
        <div className="monitor-base" aria-hidden />
      </div>
    </div>
  );
}

export default function DesktopShell() {
  return (
    <OSProvider>
      <ShellInner />
    </OSProvider>
  );
}
