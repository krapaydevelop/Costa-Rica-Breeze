# Content Intake Template — Costa Rica Breeze

## Owner-pending content (no code changes needed to update)

### 1. Opening Hours
- **Location:** `src/lib/content/site-settings.ts` → `opening_hours` field
- **Expected shape:** `{ day: string; opens: string; closes: string }[]` (7 entries, one per day)
- **Status:** PENDING OWNER INPUT — currently 24/7 (00:00–23:59 all days) per owner instruction
- **Placeholder:** Renders "Open 24/7" until real hours supplied

### 2. Social URLs
- **Location:** `src/lib/content/site-settings.ts` → `social_links` field
- **Expected shape:** `{ platform: string; url: string }[]`
- **Status:** PENDING OWNER INPUT — TikTok `@costa.rica.breeze`, Instagram `costaricabreezerestaurant` supplied
- **Placeholder:** Social icons hidden when URL is empty

### 3. Prices per Department
- **Locations:**
  - `menu_items.price` (restaurant/bar menu)
  - `services.price` (all departments)
  - `service_packages.price` (sauna, salon, car wash)
- **Expected shape:** `number` (UGX, integer)
- **Status:** PENDING OWNER INPUT — no prices supplied
- **Placeholder:** Renders "Price on request" badge; never renders 0 or null

### 4. Empty-State Wording
- **Location:** `src/lib/content/empty-states.ts` → `EMPTY_STATE_COPY` record
- **Expected shape:** `{ title: string; body: string; cta?: { label: string; href: string } }`
- **Status:** PENDING OWNER INPUT
- **Placeholder:** Generic "Nothing here yet" with department-specific fallback

### 5. Business Registration / TIN
- **Location:** `src/lib/content/site-settings.ts` → `tin` field
- **Expected shape:** `string` (TIN number)
- **Status:** PENDING OWNER INPUT
- **Placeholder:** Footer section hidden when TIN is empty

### 6. DPO Contact
- **Location:** `src/lib/content/site-settings.ts` → `dpo_contact` field
- **Expected shape:** `{ name: string; email: string; phone: string }`
- **Status:** PENDING OWNER INPUT
- **Placeholder:** Privacy page shows "Contact us" generic link

### 7. Photographs
- **Location:** `gallery_images` table (Supabase) + `src/lib/storage/` pipeline
- **Expected shape:** `{ url: string; alt: string; department_id: string; published: boolean }`
- **Status:** PENDING OWNER INPUT — 45 photos in Desktop folder, not yet uploaded
- **Placeholder:** Stock/placeholder images marked with `data-placeholder="true"` attribute; never labelled as real venue photos

### 8. Opening Hours (JSON-LD)
- **Location:** `src/lib/seo/jsonld.ts` → `openingHoursSpecification`
- **Expected shape:** `{ dayOfWeek: string[]; opens: string; closes: string }[]`
- **Status:** PENDING OWNER INPUT — currently 24/7 (00:00–23:59)
- **Placeholder:** Renders 24/7 specification until real hours supplied

## How to supply content
1. Edit the relevant field in `src/lib/content/site-settings.ts` or the Supabase table
2. Rebuild and redeploy
3. No code changes required for data-only updates
EOF
echo "done"