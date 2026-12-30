"use client";

import type { OSWindowState } from "@/app/os/types";
import HomeWindow from "./HomeWindow";
import WorkWindow from "./WorkWindow";
import ProjectWindow from "./ProjectWindow";
import AboutWindow from "./AboutWindow";
import ServicesWindow from "./ServicesWindow";
import JournalWindow from "./JournalWindow";
import ArticleWindow from "./ArticleWindow";
import ContactWindow from "./ContactWindow";
import DesignSystemWindow from "./DesignSystemWindow";
import NotFoundWindow from "./NotFoundWindow";

export default function WindowContent({
  win,
  onOpenRoute,
}: {
  win: OSWindowState;
  onOpenRoute: (r: string) => void;
}) {
  switch (win.type) {
    case "home":
      return <HomeWindow onOpenRoute={onOpenRoute} />;
    case "work":
      return <WorkWindow onOpenRoute={onOpenRoute} />;
    case "project":
      return <ProjectWindow slug={win.slug} onOpenRoute={onOpenRoute} />;
    case "about":
      return <AboutWindow onOpenRoute={onOpenRoute} />;
    case "services":
      return <ServicesWindow />;
    case "journal":
      return <JournalWindow onOpenRoute={onOpenRoute} />;
    case "article":
      return <ArticleWindow slug={win.slug} />;
    case "contact":
      return <ContactWindow />;
    case "design":
      return <DesignSystemWindow />;
    case "404":
      return <NotFoundWindow onOpenRoute={onOpenRoute} />;
    default:
      return null;
  }
}
