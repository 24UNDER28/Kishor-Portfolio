import DesktopShell from "@/app/DesktopShell";

export default function NotFound() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>404 — Not found</h1>
        <p>The requested file does not exist on this disk.</p>
      </div>
    </>
  );
}
