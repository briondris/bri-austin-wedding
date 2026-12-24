import Image from "next/image";

export default function ArchedPhotos({
  images,
}: {
  images: { src: string; alt: string }[];
}) {
  return (
    <div className="flex justify-center gap-4 md:gap-8">
      {images.map(({ src, alt }) => (
        <div
          key={src}
          className="relative aspect-[3/5] w-full max-w-60 overflow-hidden rounded-t-full"
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="240px"
            className="object-cover"
          />
        </div>
      ))}
    </div>
  );
}
