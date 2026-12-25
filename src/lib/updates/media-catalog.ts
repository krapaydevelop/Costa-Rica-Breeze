export type MediaCategory = "Events" | "Nightlife" | "Wellness" | "Car wash" | "Restaurant";

export type Poster = {
  title: string;
  caption: string;
  alt: string;
  src: string;
  category: MediaCategory;
  archived: boolean;
};

export type Slide = {
  title: string;
  caption: string;
  alt: string;
  src: string;
};

export type SlideDeck = {
  id: string;
  title: string;
  caption: string;
  format: "Portrait" | "Square";
  slides: Slide[];
};

export type UpdateDownload = {
  title: string;
  description: string;
  href: string;
  format: string;
};

const poster = (
  title: string,
  caption: string,
  alt: string,
  src: string,
  category: MediaCategory,
): Poster => ({ title, caption, alt, src, category, archived: true });

export const UPDATE_MEDIA: Poster[] = [
  poster("Saturday Live Band with Bizzy Band", "A Saturday live-band poster for Bizzy Band, featuring DJ Beats, venue directions and a call to join the music at Costa Rica Breeze.", "Costa Rica Breeze Saturday live-band poster featuring Bizzy Band and DJ Beats.", "/images/updates/saturday-live-band-bizzy-band.webp", "Events"),
  poster("Free Style Night with Shirtless Boss", "A Thursday freestyle-night poster promoting comedy, live band, freestyle, red-carpet entertainment and sauna access.", "Free Style Night poster with Shirtless Boss, Thursday schedule and event lineup.", "/images/updates/free-style-night.webp", "Events"),
  poster("Saturday Live Band", "A live-music poster announcing Saturday performances at the leisure hub, with Bizzy Band and DJ Beats named on the artwork.", "Saturday live-band event poster for Costa Rica Breeze.", "/images/updates/saturday-live-band.webp", "Events"),
  poster("Car Wash Is Ready", "Promotional artwork listing exterior wash, interior cleaning, foam wash, tyre and rim cleaning, wax and polish, and vacuum service. Printed contact details may be out of date.", "Costa Rica Breeze car-wash poster listing wash and detailing services.", "/images/updates/car-wash-services-bombo-road.png", "Car wash"),
  poster("Tukigale Night Sauna & Steam Offer", "A Wednesday wellness offer poster pairing Tukigale Night with sauna, steam bath and massage. The artwork advertises free access for ladies and UGX 10,000 for men.", "Tukigale Night Wednesday sauna and steam offer poster.", "/images/updates/tukigale-sauna-steam-offer.webp", "Wellness"),
  poster("Bizzy Band — Every Saturday (original poster)", "The supplied full-length Bizzy Band artwork announces live music every Saturday, names DJ Beats and points guests to Makerere Kavule near Toshe Petrol Station. Printed contact details are archived.", "Original Costa Rica Breeze Bizzy Band Saturday poster with the band, DJ Beats, venue directions and contact details.", "/images/updates/posters/bizzy-band-saturday-original.png", "Events"),
  poster("Where the Bubbles Happen", "A car-wash campaign card shows staff hand-washing a vehicle at the wash bay and invites drivers to pull in and hand over the keys.", "Car-wash campaign poster showing staff washing a vehicle under the wash-bay canopy.", "/images/updates/posters/car-wash-where-bubbles-happen.png", "Car wash"),
  poster("All Dressed in White", "A foam-covered car anchors this car-wash poster, with copy about letting the foam sit before the rinse.", "Costa Rica Breeze car-wash poster showing a vehicle covered in wash foam.", "/images/updates/posters/car-wash-all-dressed-in-white.png", "Car wash"),
  poster("Wheels Need Love Too", "This campaign card focuses on a worker cleaning a vehicle wheel and reminds guests that wheels need attention too.", "Car-wash poster showing a worker hand-cleaning a vehicle wheel.", "/images/updates/posters/car-wash-wheels-need-love-too.png", "Car wash"),
  poster("Zebra Mode: On", "A sudsy vehicle and the line “Swirls today, shine in a few minutes” frame this playful wash-bay campaign card.", "Costa Rica Breeze car-wash poster showing a foam-covered vehicle.", "/images/updates/posters/car-wash-zebra-mode.png", "Car wash"),
  poster("Something Shiny Is Hiding", "A close view of a foam-covered car grille pairs with a short teaser about the clean finish beneath the suds.", "Car-wash poster showing the front grille of a vehicle under soap foam.", "/images/updates/posters/car-wash-something-shiny.png", "Car wash"),
  poster("Hold Still, Gorgeous", "A foamed vehicle is featured with a promise of a clean rinse and a fresh-looking finish.", "Costa Rica Breeze car-wash poster showing a foamed vehicle before rinsing.", "/images/updates/posters/car-wash-hold-still-gorgeous.png", "Car wash"),
  poster("Pour It, Share It", "A nightlife toast card celebrates cold drinks and warm company and asks guests to enjoy responsibly.", "Costa Rica Breeze nightlife poster showing friends raising drinks with the line “Pour it, share it.”", "/images/updates/posters/nightlife-pour-it-share-it.png", "Nightlife"),
  poster("Bring the Whole Squad", "A group-photo invitation encourages guests to bring friends for a night out at Costa Rica Breeze.", "Costa Rica Breeze nightlife poster showing a group selfie with the line “Bring the whole squad.”", "/images/updates/posters/nightlife-bring-the-whole-squad.png", "Nightlife"),
  poster("Dance Like Monday Is Far", "A dance-floor moment and the line “Good music, good people and nowhere else to be” capture the nightlife campaign’s relaxed, social mood.", "Costa Rica Breeze nightlife poster showing two women dancing with the words “Dance like Monday is far.”", "/images/updates/posters/nightlife-dance-like-monday.png", "Nightlife"),
  poster("We Outside Tonight", "A bold green event card brings the phrase “We outside tonight” over a lively crowd photograph.", "Costa Rica Breeze nightlife poster with a crowd photograph and “We outside tonight” headline.", "/images/updates/posters/nightlife-we-outside-tonight.png", "Nightlife"),
  poster("Feel It — Let the Beat Do the Talking", "This nightlife design pairs a large “FEEL IT” headline with a dance-floor portrait and the message to let the beat do the talking.", "Costa Rica Breeze nightlife poster with a dancer beneath a large “FEEL IT” headline.", "/images/updates/posters/nightlife-feel-it.png", "Nightlife"),
  poster("Hands Up When Your Song Drops", "A celebratory dance-floor poster captures the moment a favourite song comes on: no sitting down now.", "Costa Rica Breeze nightlife poster showing a guest with a raised hand and the headline “HANDS UP.”", "/images/updates/posters/nightlife-hands-up.png", "Nightlife"),
  poster("Meet Us at the Breeze", "A return-visit card invites guests back to Costa Rica Breeze and includes call and WhatsApp details printed on the artwork.", "Costa Rica Breeze nightlife poster inviting guests back and showing contact details.", "/images/updates/posters/nightlife-meet-us-at-the-breeze.png", "Nightlife"),
  poster("Main Character Energy", "Lights, music and a camera-ready moment lead this nightlife card, which says some nights are made for the camera roll.", "Costa Rica Breeze nightlife poster showing a guest filming on a phone with the headline “Main character energy.”", "/images/updates/posters/nightlife-main-character-energy.png", "Nightlife"),
  poster("All Cameras on You", "A candid dance-floor photograph leads this card about being in the moment while the room is watching.", "Costa Rica Breeze nightlife poster featuring a guest dancing and the phrase “All cameras on you.”", "/images/updates/posters/nightlife-all-cameras-on-you.png", "Nightlife"),
  poster("Found Your Rhythm", "A dance-floor portrait is paired with copy about moving how you like and finding your own rhythm.", "Costa Rica Breeze nightlife poster showing a dancer with the message “Found your rhythm.”", "/images/updates/posters/nightlife-found-your-rhythm.png", "Nightlife"),
  poster("Danced Too Hard?", "A playful morning-after card points guests toward a massage after a long night and shows the contact details printed on the artwork.", "Costa Rica Breeze nightlife and massage poster with the question “Danced too hard?” and booking details.", "/images/updates/posters/nightlife-danced-too-hard.png", "Nightlife"),
  poster("Tonight Has Your Name", "A warm nightlife portrait and short invitation set the tone for a night out at Costa Rica Breeze.", "Costa Rica Breeze nightlife poster inviting guests to a night out.", "/images/updates/posters/nightlife-tonight-has-your-name.png", "Nightlife"),
  poster("Lost in the Lights", "Colourful club lights and a dance-floor scene support the short invitation to glow and move.", "Costa Rica Breeze nightlife poster showing a crowd under colourful lights with the words “Lost in the lights.”", "/images/updates/posters/nightlife-lost-in-the-lights.png", "Nightlife"),
  poster("Eyes Closed, Soul Open", "A couple shares a dance-floor moment in this design about recognising a favourite song and letting the music take over.", "Costa Rica Breeze nightlife poster showing a couple dancing with the words “Eyes closed, soul open.”", "/images/updates/posters/nightlife-eyes-closed-soul-open.png", "Nightlife"),
  poster("Pure Joy", "A smiling guest and the line “No filter needed for this feeling” celebrate a joyful night out.", "Costa Rica Breeze nightlife poster showing a smiling guest beneath the words “PURE JOY.”", "/images/updates/posters/nightlife-pure-joy.png", "Nightlife"),
  poster("Tonight Has Your Name — Alternate Artwork", "An alternate composition of the “Tonight has your name” invitation uses a different portrait and poster layout.", "Alternate Costa Rica Breeze nightlife poster for “Tonight has your name.”", "/images/updates/posters/nightlife-tonight-has-your-name-alt.png", "Nightlife"),
  poster("Eyes Closed, Soul Open — Alternate Artwork", "An alternate design pairs the same song-and-dance invitation with a different photograph and composition.", "Alternate Costa Rica Breeze nightlife poster for “Eyes closed, soul open.”", "/images/updates/posters/nightlife-eyes-closed-soul-open-alt.png", "Nightlife"),
  poster("Lost in the Lights — Alternate Artwork", "An alternate “Lost in the lights” card uses another crowd photograph and a different layout.", "Alternate Costa Rica Breeze nightlife poster for “Lost in the lights.”", "/images/updates/posters/nightlife-lost-in-the-lights-alt.png", "Nightlife"),
  poster("All Cameras on You — Alternate Artwork", "A second “All cameras on you” treatment uses a different dance-floor image and a split-panel composition.", "Alternate Costa Rica Breeze nightlife poster for “All cameras on you.”", "/images/updates/posters/nightlife-all-cameras-on-you-alt.png", "Nightlife"),
  poster("Found Your Rhythm — Alternate Artwork", "An alternate “Found your rhythm” card features another dancer and a different poster layout.", "Alternate Costa Rica Breeze nightlife poster for “Found your rhythm.”", "/images/updates/posters/nightlife-found-your-rhythm-alt.png", "Nightlife"),
  poster("Sip. Smile. Selfie.", "A nightlife portrait anchors this friendly reminder to capture the moment and enjoy responsibly.", "Costa Rica Breeze nightlife poster showing a guest with a drink and the headline “Sip. Smile. Selfie.”", "/images/updates/posters/nightlife-sip-smile-selfie.png", "Nightlife"),
  poster("Danced Too Hard? — Alternate Artwork", "A second recovery-themed design encourages guests to return for a massage after dancing.", "Alternate Costa Rica Breeze nightlife and massage poster asking “Danced too hard?”", "/images/updates/posters/nightlife-danced-too-hard-alt.png", "Nightlife"),
  poster("Tukigale Night — Signature Sauna Edition", "A Christmas-edition Wednesday poster pairs Tukigale Night with sauna, steam bath and massage; the artwork lists free entry for ladies and UGX 10,000 for men.", "Costa Rica Breeze Tukigale Night Christmas Edition sauna poster with ladies free and men UGX 10,000.", "/images/updates/posters/tukigale-night-signature-sauna.jpg", "Wellness"),
  poster("Tukigale Night — Brown Edition", "A warm-toned Wednesday Tukigale Night design promotes sauna, steam bath and massage, with the artwork listing ladies free and men at UGX 10,000.", "Brown Costa Rica Breeze Tukigale Night poster with sauna, steam bath and massage offer.", "/images/updates/posters/tukigale-night-brown-edition.jpg", "Wellness"),
  poster("Tukigale Night — Green Edition", "A green-toned alternate Tukigale Night design shows the Wednesday sauna offer and its ladies-free, UGX 10,000 men’s entry pricing.", "Green Costa Rica Breeze Tukigale Night poster with sauna, steam bath and massage offer.", "/images/updates/posters/tukigale-night-green-edition.jpg", "Wellness"),
  poster("Tukigale Night — His & Hers v3", "This Wednesday Tukigale Night poster presents a sauna and steam-bath offer for couples, with the artwork listing ladies free and men at UGX 10,000.", "Costa Rica Breeze Tukigale Night His and Hers poster version 3.", "/images/updates/posters/tukigale-his-and-hers-v3.jpg", "Wellness"),
  poster("Tukigale Night — His & Hers v4", "A second His & Hers artwork for Wednesday Tukigale Night shows the same sauna, steam-bath and massage offer with a different visual treatment.", "Costa Rica Breeze Tukigale Night His and Hers poster version 4.", "/images/updates/posters/tukigale-his-and-hers-v4.jpg", "Wellness"),
  poster("Massage Menu Artwork", "The supplied menu artwork lists nine massage and scrub services with UGX prices, booking contacts and the Makerere Kavule location.", "Costa Rica Breeze massage menu poster listing massage services, Uganda shilling prices and booking details.", "/images/updates/posters/massage-menu-artwork.png", "Wellness"),
  poster("Kikomando — Your Favourite Lunch Just Got Better", "A restaurant promotion features kikomando, lists UGX 5,000 and advertises free delivery around Makerere.", "Costa Rica Breeze restaurant poster promoting kikomando for UGX 5,000 with free delivery around Makerere.", "/images/updates/posters/restaurant-kikomando-lunch-poster.png", "Restaurant"),
  poster("Bucket Night - Every Thursday Graphic", "A high-contrast Thursday Bucket Night design features beer bottles, a five-beer offer for UGX 23,000 and the venue reservation number printed on the artwork.", "Costa Rica Breeze Bucket Night poster with five beers for UGX 23,000 every Thursday.", "/images/updates/posters/bucket-night-every-thursday-graphic.jpg", "Nightlife"),
  poster("Bucket Night - Green Bucket Promo", "A green Thursday promotion shows a bucket of Heineken and advertises five beers for UGX 23,000, with Makerere Kavule location and RSVP details.", "Green Costa Rica Breeze Bucket Night artwork showing a beer bucket and five beers for UGX 23,000.", "/images/updates/posters/bucket-night-green-bucket-promo.jpg", "Nightlife"),
  poster("Bucket Night - Thursday Is Sorted", "A purple-lit nightlife design calls Thursday sorted and promotes five beers for UGX 23,000 at Bucket Night.", "Purple Costa Rica Breeze Bucket Night Thursday poster advertising five beers for UGX 23,000.", "/images/updates/posters/bucket-night-thursday-is-sorted.jpg", "Nightlife"),
  poster("Bucket Night - Red Thursday Edition", "A red dance-floor scene anchors this Thursday Bucket Night poster, which advertises five beers for UGX 23,000.", "Red Costa Rica Breeze Bucket Night poster with a dancing crowd and five beers for UGX 23,000.", "/images/updates/posters/bucket-night-red-thursday-edition.jpg", "Nightlife"),
  poster("Bucket Night - Five Ice-Cold Beers (JPEG)", "A Thursday Bucket Night card pairs a guest holding a beer with the five ice-cold beers offer at UGX 23,000.", "Costa Rica Breeze Bucket Night JPEG design showing a guest and five ice-cold beers for UGX 23,000.", "/images/updates/posters/bucket-night-five-ice-cold-beers-jpeg.jpg", "Nightlife"),
  poster("Bucket Night - Whole Squad (JPEG)", "A framed group selfie promotes Thursday Bucket Night and its five-beer offer; RSVP details are printed on the design.", "Costa Rica Breeze Bucket Night JPEG poster with a group selfie and Thursday event details.", "/images/updates/posters/bucket-night-whole-squad-jpeg.jpg", "Nightlife"),
  poster("Bucket Night - Good Times for the Crew", "A beer-pour photograph promotes Thursday Bucket Night with five beers for UGX 23,000 and a message for the crew.", "Costa Rica Breeze Bucket Night poster showing beer being poured and a five-beer offer.", "/images/updates/posters/bucket-night-good-times-for-the-crew.jpg", "Nightlife"),
  poster("Bucket Night - Five Ice-Cold Beers (PNG)", "The supplied PNG export repeats the guest-and-beer Thursday Bucket Night design, with five ice-cold beers for UGX 23,000.", "Costa Rica Breeze Bucket Night PNG export showing a guest and five ice-cold beers for UGX 23,000.", "/images/updates/posters/bucket-night-five-ice-cold-beers-png.png", "Nightlife"),
  poster("Bucket Night - Whole Squad (PNG)", "The supplied PNG export repeats the framed group-selfie Thursday Bucket Night design and includes the five-beer offer.", "Costa Rica Breeze Bucket Night PNG export with a group selfie and Thursday event details.", "/images/updates/posters/bucket-night-whole-squad-png.png", "Nightlife"),
  poster("Bucket Night - Bring the Whole Squad", "A portrait group-photo poster promotes Thursday Bucket Night, five beers for UGX 28,000, and the printed RSVP contact.", "Costa Rica Breeze Bucket Night poster inviting the whole squad and advertising five beers for UGX 28,000.", "/images/updates/posters/bucket-night-bring-the-whole-squad.png", "Nightlife"),
  poster("Christmas Bucket and Beats", "A Christmas-themed Bucket & Beats card features a Santa illustration, five beers for UGX 23,000, music by DJ Beats and a Friday 25 December event date.", "Costa Rica Breeze Christmas Bucket and Beats poster with Santa, beer offer and DJ Beats.", "/images/updates/posters/christmas-bucket-and-beats.png", "Events"),
  poster("Christmas - Tonight's on Ice", "A Christmas Day nightlife poster promotes five beers for UGX 23,000 and DJ Beats on the decks; the artwork is dated Friday 25 December.", "Costa Rica Breeze Christmas Day poster promoting five beers and DJ Beats on the decks.", "/images/updates/posters/christmas-tonights-on-ice.png", "Events"),
  poster("Restaurant & Bar — Supplied Wide Artwork", "A wide promotional design presents the Restaurant & Bar and lists fine dining, cocktails, sports and entertainment among its offerings.", "Wide Costa Rica Breeze Restaurant & Bar artwork with a bar interior, dining and entertainment copy.", "/images/updates/posters/restaurant-bar-interior-banner.png", "Restaurant"),
];

type SlideSource = readonly [title: string, caption: string, file: string];

function makeDeck(
  id: string,
  title: string,
  caption: string,
  format: SlideDeck["format"],
  folder: string,
  rows: readonly SlideSource[],
): SlideDeck {
  return {
    id,
    title,
    caption,
    format,
    slides: rows.map(([slideTitle, slideCaption, file], index) => ({
      title: slideTitle,
      caption: slideCaption,
      alt: "Slide " + (index + 1) + ": " + slideTitle + ". " + slideCaption,
      src: folder + "/" + file,
    })),
  };
}

const steam = "A steam-assisted wet scrub exfoliates the skin for a smooth, refreshed feel; the artwork lists UGX 50,000.";
const swedish = "Long, flowing strokes are presented as a way to ease tension and promote relaxation; the artwork lists UGX 50,000.";
const back = "Focused work on the back, neck and shoulders is presented for relieving tightness; the artwork lists UGX 50,000.";
const bodyScrub = "Full-body exfoliation is followed by a relaxing massage; the artwork lists UGX 60,000.";
const aromatherapy = "A calming massage with aromatic oils is presented for relaxing mind and body; the artwork lists UGX 70,000.";
const hotTowel = "Warm towels are combined with massage to loosen tight muscles; the artwork lists UGX 80,000.";
const deepTissue = "Firm pressure is presented for targeting knots and long-held muscle tension; the artwork lists UGX 80,000.";
const calabash = "A traditional technique using smooth calabash gourds; the artwork lists UGX 100,000.";
const fourHands = "Two therapists work in sync for an immersive massage session; the artwork lists UGX 200,000.";

export const UPDATE_SLIDE_DECKS: SlideDeck[] = [
  makeDeck("massage-portrait", "Massage Treatments — Portrait Slide Set", "Nine portrait-format service slides supplied as the Costa Rica Breeze massage presentation. Prices and contact details are reproduced from the artwork and may need confirmation before reuse.", "Portrait", "/images/updates/slides/portrait", [
    ["Steam Scrub / Wet Scrub", steam, "01-steam-scrub.png"],
    ["Swedish Massage", swedish, "02-swedish-massage.png"],
    ["Back Massage", back, "03-back-massage.png"],
    ["Body Scrub Massage", bodyScrub, "04-body-scrub-massage.png"],
    ["Aromatherapy Massage", aromatherapy, "05-aromatherapy-massage.png"],
    ["Hot Towel Massage", hotTowel, "06-hot-towel-massage.png"],
    ["Deep Tissue Massage", deepTissue, "07-deep-tissue-massage.png"],
    ["Calabash Massage", calabash, "08-calabash-massage.png"],
    ["Four Hands Massage", fourHands, "09-four-hands-massage.png"],
  ]),
  makeDeck("massage-square", "Massage Treatments — Square Slide Set", "Nine square-format massage service slides from the supplied final deck. The artwork’s prices and printed contact details are preserved as supplied.", "Square", "/images/updates/slides/square", [
    ["Steam Scrub / Wet Scrub", steam, "01-steam-scrub.png"],
    ["Swedish Massage", swedish, "02-swedish.png"],
    ["Back Massage", back, "03-back.png"],
    ["Body Scrub Massage", bodyScrub, "04-body-scrub.png"],
    ["Aromatherapy Massage", aromatherapy, "05-aromatherapy.png"],
    ["Hot Towel Massage", hotTowel, "06-hot-towel.png"],
    ["Deep Tissue Massage", deepTissue, "07-deep-tissue.png"],
    ["Calabash Massage", calabash, "08-calabash.png"],
    ["Four Hands Massage", fourHands, "09-four-hands.png"],
  ]),
  makeDeck("massage-alternates", "Additional Massage Artwork", "Five additional portrait-format treatment designs supplied alongside the decks, kept as distinct artwork versions.", "Portrait", "/images/updates/slides/alternate", [
    ["Swedish Massage — Alternate Artwork", "An alternate portrait treatment slide shows a client receiving a Swedish massage and lists the UGX 50,000 offer.", "alternate-02-swedish-massage.png"],
    ["Body Scrub Massage — Alternate Artwork", "A sauna setting anchors this alternate Body Scrub Massage design, which describes full-body exfoliation followed by massage at UGX 60,000.", "alternate-04-body-scrub-massage.png"],
    ["Aromatherapy Massage — Alternate Artwork", "This alternate Aromatherapy Massage card pairs a treatment photograph with the calming-oils description and UGX 70,000 price.", "alternate-05-aromatherapy-massage.png"],
    ["Hot Towel Massage — Alternate Artwork", "A second Hot Towel Massage design describes warm towels and massage for tight muscles and lists UGX 80,000.", "alternate-06-hot-towel-massage.png"],
    ["Four Hands Massage — Alternate Artwork", "An alternate Four Hands Massage card shows the immersive two-therapist service and lists UGX 200,000.", "alternate-09-four-hands-massage.png"],
  ]),
];

export const UPDATE_DOWNLOADS: UpdateDownload[] = [
  { title: "Massage Menu — Print Edition", description: "Print-ready PDF version of the supplied massage menu artwork.", href: "/downloads/updates/costa-rica-breeze-massage-menu-print.pdf", format: "PDF" },
  { title: "Massage Slides — Portrait Deck", description: "Download the original nine-slide portrait presentation supplied with the project assets.", href: "/downloads/updates/costa-rica-breeze-massage-slides-portrait.zip", format: "ZIP" },
  { title: "Massage Slides — Square Deck", description: "Download the supplied final square-format massage slide set.", href: "/downloads/updates/costa-rica-breeze-massage-slides-square.zip", format: "ZIP" },
  { title: "Hot Towel Massage — Editable Template", description: "The supplied editable Canva PowerPoint template for the Hot Towel Massage design.", href: "/downloads/updates/costa-rica-breeze-hot-towel-editable-template.pptx", format: "PPTX" },
];

export const UPDATE_POSTER_COUNT = UPDATE_MEDIA.length;
export const UPDATE_SLIDE_COUNT = UPDATE_SLIDE_DECKS.reduce((total, deck) => total + deck.slides.length, 0);
