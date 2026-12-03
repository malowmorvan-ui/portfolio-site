/**
 * Every media used on /swissroc. All of them are already online on R2
 * (the same files as on /ads). Nothing here is generated for this page.
 */

const R2 = "https://pub-d06dba79afa34752bb945ab0ce6ee194.r2.dev/media/";
const u = (key: string) => R2 + key;

/**
 * Web versions of the films (720p, or 1280 px for 16:9, H.264, fast start),
 * re-encoded from the R2 originals for this page, plus a still for each one.
 */
const web = (name: string) => ({ src: u(`swissroc/web/${name}.mp4`), poster: u(`swissroc/web/${name}.jpg`) });

export const VIDEOS = {
  launchOnguent: web("lancement-onguent"),
  launchRollon: web("lancement-rollon"),
  concept4Fr: web("concept4-fr"),
  concept4De: web("concept4-de"),
  concept4En: web("concept4-en"),
  winter: web("hiver-onguent"),
  podiatrist: web("podologue"),
  oakley: web("oakley-kaolin"),
};

/** Large SOS Repair key visuals (served through next/image, resized). */
export const KEY_VISUALS = {
  onguent: { src: u("f3276deb-5061-48fb-b387-7e27a3922f5f-face-onguent-1.jpg"), width: 1856, height: 2304 },
  rollon: { src: u("a577a1f1-761c-4ad4-810b-a1d92d1a1bba-roll-on-pieds.jpg"), width: 1856, height: 2304 },
  onguentTexture: { src: u("fca12de1-70e6-475f-bc57-c17229096764-onguent-texture-01.jpg"), width: 1668, height: 2235 },
  rollonTexture: { src: u("3a081fa2-e5ac-490b-bf54-a1eaef36e2c1-rollon-texture.jpg"), width: 1668, height: 2235 },
};

export const REVIEW_ONGUENT = u("2e25662f-936b-424f-8a7c-40626cdb4124-sos-avis-onguent-fr-9x16.jpg");

/** The 86 SOS ads (270 × 480 thumbnails), numbered 01 to 86 as on /ads. */
const AD_KEYS = [
  "2b32ecef-bb28-493e-9aa5-bb923523551b-01-ads-sos-lancement-onguent-4x5-de.jpg",
  "376a6756-90f6-4bcf-a3b6-47e211a1550e-02-ads-sos-lancement-onguent-4x5-en.jpg",
  "3c9caa30-d666-429b-953b-42e71e1ec868-03-ads-sos-lancement-onguent-4x5-fr.jpg",
  "78023a53-8c47-4fbf-97da-b0fb70765b6a-04-ads-sos-lancement-onguent-9x16-de.jpg",
  "e84c09bb-4feb-4f44-8582-56442eebf33b-05-ads-sos-lancement-onguent-9x16-en.jpg",
  "7dbd338b-6f1a-42aa-90c5-16a038b2de66-06-ads-sos-lancement-onguent-9x16-fr.jpg",
  "5b149f44-f0bd-45f2-87e2-49801b141257-07-ads-sos-lancement-rollon-4x5-de.jpg",
  "e97f2a05-0476-441b-a54c-de11b5ccbfa5-08-ads-sos-lancement-rollon-4x5-en.jpg",
  "fe8cc007-736d-414f-8639-2b9c08d3d10a-09-ads-sos-lancement-rollon-4x5-fr.jpg",
  "1cbc0a3d-5d7a-4379-a1b7-96ecb843c5fe-10-ads-sos-lancement-rollon-9x16-de.jpg",
  "05d2559a-2b49-493d-a48e-4679033efc74-11-ads-sos-lancement-rollon-9x16-en.jpg",
  "cec23f0f-8169-45fd-bcf2-f148215bb9d0-12-ads-sos-lancement-rollon-9x16-fr.jpg",
  "a877b30e-8549-42b5-b777-d3da1bd923a5-13-ads-sos-concept1-statiqueduosos-de.jpg",
  "8ac1b44e-e1cf-4724-b36b-6923977ade03-14-ads-sos-concept1-statiqueduosos-de2.jpg",
  "85913402-7a92-413d-8c95-37c6271cb189-15-ads-sos-concept1-statiqueduosos-de3.jpg",
  "6206c7ff-0612-4093-ae0c-d330296f1440-16-ads-sos-concept1-statiqueduosos-de4.jpg",
  "ad990c7a-9aef-4f68-ad0e-5611e61e83ec-17-ads-sos-concept1-statiqueduosos-en.jpg",
  "96498f8e-0233-4e93-bf17-343c83123caf-18-ads-sos-concept1-statiqueduosos-en2.jpg",
  "805b0a84-6b03-4f4c-ab4e-a98192efc8e4-19-ads-sos-concept1-statiqueduosos-en3.jpg",
  "696a2e35-0156-4979-a58c-d85053436f8e-20-ads-sos-concept1-statiqueduosos-en4.jpg",
  "aac36fba-414e-423e-9305-f1df3b3b724a-21-ads-sos-concept1-statiqueduosos-fr.jpg",
  "c7aa6f3e-6e1b-4b68-a137-da850c64b040-22-ads-sos-concept1-statiqueduosos-fr2.jpg",
  "bc98e6c9-087d-4815-bf20-bc609d816686-23-ads-sos-concept1-statiqueduosos-fr3.jpg",
  "eb04d5b0-7920-413e-a070-fba760b5779d-24-ads-sos-concept1-statiqueduosos-fr4.jpg",
  "720b12f9-3e95-4f78-9712-76899bde9246-25-ads-sos-concept2-talons-de-4x5.jpg",
  "64af7407-254c-43a0-b5cd-f1140c8b036c-26-ads-sos-concept2-talons-de-9x16.jpg",
  "a76adde7-70d1-424b-804f-92e3941172fb-27-ads-sos-concept2-talons-fr-4x5.jpg",
  "f13082a9-aea9-4d34-900e-33197721df13-28-ads-sos-concept2-talons-fr-9x16.jpg",
  "40695089-064f-4b82-9eca-b67f31eafe1a-29-ads-sos-concept2-talons-uk-4x5.jpg",
  "ee0f559c-42fb-455d-9bee-bf03067409c9-30-ads-sos-concept2-talons-uk-9x16.jpg",
  "5d58661a-81d6-432d-a282-3f30e7fd3302-31-ads-sos-concept2-yuka-de-4x5.jpg",
  "87b6b850-3338-4ff7-853d-4f5521c63fa2-32-ads-sos-concept2-yuka-de-9x16.jpg",
  "ba6f9be3-cabf-4e5f-aac2-484c17c2334c-33-ads-sos-concept2-yuka-fr-4x5.jpg",
  "f058088c-183f-49d6-96c3-32ab1239260c-34-ads-sos-concept2-yuka-fr-9x16.jpg",
  "d46a6f04-205d-4f65-a0f6-d181002fda21-35-ads-sos-concept2-yuka-uk-4x5.jpg",
  "e9f5aa7c-de7e-405d-b82a-094a15c2f6e0-36-ads-sos-concept2-yuka-uk-9x16.jpg",
  "2de426f8-3d9f-4bf5-ac1a-47fc4f8c10b2-37-ads-sos-concept3-rollon-4x5-de.jpg",
  "fc7ce6b8-d990-4c49-84b1-a9a74f094ce7-38-ads-sos-concept3-rollon-4x5-en.jpg",
  "5fd29c38-6359-417f-8be9-c42e85147844-39-ads-sos-concept3-rollon-4x5-fr.jpg",
  "0a2ac303-637c-4117-9bf7-fcb0b75e8e48-40-ads-sos-concept3-rollon-9x16-de.jpg",
  "29925314-0e2d-46f5-acc0-c2ff06d007a3-41-ads-sos-concept3-rollon-9x16-en.jpg",
  "5609e727-d423-440b-bcaa-d4a20849a7aa-42-ads-sos-concept3-rollon-9x16-fr.jpg",
  "38c19377-fa16-4f01-a76b-7afdaf23559f-43-ads-sos-concept4-onguent-4x5-de.jpg",
  "14b79e89-0597-48d6-af6b-37a12bd35649-44-ads-sos-concept4-onguent-4x5-en.jpg",
  "6f44e9b8-8b54-4ce4-ab42-067a32491c4e-45-ads-sos-concept4-onguent-4x5-fr.jpg",
  "73e16136-9a6c-41bb-b673-0e19fa08a166-46-ads-sos-concept4-onguent-9x16-de.jpg",
  "b173383a-5ab8-4656-9425-949919bda77a-47-ads-sos-concept4-onguent-9x16-en.jpg",
  "dc69c257-bc4c-4a73-a34c-4e148cb39bb4-48-ads-sos-concept4-onguent-9x16-fr.jpg",
  "c67e972e-b14a-4c05-9279-09e42056eb44-49-ads-sos-concept4-rollon-4x5-de.jpg",
  "8a8981c3-e4f2-45ce-aa04-7c2b0d8db749-50-ads-sos-concept4-rollon-4x5-en.jpg",
  "6d4f31ff-fe3c-4d50-a931-d1dffce0e5d3-51-ads-sos-concept4-rollon-4x5-fr.jpg",
  "42a8d7b7-af5e-4740-a953-828ca0c94743-52-ads-sos-concept4-rollon-9x16-de.jpg",
  "24cee658-8625-42a2-8edc-a437d6ec999a-53-ads-sos-concept4-rollon-9x16-en.jpg",
  "b7f17a2c-8654-4f22-8205-ae629b691c3e-54-ads-sos-concept4-rollon-9x16-fr.jpg",
  "86ceddc7-35b4-428f-a3db-b23f5f849584-55-ads-15-sos-fr-mains-4x5.jpg",
  "de8ba443-1c6f-44ee-9626-4290e97b8b4a-56-ads-15-sos-fr-mains-9x16.jpg",
  "27df0279-3d0e-4a79-ac2e-06a952b5d903-57-ads-15-sos-fr-socle-4x5.jpg",
  "44d2c418-f289-4447-8a8e-28a9e1270c6c-58-ads-15-sos-fr-socle-9x16.jpg",
  "8ef9dacc-25f9-42eb-9661-d6368e6d5dd0-59-ads-15-sos-de-mains-4x5.jpg",
  "3c6c9d0e-b6f5-491e-aa51-af39744a6a6b-60-ads-15-sos-de-mains-9x16.jpg",
  "5f552a62-3d72-49f0-a83d-dd3cf5903eeb-61-ads-15-sos-de-socle-4x5.jpg",
  "4ab2c42e-b587-4744-b600-259fe8278298-62-ads-15-sos-de-socle-9x16.jpg",
  "17e1d4b7-29d4-4afc-a54e-9abf206f85fc-63-ads-15-sos-en-mains-4x5.jpg",
  "05f121c8-dde6-4266-b01f-01eb998a39bf-64-ads-15-sos-en-mains-9x16.jpg",
  "5088b127-afa6-4253-a695-8435763c3e0e-65-ads-15-sos-en-socle-4x5.jpg",
  "5534e4af-3b2e-4208-b98c-6212bacf102d-66-ads-15-sos-en-socle-9x16.jpg",
  "34f9c138-83eb-470a-bc49-0b82ccf79427-67-bf-piedssos-fr-4x5.jpg",
  "74cc4c8e-37e0-4e4c-acff-c5dcd49667cc-68-bf-piedssos-fr-9x16.jpg",
  "5cf26a9a-6b51-49d0-81eb-7038f5577092-69-bf-piedssos-de-4x5.jpg",
  "5d6a1ca7-8575-4ed1-9152-e00a0f6e44bc-70-bf-piedssos-de-9x16.jpg",
  "99502cd7-36d4-48b3-bfba-f3bfc61143e7-71-bf-piedssos-en-4x5.jpg",
  "dcc3495f-af1a-42f1-b3a8-bdda8c4082a5-72-bf-piedssos-en-9x16.jpg",
  "5b59bebf-9cd8-44d0-85aa-250b0397c8fc-73-bf-piedssos-fr-4x5-s2.jpg",
  "07b4f2bd-fdec-4dca-b5ac-ad2de9f06177-74-bf-piedssos-fr-9x16-s2.jpg",
  "6b73a960-e448-4e84-a543-60051c651e11-75-bf-piedssos-de-4x5-s2.jpg",
  "9994a4b4-8e91-4bf3-9d85-2662e134cfe6-76-bf-piedssos-de-9x16-s2.jpg",
  "d4b07a36-6831-4b30-8ad0-49a05ee72a9e-77-bf-piedssos-en-4x5-s2.jpg",
  "9e383e0d-1989-4cec-aa5c-b455e1558c89-78-bf-piedssos-en-9x16-s2.jpg",
  "4a635d9c-d57a-4ab7-b9f5-a84275a2a2d9-79-sos-avis-onguent-fr-4x5.jpg",
  "6cb87853-1c82-4ca7-8fa1-5d3616f424e6-80-sos-avis-onguent-fr-9x16.jpg",
  "4c6c812b-939f-4fa3-99db-2ada2d9d8640-81-sos-avis-rollon-fr-4x5.jpg",
  "03eaf5ff-1ad9-4157-b6a2-4180ae2ee60c-82-sos-avis-rollon-fr-9x16.jpg",
  "bc9f828f-8c49-4e8b-824e-f150d5149844-83-sos-onguent-hiver-fr-9x16-v19-talon-beau-ae.jpg",
  "727c387c-476c-41d2-9b3d-7fe3ff5a3a7c-84-sos-rollon-hiver-fr-9x16-v16-talon-beau-ae.jpg",
  "5a23c494-7d9b-419d-8908-3f484744fd34-85-sos-podologue-fr-4x5.jpg",
  "d07e3a50-dd69-47b0-a36d-b86a2fd9dd41-86-sos-podologue-fr-9x16.jpg",
];

export type Ad = { n: number; src: string; lang: "FR" | "DE" | "EN"; format: "4:5" | "9:16" | null };

/** Reads language and format from the file name ("uk" files are the English version). */
function parse(key: string, i: number): Ad {
  const name = key.slice(37).toLowerCase(); // drop the 36-character id + dash
  const lang = /-(de)\d?[-.]/.test(name) ? "DE" : /-(en|uk)\d?[-.]/.test(name) ? "EN" : "FR";
  const format = /4x5/.test(name) ? "4:5" : /9x16/.test(name) ? "9:16" : null;
  return { n: i + 1, src: u(key), lang, format };
}

export const ADS: Ad[] = AD_KEYS.map(parse);

/** Ads n° a to b (inclusive, 1-based). */
export const adRange = (a: number, b: number) => ADS.slice(a - 1, b);

export const CONCEPTS = [
  { name: "Lancement", ads: adRange(1, 12) },
  { name: "Concept 1 · « Duo SOS »", ads: adRange(13, 24) },
  { name: "Concept 2 · « Talons » et « Yuka »", ads: adRange(25, 36) },
  { name: "Concept 3 · « Roll-on »", ads: adRange(37, 42) },
  { name: "Concept 4", ads: adRange(43, 54) },
];

export const RANGE_LIFE = [
  { name: "« Mains » et « socle »", count: 12, ads: adRange(55, 66) },
  { name: "Black Friday", count: 12, ads: adRange(67, 78) },
  { name: "Avis clients", count: 4, ads: adRange(79, 82) },
  { name: "Campagne d'hiver", count: 2, ads: adRange(83, 84) },
  { name: "Podologue", count: 2, ads: adRange(85, 86) },
];

/**
 * Ad template board: concept 4, onguent, the six delivered versions.
 * Frames taken at 1 s from the final videos, at their true format
 * (1080 × 1350 and 1080 × 1920, resized to 640 px wide). Served from /public.
 */
export type TemplateVersion = { lang: "FR" | "DE" | "EN"; format: "4:5" | "9:16"; src: string };
export const TEMPLATE: TemplateVersion[] = (["FR", "DE", "EN"] as const).flatMap((lang) =>
  (["4:5", "9:16"] as const).map((format) => ({
    lang,
    format,
    src: `/swissroc/gabarit/concept4-onguent-${format === "4:5" ? "4x5" : "9x16"}-${lang.toLowerCase()}.jpg`,
  }))
);

