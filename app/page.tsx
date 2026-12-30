import DesktopShell from "@/app/DesktopShell";
import { site } from "@/app/content/site";

export default function Home() {
  return (
    <>
      <DesktopShell />
      <div className="sr-only">
        <h1>{site.owner}</h1>
        <p>{site.tagline}</p>
        <p>
          {site.role} · {site.location} · {site.availability}
        </p>
        <p>{site.now}</p>
      </div>
    </>
  );
}
