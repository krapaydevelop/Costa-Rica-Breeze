import photoData from "@/lib/owner-photos.json";

export const OWNER_PHOTOS = photoData;
export type OwnerPhoto = (typeof OWNER_PHOTOS)[number];
export type OwnerPhotoGroup = OwnerPhoto["group"];

export function getOwnerPhoto(group: OwnerPhotoGroup): OwnerPhoto | undefined {
  return OWNER_PHOTOS.find((photo) => photo.group === group);
}

export function getOwnerPhotos(group: OwnerPhotoGroup): OwnerPhoto[] {
  return OWNER_PHOTOS.filter((photo) => photo.group === group);
}
