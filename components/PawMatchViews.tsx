import Image from "next/image";
export function PawMatchViews() {
  return (
    <div className="phone-gallery">
      {[
        ["adopter-swipe-deck", "The adopter swipe deck showing Mochi"],
        ["pet-chat", "Mochi’s in-character chat"],
        ["meetup-booking", "Available times for a shelter meetup"],
      ].map(([file, alt]) => (
        <figure key={file}>
          <div className="phone-shell">
            <Image
              src={"/media/pawmatch/" + file + "-phone.png"}
              width={390}
              height={844}
              alt={alt}
              sizes="(max-width: 600px) 66vw, 230px"
            />
          </div>
          <figcaption>{alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
export function ShelterView() {
  return (
    <figure>
      <Image
        src="/media/pawmatch/shelter-console-desktop.png"
        width={1440}
        height={900}
        alt="Shelter OS desktop dashboard showing adoption KPIs and applications"
        sizes="(max-width: 800px) 92vw, 800px"
      />
      <figcaption>
        Shelter OS gives staff a desktop view of the adoption pipeline.
      </figcaption>
    </figure>
  );
}
