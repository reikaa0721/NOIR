export const categories = ['全部', '皮具', '配饰', '香氛']

export const products = [
  {
    id: 'arc-01', name: 'The Arc 01', subtitle: '弧线手提包', category: '皮具', price: 6800,
    color: '墨黑', swatch: '#292623', image: 'arc', badge: '系列主打', dimensions: '26 × 19 × 10 cm',
    description: '一条连续的弧线从提手延伸到包身，柔化了几何轮廓。缎光小牛皮配低调的古金色锁扣，在侧光中显露细微纹理。',
    material: '小牛皮外层、羊皮内衬、古金色黄铜五金。内含一个贴袋与可拆卸肩带。',
    care: '避开潮湿与直射阳光。用柔软干布清洁，收纳时放入防尘袋。',
  },
  {
    id: 'eclipse', name: 'The Eclipse', subtitle: '蚀影太阳镜', category: '配饰', price: 2180,
    color: '烟棕', swatch: '#453127', image: 'eclipse', dimensions: '镜片 53 mm · 鼻梁 20 mm · 镜腿 145 mm',
    description: '略宽的镜框沿着眉线展开，以半透明烟棕色醋酸纤维压低轮廓的重量。镜腿内侧嵌入细窄金属芯。',
    material: '醋酸纤维镜框、烟灰色 UV400 镜片。附硬质眼镜盒及擦拭布。',
    care: '用清水与眼镜布清洁镜片。取下后将眼镜折叠并放入镜盒。',
  },
  {
    id: 'veil', name: 'The Veil', subtitle: '帷幕羊绒围巾', category: '配饰', price: 2680,
    color: '苦可可', swatch: '#493630', image: 'veil', dimensions: '180 × 35 cm',
    description: '深棕双股羊绒织成低密度斜纹，边缘保留短流苏与手工收边。自然垂落时能看见两种近似棕调交替。',
    material: '100% 羊绒，斜纹织造，短流苏。',
    care: '建议专业干洗。平铺晾干，折叠收纳。',
  },
  {
    id: 'fold', name: 'The Fold', subtitle: '折线卡夹', category: '皮具', price: 1280,
    color: '煤黑', swatch: '#36312e', image: 'fold', dimensions: '10 × 7 × 0.7 cm',
    description: '两片皮革以信封式折角交叠，中央口袋容纳纸钞。手工油边沿着轮廓保留一道轻微光泽。',
    material: '全粒面小牛皮，四个外侧卡位与一个中央夹层。',
    care: '避免装入过多卡片，以维持皮革形状。以柔软干布清洁。',
  },
  {
    id: 'trace', name: 'The Trace', subtitle: '余痕耳饰', category: '配饰', price: 1880,
    color: '古金', swatch: '#8c724c', image: 'trace', dimensions: '每只 2.8 × 1.6 cm',
    description: '同一截面沿两道弧线延展，形状随角度发生变化。细磨砂表面带有略暗的金色光泽。',
    material: '镀 18K 金黄铜，抛光内侧与磨砂外侧，925 银耳针。',
    care: '取下后用干布擦拭。避免接触香水和海水。',
  },
  {
    id: 'no-01', name: 'No. 01 · Afterlight', subtitle: '余光淡香精', category: '香氛', price: 980,
    color: '乌木', swatch: '#393531', image: 'afterlight', dimensions: '50 ml',
    description: '苦橙皮一闪而过，鸢尾根和冷杉随之浮现。干燥乌木、岩兰草与淡烟在皮肤上停留。',
    material: '淡香精。前调苦橙与雪松，中调鸢尾与冷杉，基调乌木与岩兰草。',
    care: '存放于阴凉处，远离热源与日照。',
  },
]

export const formatPrice = (value) => '¥' + new Intl.NumberFormat('zh-CN').format(value)
export const findProduct = (id) => products.find((product) => product.id === id)
export const imagePath = (name) => '/images/' + name + '.webp'
export const maxQuantity = 5
