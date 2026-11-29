import flower1 from "./flowers/flower-1.png";
import flower2 from "./flowers/flower-2.png";
import flower3 from "./flowers/flower-3.png";
import flower4 from "./flowers/flower-4.png";
import flower5 from "./flowers/flower-5.png";
import flower6 from "./flowers/flower-6.png";
import flower7 from "./flowers/flower-7.png";
import flower8 from "./flowers/flower-8.png";
import flower9 from "./flowers/flower-9.png";
import flower10 from "./flowers/flower-10.png";

import pressed1 from "./pressed_flowers/pressed_flower-1.png";
import pressed2 from "./pressed_flowers/pressed_flower-2.png";
import pressed3 from "./pressed_flowers/pressed_flower-3.png";
import pressed4 from "./pressed_flowers/pressed_flower-4.png";
import pressed5 from "./pressed_flowers/pressed_flower-5.png";
import pressed6 from "./pressed_flowers/pressed_flower-6.png";
import pressed7 from "./pressed_flowers/pressed_flower-7.png";

import tape1 from "./masking_tapes/masking_tapes-1.png";
import tape2 from "./masking_tapes/masking_tapes-2.png";
import tape3 from "./masking_tapes/masking_tapes-3.png";
import tape4 from "./masking_tapes/masking_tapes-4.png";

import clip1 from "./paper_clips/paper-clip-1.png";
import clip2 from "./paper_clips/paper-clip-2.png";
import clip3 from "./paper_clips/paper-clip-3.png";

import stain1 from "./coffee_stain/coffee-stain-1.png";
import stain2 from "./coffee_stain/coffee-stain-2.png";
import stain3 from "./coffee_stain/coffee-stain-3.png";
import stain4 from "./coffee_stain/coffee-stain-4.png";

import ribbon1 from "./ribbions/ribbon-1.png";
import ribbon2 from "./ribbions/ribbon-2.png";
import ribbon3 from "./ribbions/ribbon-3.png";
import ribbon4 from "./ribbions/ribbon-4.png";

import seal1 from "./seal/seal-1.png";
import seal2 from "./seal/seal-2.png";
import seal3 from "./seal/seal-3.png";

import boquet1 from "./boquet/boquet-1.png";
import boquet2 from "./boquet/boquet-2.png";
import boquet3 from "./boquet/boquet-3.png";
import boquet4 from "./boquet/boquet-4.png";
import boquet5 from "./boquet/boquet-5.png";
import boquet6 from "./boquet/boquet-6.png";
import boquet7 from "./boquet/boquet-7.png";

import envelope1 from "./envelope/envelope1.png";
import envelope2 from "./envelope/envelope2.png";
import envelope3 from "./envelope/envelope3.png";
import envelope4 from "./envelope/envelope4.png";
import envelope5 from "./envelope/envelope5.png";
import envelope6 from "./envelope/envelope6.png";

import page1 from "./page/page1.jpg";
import page2 from "./page/page2.jpg";
import page3 from "./page/page3.jpg";
import page4 from "./page/page4.jpg";
import page5 from "./page/page5.jpg";
import page6 from "./page/page6.jpg";
import page7 from "./page/page7.jpg";
import page8 from "./page/page8.jpg";

import polaroid1 from "./polaroid/polaroid1.png";
import polaroid2 from "./polaroid/polaroid2.png";
import polaroid3 from "./polaroid/polaroid3.png";
import polaroid4 from "./polaroid/polaroid4.png";
import polaroid5 from "./polaroid/polaroid5.png";

import illustration1 from "./illustrations/illustration1.png";
import illustration2 from "./illustrations/illustration2.png";
import illustration3 from "./illustrations/illustration3.png";
import illustration4 from "./illustrations/illustration4.png";
import illustration5 from "./illustrations/illustration5.png";

export const Flowers = {
  flower1, flower2, flower3, flower4, flower5,
  flower6, flower7, flower8, flower9, flower10,
};

export const PressedFlowers = {
  pressed1, pressed2, pressed3, pressed4, pressed5, pressed6, pressed7,
};

export const Tapes = { tape1, tape2, tape3, tape4 };

export const Clips = { clip1, clip2, clip3 };

export const Coffee = { stain1, stain2, stain3, stain4 };

export const Ribbon = { ribbon1, ribbon2, ribbon3, ribbon4 };

export const Seals = { seal1, seal2, seal3 };

export const Bouquets = {
  boquet1, boquet2, boquet3, boquet4, boquet5, boquet6, boquet7,
};

export const Envelopes = {
  envelope1, envelope2, envelope3, envelope4, envelope5, envelope6,
};

export const Pages = {
  page1, page2, page3, page4, page5, page6, page7, page8,
};

export const Polaroids = {
  polaroid1, polaroid2, polaroid3, polaroid4, polaroid5,
};

export const Illustrations = {
  illustration1, illustration2, illustration3, illustration4, illustration5,
};

export function getRandomFlower() {
  const keys = Object.keys(Flowers);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  return Flowers[randomKey];
}
