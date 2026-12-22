type MusicModule = string

const musicModules = import.meta.glob<MusicModule>(
  '/src/assets/music/*.mp3',
  {
    eager: true,
    query: '?url',
    import: 'default',
  },
) as Record<string, MusicModule>

const trackTitles: Record<string, string> = {
  'dang-xinh.mp3': 'Dáng Xinh',
  'tung-ngay-yeu-em.mp3': 'Từng Ngày Yêu Em',
  'vi-dieu-gi.mp3': 'Vì Điều Gì',
  'xmas-day-em-dau.mp3': 'xmas day, em dau',
  'di-cung-anh.mp3': 'Đi Cùng Anh',
  'duong-toi-cho-em-ve.mp3': 'Đường Tôi Chở Em Về',
}

export const musicPlaylist = Object.entries(musicModules)
  .map(([path, src]) => {
    const fileName = path.split('/').pop() ?? path
    return {
      title: trackTitles[fileName] ?? fileName.replace(/\.mp3$/i, ''),
      src,
    }
  })
  .sort((first, second) => first.title.localeCompare(second.title, 'vi'))
