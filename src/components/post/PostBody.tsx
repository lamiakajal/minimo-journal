import Image from "next/image";
import type { PostBlock } from "../../types";

interface PostBodyProps {
  blocks: PostBlock[];
}

/** Renders an article from its blocks. Plain text only, so there is nothing to sanitise. */
export default function PostBody({ blocks }: PostBodyProps) {
  // The very first paragraph gets the large red initial
  const firstParagraph = blocks.findIndex((block) => block.type === "p");

  return (
    <div className="space-y-6 text-lg leading-[1.75] sm:space-y-7 sm:text-xl sm:leading-[1.85]">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "p":
            return (
              <p key={index} className={index === firstParagraph ? "drop-cap" : ""}>
                {block.text}
              </p>
            );
          case "h2":
            return (
              <h2 key={index} className="mt-14! text-3xl font-medium sm:text-4xl">
                {block.text}
              </h2>
            );
          case "quote":
            return (
              <blockquote key={index} className="my-12! border-l-2 border-accent pl-6 sm:pl-10">
                <p className="font-display text-2xl font-medium italic leading-snug sm:text-4xl sm:leading-snug">{block.text}</p>
                {block.cite && <footer className="label mt-5 text-muted">— {block.cite}</footer>}
              </blockquote>
            );
          case "image":
            return (
              <figure key={index} className="my-12!">
                <Image src={block.src} alt={block.alt} width={1000} height={667} className="h-auto w-full" />
                <figcaption className="label mt-3 text-muted">{block.caption}</figcaption>
              </figure>
            );
        }
      })}
    </div>
  );
}
