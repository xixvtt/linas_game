export const WARDROBE = {
  body_base: [
    { id: 'lina_base', label: 'Lina', layer: 'body_base', svgClass: 'body-base', thumbnail: null }
  ],
  glasses: [
    { id: 'yellow_glasses', label: '黄框眼镜', layer: 'glasses', svgClass: 'glasses-yellow', thumbnail: '👓' },
    { id: 'none_glasses', label: '无眼镜', layer: 'glasses', svgClass: '', thumbnail: '✕' }
  ],
  top: [
    { id: 'white_tee', label: '白T恤', layer: 'top', svgClass: 'top-white-tee', thumbnail: '👕' },
    { id: 'yellow_hoodie', label: '黄卫衣', layer: 'top', svgClass: 'top-yellow-hoodie', thumbnail: '🧥' },
    { id: 'stripe_sweater', label: '条纹毛衣', layer: 'top', svgClass: 'top-stripe-sweater', thumbnail: '🧶' }
  ],
  bottom: [
    { id: 'blue_skirt', label: '蓝色短裙', layer: 'bottom', svgClass: 'bottom-blue-skirt', thumbnail: '👗' },
    { id: 'black_pants', label: '黑色裤子', layer: 'bottom', svgClass: 'bottom-black-pants', thumbnail: '👖' },
    { id: 'khaki_skirt', label: '卡其短裙', layer: 'bottom', svgClass: 'bottom-khaki-skirt', thumbnail: '🩱' }
  ],
  shoes: [
    { id: 'black_boots', label: '黑色短靴', layer: 'shoes', svgClass: 'shoes-black-boots', thumbnail: '👢' },
    { id: 'red_sneakers', label: '红色运动鞋', layer: 'shoes', svgClass: 'shoes-red-sneakers', thumbnail: '👟' },
    { id: 'brown_boots', label: '棕色长靴', layer: 'shoes', svgClass: 'shoes-brown-boots', thumbnail: '🥾' }
  ],
  hat: [
    { id: 'green_beret', label: '绿色贝雷帽', layer: 'hat', svgClass: 'hat-green-beret', thumbnail: '🎩' },
    { id: 'none_hat', label: '无帽子', layer: 'hat', svgClass: '', thumbnail: '✕' }
  ],
  bag: [
    { id: 'black_bag', label: '黑色包', layer: 'bag', svgClass: 'bag-black', thumbnail: '👜' },
    { id: 'none_bag', label: '无包', layer: 'bag', svgClass: '', thumbnail: '✕' }
  ]
};

export const DEFAULTS = {
  body_base: 'lina_base',
  glasses: 'yellow_glasses',
  top: 'white_tee',
  bottom: 'blue_skirt',
  shoes: 'black_boots',
  hat: 'none_hat',
  bag: 'none_bag'
};

export const LAYER_ORDER = ['body_base', 'bottom', 'top', 'shoes', 'bag', 'glasses', 'hat'];
