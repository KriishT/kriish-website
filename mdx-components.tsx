import Image, { type StaticImageData } from "next/image";
export function useMDXComponents() {
  return {
    Figure: ({
      src,
      alt,
      caption,
    }: {
      src: StaticImageData;
      alt: string;
      caption: string;
    }) => (
      <figure>
        <Image src={src} alt={alt} sizes="(max-width: 800px) 100vw, 800px" />
        <figcaption>{caption}</figcaption>
      </figure>
    ),
    Video: ({
      poster,
      label,
      caption,
    }: {
      poster: StaticImageData;
      label: string;
      caption: string;
    }) => (
      <figure>
        <video
          controls
          preload="none"
          playsInline
          poster={poster.src}
          aria-label={label}
        >
          <source src="/media/tangent/demo.webm" type="video/webm" />
          <source src="/media/tangent/demo.mp4" type="video/mp4" />
        </video>
        <figcaption>{caption}</figcaption>
      </figure>
    ),
  };
}
