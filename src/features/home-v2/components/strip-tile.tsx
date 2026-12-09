import Image from "next/image";
import type { StripTile as StripTileData } from "../data";

const WIDTH: Record<StripTileData["size"], string> = {
  wide: "w-[300px] sm:w-[440px]",
  square: "w-[220px] sm:w-[310px]",
  stack: "w-[170px] sm:w-[230px]",
};

/** One tile of the project strip: a single mockup or two stacked ones. */
export function StripTile({ tile }: { tile: StripTileData }) {
  if (tile.size === "stack" && tile.second) {
    return (
      <div className={`${WIDTH.stack} flex h-full shrink-0 flex-col gap-2`}>
        {[tile, tile.second].map((img) => (
          <div key={img.src} className="relative flex-1 overflow-hidden rounded-[6px] bg-[#dcdfd8]">
            <Image src={img.src} alt={img.alt} fill sizes="230px" className="object-cover" />
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className={`${WIDTH[tile.size]} relative h-full shrink-0 overflow-hidden rounded-[6px] bg-[#dcdfd8]`}>
      <Image src={tile.src} alt={tile.alt} fill sizes="440px" className="object-cover" />
    </div>
  );
}
