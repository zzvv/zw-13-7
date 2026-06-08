const hotelNames = [
  '万豪酒店', '希尔顿酒店', '洲际酒店', '喜来登酒店', '凯悦酒店',
  '香格里拉', '四季酒店', '丽思卡尔顿', '柏悦酒店', '瑞吉酒店',
  '华美达酒店', '假日酒店', '智选假日', '全季酒店', '亚朵酒店',
  '桔子水晶', '维也纳酒店', '锦江之星', '如家精选', '汉庭酒店',
  '7天优品', '格林豪泰', '莫泰168', '布丁酒店', '海友酒店'
]

const amenitiesList = [
  '免费WiFi', '免费停车', '健身房', '游泳池', 'SPA',
  '商务中心', '会议室', '洗衣服务', '接送机', '餐厅',
  '酒吧', '儿童乐园', '宠物友好', '无障碍设施', '行李寄存'
]

const roomTypes = ['大床房', '双床房', '家庭房', '套房', '豪华套房']
const platforms = ['携程', '飞猪', '去哪儿', '美团', '同程', 'Booking', '官方']
const districts = ['朝阳区', '海淀区', '浦东新区', '天河区', '南山区']

function hashCode(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash = hash & hash
  }
  return Math.abs(hash)
}

function createSeededRandom(seed) {
  let s = seed || 1
  return function() {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

function randomInt(random, min, max) {
  return Math.floor(random() * (max - min + 1)) + min
}

function randomSubset(arr, random, min, max) {
  const count = randomInt(random, min, max)
  const shuffled = [...arr].sort(() => random() - 0.5)
  return shuffled.slice(0, count)
}

export function generateHotels(city, count = 40) {
  const seedStr = `hotels_${city}_${count}`
  const seed = hashCode(seedStr)
  const random = createSeededRandom(seed)

  const hotels = []

  for (let i = 0; i < count; i++) {
    const nameIdx = randomInt(random, 0, hotelNames.length - 1)
    const hotelFullName = city + hotelNames[nameIdx]

    const star = random() > 0.5 ? randomInt(random, 3, 5) : (random() > 0.3 ? 2 : 5)
    const basePrice = star * 200 + randomInt(random, -100, 300)

    const prices = platforms.map(p => ({
      platform: p,
      price: Math.max(80, basePrice + randomInt(random, -150, 200)),
      originalPrice: basePrice + randomInt(random, 50, 300),
      breakfast: random() > 0.5,
      cancelPolicy: random() > 0.5 ? '免费取消' : '限时取消'
    })).sort((a, b) => a.price - b.price)

    const score = star >= 4 ? randomInt(random, 42, 49) / 10 : randomInt(random, 35, 47) / 10
    const reviewCount = randomInt(random, 100, 15000)

    const hotelId = 'HT' + hashCode(`${city}_${nameIdx}_${i}`).toString(36).toUpperCase().padStart(8, '0').slice(0, 10)

    hotels.push({
      id: hotelId,
      type: 'hotel',
      name: hotelFullName,
      city,
      star,
      score,
      reviewCount,
      address: city + '市' + districts[randomInt(random, 0, districts.length - 1)] + '路' + randomInt(random, 1, 999) + '号',
      distance: (random() * 10).toFixed(1) + 'km',
      amenities: randomSubset(amenitiesList, random, 3, 8),
      images: Array.from({ length: 5 }, (_, idx) =>
        `https://picsum.photos/400/300?random=${hashCode(hotelId + idx)}`
      ),
      roomType: roomTypes[randomInt(random, 0, roomTypes.length - 1)],
      prices,
      lowestPrice: prices[0].price,
      tags: randomSubset(['热销', '新开业', '商务优选', '亲子推荐', '网红打卡', '近地铁', '近机场'], random, 0, 3),
      lat: 30 + random() * 10,
      lng: 110 + random() * 20
    })
  }

  return hotels.sort((a, b) => a.lowestPrice - b.lowestPrice)
}
