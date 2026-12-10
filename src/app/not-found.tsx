import { DotField404, NotFoundTerminal } from "@/components/DotField404";

export default function NotFound() {
  return (
    <main className="nf-page">
      <div className="nf-canvas-wrap">
        <DotField404 />
      </div>
      <NotFoundTerminal />
    </main>
  );
}
