# Owner Actions

Items the site owner must supply or approve. The site keeps honest placeholders until these are resolved.

## Brand and photography

- [ ] Review `public/hero/eclipse.webp`. It is a converted version of the original CC BY 4.0 eclipse corona photo (Brucewaters). Replace only with an owner-approved, openly licensed photograph of at least 2400px and record the author, licence and source page in `src/data/images.ts`.
- [ ] Supply three openly licensed photos for each stay that currently has none:
    - Mahdia Palace Thalasso, Radisson Blu Palace Djerba, Hasdrubal Prestige Djerba, Anantara Sahara Tozeur, Mövenpick Resort Marine & Spa Sousse, Radisson Hotel Sfax, Borj Dhiafa Sfax, Hotel Cercina Kerkennah and Beit El Ezz Kerkennah. Wikimedia Commons has no verified photos for these properties, so the site uses placeholder thumb.wikimedia.org URLs that may 404.
- [ ] Do not copy photos from Booking.com, Expedia, Tripadvisor or Google, and do not create or download airline logos. Official partner logos may be added only after the owner supplies the file and sets `confirmed: true` in `src/data/partners.ts`.

## Destination photos needed (verify on Wikimedia Commons or supply own)

The following destination images use placeholder thumb.wikimedia.org URLs that may not exist. Verify each file exists on Wikimedia Commons with a compatible licence, or supply a local replacement:

- **Kerkennah**: `kerkennahCharfia` (charfia fishing), `kerkennahBeach` (beach), `kerkennahBorj` (Borj el Hissar)
- **Sfax**: `sfaxMedina` (medina gate), `sfaxKasbah` (Kasbah), `sfaxPort` (port)
- **Gabès**: `gabesCoast` (coastline), `gabesOasis` (palm oasis)
- **Tunis**: `tunisMedina` (UNESCO medina), `tunisCityscape` (cityscape)
- **Mahdia**: `mahdiaOldTown` (peninsula), `mahdiaLighthouse` (Bordj el Kebir)
- **Djerba**: `djerbaSunrise` (sunrise coast)

## Hotel photos needed (verify on Wikimedia Commons or supply own)

The following hotel images use placeholder thumb.wikimedia.org URLs that may not exist. Verify each file exists on Wikimedia Commons with a compatible licence, or supply a local replacement:

- `mahdiaPalaceThalasso` (Mahdia Palace Thalasso hotel exterior)
- `radissonBluDjerba` (Radisson Blu Athénée Palace Resort & Thalasso)
- `hasdrubalPrestigeDjerba` (Hasdrubal Prestige Thalassa & Spa Djerba)
- `anantaraSaharaTozeur` (Anantara Sahara Tozeur Resort & Villas)
- `movenpickSousse` (Mövenpick Resort & Marine Spa Sousse)
- `radissonHotelSfax` (Radisson Hotel Sfax)
- `borjDhiafaSfax` (Borj Dhiafa Sfax)
- `hotelCercinaKerkennah` (Cercina Hotel Kerkennah)
- `beitElEzzKerkennah` (Beit El Ezz guesthouse Kerkennah)

## Star ratings — verification pending

All 11 stays have `verified: false` for their star ratings. The owner should verify each rating against the hotel's official website or a reliable source:

- Iberostar Selection Royal El Mansour: 5★ (unverified)
- Mahdia Palace Thalasso: 5★ (unverified)
- Nour Palace Resort & Thalasso: 5★ (unverified)
- Radisson Blu Athénée Palace Djerba: 5★ (unverified)
- Hasdrubal Prestige Djerba: 5★ (unverified)
- Anantara Sahara Tozeur: 5★ (unverified)
- Mövenpick Resort & Marine Spa Sousse: 5★ (unverified)
- Radisson Hotel Sfax: 5★ (unverified)
- Borj Dhiafa Sfax: 5★ (unverified)
- Cercina Hotel Kerkennah: 2★ (unverified) — may not fit premium positioning
- Beit El Ezz Kerkennah: no star rating (guesthouse) — may not fit premium positioning

If a rating cannot be verified, keep `verified: false` and the UI will show "Rating unconfirmed" instead of the star count.

## Upgrade hero photo

- [ ] The current hero image (`/hero/eclipse.webp`) is a converted CC BY 4.0 eclipse corona photo. If a warmer, cinematic Mediterranean/Tunisian coast at golden hour or a colour totality photo with the eclipsed sun on the right third is available under a compatible licence, replace it and update the credit in `src/data/images.ts`. If you composite or illustrate anything, add a small "Illustration" caption.

## Operations

- [ ] Set `RESEND_API_KEY` and the enquiry recipient before expecting email delivery from `POST /api/enquiry`.
- [ ] Refresh `docs/screenshots` after any owner-supplied hero or hotel photo changes: `npm run test:e2e:screenshots`.
- [ ] Re-run `npm run verify:eclipse` after any change to `src/lib/eclipse` or `src/data/eclipse-path-2027.coordinates.ts`.
