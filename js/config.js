// Sprite filename (without .png) is used as item id.
// Adding a new item = add one entry here + drop the PNG in assets/sprites/.

export const WARDROBE = {
  tops: [
    { id: '50_top_tee_white',      label: '白T恤',   thumbnail: '👕' },
    { id: '50_top_hoodie_yellow',  label: '黄卫衣',  thumbnail: '🧥' },
    { id: '50_top_striped',        label: '条纹毛衣', thumbnail: '🧶' },
    { id: '50_top_pink_blouse',    label: '粉色衬衫', thumbnail: '🌸' },
    { id: '50_top_plaid_shirt',    label: '格子衬衫', thumbnail: '🟥' },
    { id: '50_top_cream_lace',     label: '蕾丝上衣', thumbnail: '🤍' },
  ],
  bottoms: [
    { id: '40_bottom_denim_skirt', label: '牛仔裙',  thumbnail: '👗' },
    { id: '40_bottom_black_pants', label: '黑色裤子', thumbnail: '👖' },
    { id: '40_bottom_khaki_shorts',label: '卡其短裤', thumbnail: '🩳' },
    { id: '40_bottom_pink_skirt',  label: '粉色裙',  thumbnail: '🩷' },
    { id: '40_bottom_light_jeans', label: '浅色牛仔', thumbnail: '👖' },
  ],
  shoes: [
    { id: '45_shoes_black',          label: '黑色鞋',  thumbnail: '👟' },
    { id: '45_shoes_sneakers',       label: '运动鞋',  thumbnail: '👟' },
    { id: '45_shoes_boots',          label: '靴子',    thumbnail: '👢' },
    { id: '45_shoes_white_sneakers', label: '白色鞋',  thumbnail: '⬜' },
    { id: '45_shoes_heels_red',      label: '红色高跟', thumbnail: '👠' },
  ],
  glasses: [
    { id: '60_acc_glasses',        label: '眼镜',    thumbnail: '🤓' },
    { id: null,                    label: '无眼镜',  thumbnail: '✕'  },
  ],
  hats: [
    { id: '65_acc_bucket_hat',     label: '渔夫帽',  thumbnail: '🎩' },
    { id: null,                    label: '无帽子',  thumbnail: '✕'  },
  ],
  bags: [
    { id: '70_acc_chain_bag',      label: '链条包',  thumbnail: '👜' },
    { id: null,                    label: '无包',    thumbnail: '✕'  },
  ],
};

export const SCENES = {
  backgrounds: [
    { id: 'plain',   label: '纯色'   },
    { id: 'bedroom', label: '卧室'   },
    { id: 'street',  label: '街道'   },
    { id: 'cafe',    label: '咖啡厅'  },
  ],
  decorations: [],
};

export const DEFAULTS = {
  character: {
    outfit: {
      top:     '50_top_tee_white',
      bottom:  '40_bottom_denim_skirt',
      shoes:   '45_shoes_black',
      glasses: '60_acc_glasses',
      hat:     null,
      bag:     null,
    },
  },
  scene: {
    background:  'plain',
    theme:       'default',
    decorations: [],
  },
};
