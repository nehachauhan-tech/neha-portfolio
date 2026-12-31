import Image from "next/image";
import type { ReactNode } from "react";
import Portrait from "./portrait";
import OfficeEntrance from "./office-entrance";
import styles from "./office.module.css";

// The room uses a 1100 × 805 artboard. Each group has its own local coordinates.
// Move a parent to move everything on it, or edit the individual child layers.
type Box = [left: number, top: number, width: number, height: number];
type Size = [width: number, height: number];
const room: Size = [1100, 805];
const table: Size = [404, 254];
const shelf: Size = [345, 12];
const seat: Size = [665, 360];

// Approximate rendered widths of the large textures on phone and desktop.
const sizes: Record<string, string> = {
  room: "(max-width: 760px) 95vw, 67vw",
  rug: "(max-width: 760px) 71vw, 50vw",
  seat: "(max-width: 760px) 56vw, 40vw",
  desk: "(max-width: 760px) 35vw, 25vw",
  window: "(max-width: 760px) 22vw, 15vw",
  plant: "(max-width: 760px) 20vw, 14vw",
};

function Layer({ name, box, parent = room, src, children }: {
  name: string;
  box: Box;
  parent?: Size;
  src?: string;
  children?: ReactNode;
}) {
  const [x, y, w, h] = box;
  const [width, height] = parent;
  return (
    <div data-layer={name} className={styles.layer} style={{
      left: `${100 * x / width}%`,
      top: `${100 * y / height}%`,
      width: `${100 * w / width}%`,
      height: `${100 * h / height}%`,
    }}>
      {src && (
        <Image alt="" fill loading="eager" sizes={sizes[src]} unoptimized={!sizes[src]}
          src={`/hero/${src}.webp`} />
      )}
      {children}
    </div>
  );
}

function WindowView() {
  return (
    <>
      <Layer name="sky" box={[98, 51, 211, 376]}>
        <span className={styles.cloud} />
        <span className={styles.cloud} />
        <Image alt="" fill unoptimized loading="eager" src="/hero/foliage.webp" />
      </Layer>
      <Layer name="walls" src="room" box={[3, -20, 1114, 837]} />
      <Layer name="floor" src="room" box={[3, -20, 1114, 837]} />
      <Layer name="blinds" src="window" box={[90, 44, 250, 379]} />
    </>
  );
}

function Bookshelf() {
  return (
    <Layer name="shelf" box={[636, 129, ...shelf]}>
      <Layer name="books" parent={shelf} src="books" box={[121, -76, 114, 78]} />
      <Layer name="nightLight" parent={shelf} src="nightlight" box={[244, -60, 73, 62]} />
      <Layer name="vine" parent={shelf} src="shelfplant" box={[-42, -88, 161, 230]} />
    </Layer>
  );
}

function Pegboard() {
  // The backing repeats a clear patch of wood. Each accessory has its own mask.
  return (
    <Layer name="pegboard" box={[423, 112, 184, 162]}>
      <svg width="100%" height="100%" viewBox="50 24 316 272" aria-hidden="true">
        <defs>
          <image id="board-source" href="/hero/board.webp" width="416" height="312" />
          <pattern id="oak" width="42" height="42" patternUnits="userSpaceOnUse" viewBox="80 225 42 42">
            <use href="#board-source" />
          </pattern>
          <clipPath id="pin-photo">
            <path d="M85 77h36V55h9v22h38v90H85Z" />
          </clipPath>
          <clipPath id="pin-note">
            <path d="M157 189h19q4-8 8 0h21v51h-48Z" />
          </clipPath>
          <clipPath id="headset">
            <path d="M225 165C194 46 360 46 335 163Q338 217 303 222Q270 226 285 188
              Q297 140 325 157C341 64 215 62 232 158Q255 136 272 190
              Q286 232 241 217Q219 200 225 165M277 89a5 5 0 1 0 10 0a5 5 0 1 0-10 0" />
          </clipPath>
        </defs>
        <rect x="51" y="25" width="314" height="270" rx="11" fill="url(#oak)" stroke="#ad6b3b" strokeWidth="3" />
        <use data-layer="photo" href="#board-source" clipPath="url(#pin-photo)" />
        <use data-layer="stickyNote" href="#board-source" clipPath="url(#pin-note)" />
        <use data-layer="headphones" href="#board-source" clipPath="url(#headset)" />
      </svg>
    </Layer>
  );
}

function Workstation() {
  return (
    <Layer name="workstation" box={[262, 352, ...table]}>
      <Layer name="desk" src="desk" parent={table} box={[0, -4, 404, 294]} />
      <Layer name="monitor" src="monitor" parent={table} box={[145, -128, 250, 172]} />
      <Layer name="lamp" src="lamp" parent={table} box={[49, -182, 146, 215]} />
      <Layer name="pencils" src="pencils" parent={table} box={[121, -35, 41, 66]} />
      <Layer name="notebooks" src="notebooks" parent={table} box={[158, 11, 80, 26]} />
      <Layer name="workButton" parent={table} box={[242, -44, 0, 0]}>
        <a href="#projects" className={styles.spot} aria-label="Explore projects">+</a>
      </Layer>
    </Layer>
  );
}

function ReadingCorner() {
  return (
    <Layer name="seating" box={[403, 363, ...seat]}>
      <Layer name="beanbag" parent={seat} src="seat" box={[0, 0, ...seat]} />
      <Layer name="seatShadow" parent={seat} box={[144, 148, 328, 117]} />
      <Layer name="portrait" parent={seat} box={[102, -186, 420, 556]}>
        <Portrait />
      </Layer>
      <Layer name="seatRim" parent={seat} src="seat" box={[0, 0, ...seat]} />
      <Layer name="annotation" parent={seat} box={[435, -187, 97, 84]}>
        <svg viewBox="0 0 97 84" fill="none" stroke="currentColor" strokeWidth="2.5"
             strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M42 34Q24 42 9 73L6 60M9 73L21 67" />
        </svg>
        <span>me</span>
      </Layer>
    </Layer>
  );
}

export default function Office() {
  return (
    <OfficeEntrance>
      <WindowView />
      <Layer name="rug" src="rug" box={[141, 573, 831, 191]} />
      <Bookshelf />
      <Pegboard />
      <Workstation />
      <Layer name="monstera" src="plant" box={[93, 302, 227, 336]}>
        <Layer name="aboutButton" parent={[227, 336]} box={[119, 138, 0, 0]}>
          <a href="#about" className={styles.spot} aria-label="Learn about Neha">+</a>
        </Layer>
      </Layer>
      <ReadingCorner />
    </OfficeEntrance>
  );
}
