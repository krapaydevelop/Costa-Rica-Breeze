import photoData from "@/lib/owner-photos.json";

export type OwnerPhoto = {
  group: "restaurant" | "bar" | "events" | "sauna" | "salon" | "carWash" | "trust";
  src: string;
  alt: string;
  width: number;
  height: number;
  source: string;
  bytes: number;
  section: string;
  caption?: string;
  fit?: "cover" | "contain";
};

export const OWNER_PHOTOS = photoData as OwnerPhoto[];
export type OwnerPhotoGroup = OwnerPhoto["group"];

export function getOwnerPhoto(group: OwnerPhotoGroup): OwnerPhoto | undefined {
  return OWNER_PHOTOS.find((photo) => photo.group === group);
}

export function getOwnerPhotos(group: OwnerPhotoGroup): OwnerPhoto[] {
  return OWNER_PHOTOS.filter((photo) => photo.group === group);
}

export function getOwnerPhotoBySource(source: string): OwnerPhoto | undefined {
  return OWNER_PHOTOS.find((photo) => photo.source === source);
}
