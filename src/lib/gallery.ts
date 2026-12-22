export interface GallerySlide {
    id: string;
    mediaType: "IMAGE" | "VIDEO";
    mediaUrl: string;
    thumbnailUrl?: string;
    imageUrl?: string;
    srcset?: string; // le misure scaricate, perché il browser scelga la più adatta
    previewUrl?: string; // l'anteprima dei link alla pagina della foto, in JPEG
    width?: number;
    height?: number;
    color?: string; // colore dominante, come fondo mentre la foto si carica
    permalink: string;
    timestamp?: string; // data e didascalia del post da cui viene la foto
    caption?: string;
    alt: string;
}

export interface GalleryPost {
    permalink: string;
    anchor: string; // l'ancora del post in Foto e video, per arrivarci dalla galleria in home
    date: string; // AAAA-MM-GG, per le sezioni dei mesi
    published: string; // data e ora con il fuso (ISO 8601), per <time datetime> e datePublished: Google vuole il fuso (dal 13/11/2026)
    paragraphs: string[]; // la didascalia, senza hashtag
    slides: GallerySlide[];
}

// Le foto di Instagram, scaricate prima della build da scripts/instagram.mjs; `null` se non è mai riuscito a
// leggere il feed (la galleria allora rimanda solo al profilo)
const data = import.meta.glob<{ slides: GallerySlide[] | null }>("/src/lib/content/instagram.json", { eager: true, import: "default" });

const slides: GallerySlide[] | null = Object.values(data)[0]?.slides ?? null;

// Il testo alternativo viene dalla didascalia, uguale per tutte le foto di un post: in un post con più foto ognuna dice anche
// quale è («…, foto 2 di 5», dal 22/12/2026), così chi usa un lettore di schermo e Google Immagini non trovano sette volte lo stesso testo
export const gallery: GallerySlide[] | null =
    slides?.map((slide) => {
        const post = slides.filter(({ permalink }) => permalink === slide.permalink);
        return post.length > 1 ? { ...slide, alt: `${slide.alt.replace(/[.…]$/, "")}, foto ${post.indexOf(slide) + 1} di ${post.length}` } : slide;
    }) ?? null;

// La didascalia di un post da leggere: senza hashtag, divisa in paragrafi (nella pagina Foto e video e nella sua finestra)
export const captionParagraphs = (caption = "") =>
    caption
        .replace(/#\S+/g, "")
        .split(/\n\s*\n/)
        .map((paragraph) => paragraph.trim())
        .filter(Boolean);

// L'ancora di un post in Foto e video: il codice del post nell'indirizzo di Instagram (https://www.instagram.com/p/<codice>/)
export const postAnchor = (permalink: string) => `post-${permalink.split("/").filter(Boolean).pop()}`;

// La pagina di una foto o di un video (dal 12/11/2026): un indirizzo per ognuno, che si condivide e porta lì
export const slidePath = (slide: GallerySlide) => `/associazione/mediateca/${slide.id}`;

// Le foto raggruppate per post, dal più recente come su Instagram: ogni post ha la sua data e la sua didascalia, divisa in paragrafi
export const galleryPosts: GalleryPost[] = Object.values(Object.groupBy(gallery ?? [], ({ permalink }) => permalink))
    .filter((slides) => slides![0].timestamp)
    .map((slides) => {
        const [{ permalink, timestamp, caption }] = slides!;
        return {
            permalink,
            anchor: postAnchor(permalink),
            date: timestamp!.slice(0, 10),
            // Instagram scrive il fuso senza i due punti (+0000), che Google non accetta
            published: timestamp!.replace(/([+-]\d{2})(\d{2})$/, "$1:$2"),
            paragraphs: captionParagraphs(caption),
            slides: slides!
        };
    });
