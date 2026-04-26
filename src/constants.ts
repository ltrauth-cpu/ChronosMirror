/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Era {
  id: string;
  name: string;
  description: string;
  prompt: string;
  yearRange: string;
}

export const ERAS: Era[] = [
  {
    id: 'rome',
    name: 'Roman Empire',
    yearRange: '27 BC - 476 AD',
    description: 'The height of imperial power, wearing elegant togas and stolas.',
    prompt: 'Ancient Roman aristocrat, wearing a finely draped white wool toga with purple border (for men) or a silk stola with Palla (for women), golden laurel crown, marble atrium background with frescoes, cinematic lighting, photorealistic.',
  },
  {
    id: 'viking',
    name: 'Viking / Anglo-Saxon',
    yearRange: '700 - 1066',
    description: 'The era of seafaring warriors and intricate Norse craftsmanship.',
    prompt: 'Viking era figure, wearing a coarse wool tunic with tablet-woven trim and a medicinal cloak fastened with a silver penannular brooch, intricate braided hair, earthy tones, campfire lighting inside a longhouse, realistic weathered textures.',
  },
  {
    id: 'medieval',
    name: 'High Medieval',
    yearRange: '1000 - 1300',
    description: 'The age of chivalry, gothic cathedrals, and feudal courts.',
    prompt: 'High medieval noble, wearing a velvet surcoat with heraldic embroidery over a linen kirtle, ornate leather belt, stone castle interior with stained glass window, soft natural lighting, realistic period accuracy.',
  },
  {
    id: 'renaissance',
    name: 'Renaissance',
    yearRange: '1450 - 1600',
    description: 'A flourish of art and humanist philosophy in Florence and beyond.',
    prompt: 'Renaissance masterpiece portrait, wearing a rich velvet doublet with slashed sleeves or a high-waisted silk gown with pearl embroidery, elaborate lace collar, sfumato technique, realistic skin, classical Italian landscape background.',
  },
  {
    id: 'mid17th',
    name: 'Mid-17th Century',
    yearRange: '1640 - 1660',
    description: 'The dramatic Cavalier and Roundhead era of the English Civil War.',
    prompt: 'Cavalier era portrait, wearing a doublet with falling lace Van Dyke collar, wide-brimmed felt hat with ostrich feather, bucket-topped boots, dramatic Chiaroscuro lighting, dark oil painting aesthetic, rich textures.',
  },
  {
    id: 'georgian',
    name: 'Georgian Era',
    yearRange: '1714 - 1830',
    description: 'The age of enlightenment, powdered wigs, and grand estates.',
    prompt: '18th-century Georgian noble, wearing a powdered wig, silk matching waistcoat and frock coat or a grand pannier dress with floral embroidery, beauty patches, porcelain skin, estate garden background, Gainsborough style.',
  },
  {
    id: 'victorian',
    name: 'Victorian Era',
    yearRange: '1837 - 1901',
    description: 'An era of industrial progress and strict social etiquette.',
    prompt: 'Victorian studio portrait, wearing a high-collared lace morning dress or a black frock coat with a silk top hat, sepia-toned daguerreotype aesthetic, grainy vintage photography, 19th-century studio backdrop, highly detailed.',
  },
  {
    id: '1920s',
    name: 'The Jazz Age',
    yearRange: '1920 - 1929',
    description: 'Flappers, jazz, and the rise of Art Deco glamour.',
    prompt: '1920s flapper or dapper gentleman, sequined fringe dress with cloche hat or sharp tuxedo with fedora, Art Deco bar interior, high-contrast black and white or sepia, film noir lighting, vintage film grain.',
  },
  {
    id: '1940s',
    name: 'The WWII Era',
    yearRange: '1940 - 1949',
    description: 'Utility fashion, victory rolls, and military-inspired structure.',
    prompt: '1940s era, wearing a structured wool utility suit with padded shoulders or a military uniform, victory roll hairstyle, matte red lipstick, cinematic wartime aesthetic, soft Technicolor palette, airfield or city street background.',
  },
  {
    id: '1960s',
    name: 'The Mod Era',
    yearRange: '1960 - 1969',
    description: 'Space age fashion, miniskirts, and psychedelic color.',
    prompt: '1960s Mod fashion, wearing a geometric vinyl shift dress or a slim-fit Chelsea suit, beehive or mop-top hair, bold primary colors, psychedelic background patterns, Ektachrome film look, optimistic retro-futurism.',
  },
];
