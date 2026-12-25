export type MediaItem = {
  title: string;
  caption: string;
  alt: string;
  src: string;
  category: "Events" | "Wellness" | "Car wash";
  archived?: boolean;
};

/** Designed artwork already checked into the repository. Photo-only assets are not included. */
export const UPDATE_MEDIA: MediaItem[] = [
  {
    title: "Saturday Live Band with Bizzy Band",
    caption: "A Saturday live-band poster for Bizzy Band, featuring DJ Beats, venue directions and a call to join the music at Costa Rica Breeze.",
    alt: "Costa Rica Breeze Saturday live-band poster featuring Bizzy Band and DJ Beats",
    src: "/images/updates/saturday-live-band-bizzy-band.webp",
    category: "Events",
    archived: true,
  },
  {
    title: "Free Style Night with Shirtless Boss",
    caption: "A Thursday freestyle-night poster promoting comedy, live band, freestyle, red-carpet entertainment and sauna access.",
    alt: "Free Style Night poster with Shirtless Boss, Thursday schedule and event lineup",
    src: "/images/updates/free-style-night.webp",
    category: "Events",
    archived: true,
  },
  {
    title: "Saturday Live Band",
    caption: "A live-music poster announcing Saturday performances at the leisure hub, with Bizzy Band and DJ Beats named on the artwork.",
    alt: "Saturday live-band event poster for Costa Rica Breeze",
    src: "/images/updates/saturday-live-band.webp",
    category: "Events",
    archived: true,
  },
  {
    title: "Tukigale Night Sauna & Steam Offer",
    caption: "A Wednesday wellness offer poster pairing Tukigale Night with sauna, steam bath and massage. The artwork advertises free access for ladies and UGX 10,000 for men.",
    alt: "Tukigale Night Wednesday sauna and steam offer poster",
    src: "/images/updates/tukigale-sauna-steam-offer.webp",
    category: "Wellness",
    archived: true,
  },
  {
    title: "Car Wash Is Ready",
    caption: "Archived car-wash promotional artwork showing exterior wash, interior cleaning, foam wash, tyre and rim cleaning, wax and polish, and vacuum service. Contact details printed in this older artwork may no longer be current.",
    alt: "Costa Rica Breeze car-wash promotional poster listing wash and detailing services",
    src: "/images/updates/car-wash-services-bombo-road.png",
    category: "Car wash",
    archived: true,
  },
];
