export const WARDROBE = {
  tops: [
    { id: 'white_tee',       label: '白T恤',   svgClass: 'top-white-tee',      thumbnail: '👕' },
    { id: 'yellow_hoodie',   label: '黄卫衣',   svgClass: 'top-yellow-hoodie',  thumbnail: '🧥' },
    { id: 'stripe_sweater',  label: '条纹毛衣', svgClass: 'top-stripe-sweater', thumbnail: '🧶' }
  ],
  bottoms: [
    { id: 'blue_skirt',   label: '蓝色短裙', svgClass: 'bottom-blue-skirt',  thumbnail: '👗' },
    { id: 'black_pants',  label: '黑色裤子', svgClass: 'bottom-black-pants', thumbnail: '👖' },
    { id: 'khaki_skirt',  label: '卡其短裙', svgClass: 'bottom-khaki-skirt', thumbnail: '🩱' }
  ],
  shoes: [
    { id: 'black_boots',   label: '黑色短靴',   svgClass: 'shoes-black-boots',   thumbnail: '👢' },
    { id: 'red_sneakers',  label: '红色运动鞋', svgClass: 'shoes-red-sneakers',  thumbnail: '👟' },
    { id: 'brown_boots',   label: '棕色长靴',   svgClass: 'shoes-brown-boots',   thumbnail: '🥾' }
  ],
  hats: [
    { id: 'green_beret', label: '绿色贝雷帽', svgClass: 'hat-green-beret', thumbnail: '🎩' },
    { id: null,          label: '无帽子',     svgClass: '',               thumbnail: '✕'  }
  ],
  bags: [
    { id: 'black_bag', label: '黑色包', svgClass: 'bag-black', thumbnail: '👜' },
    { id: null,        label: '无包',   svgClass: '',           thumbnail: '✕'  }
  ],
  glasses: [
    { id: 'yellow_glasses', label: '黄框眼镜', svgClass: 'glasses-yellow', thumbnail: '🤓' },
    { id: null,             label: '无眼镜',   svgClass: '',                thumbnail: '✕'  }
  ]
};

export const SCENES = {
  backgrounds: [
    { id: 'plain',   label: '纯色'  },
    { id: 'bedroom', label: '卧室'  },
    { id: 'street',  label: '街道'  },
    { id: 'cafe',    label: '咖啡厅' }
  ],
  decorations: []
};

export const DEFAULTS = {
  character: {
    outfit: {
      top:     'white_tee',
      bottom:  'blue_skirt',
      shoes:   'red_sneakers',
      hat:     null,
      bag:     null,
      glasses: 'yellow_glasses'
    }
  },
  scene: {
    background:  'plain',
    theme:       'default',
    decorations: []
  }
};
