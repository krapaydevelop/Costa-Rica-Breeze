# Placeholder Images

Temporary licensed images used as visual placeholders across the website until real venue photographs are supplied (Phase 6).

Swap a placeholder for a real photo by replacing the file in `public/images/placeholders/` and updating the matching entry in `src/lib/images.ts`. All src paths are centralised there, so no component needs to be edited.

## Licence

All images below are sourced from Unsplash and are used under the Unsplash License:
https://unsplash.com/license

The Unsplash License permits free commercial use; attribution is appreciated but not required. Photographer names below are as recorded at download time. Visit the source URL for each image to verify the photographer and licence.

## Images

| File | Source | Photographer | Licence | Source URL |
|------|--------|--------------|---------|------------|
| hero-exterior.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600 |
| intro-interior.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1600 |
| dept-restaurant.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1600 |
| dept-bar-nightclub.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=1600 |
| dept-sauna-steam.jpg | Unsplash | Camille Brodard | https://unsplash.com/license | https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=1600 |
| dept-salon-barbershop.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1626383137804-ff908d2753a2?q=80&w=1600 |
| dept-car-wash.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1601362840469-51e4d8d58785?q=80&w=1600 |
| gallery-01.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1600 |
| gallery-02.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1558406665-ce46cc44e96e?q=80&w=1600 |
| gallery-03.jpg | Unsplash | Unsplash contributor | https://unsplash.com/license | https://images.unsplash.com/photo-1528238646472-f2366160b6c1?q=80&w=1600 |

## Usage

Import the centralised map from `src/lib/images.ts`:

```ts
import { PLACEHOLDER_IMAGES } from "@/lib/images";
<Image src={PLACEHOLDER_IMAGES.hero} alt="[placeholder] Venue exterior" ... />
```

Replace a placeholder with a real photo by dropping the new file into `public/images/placeholders/` and updating its path in `src/lib/images.ts`.
