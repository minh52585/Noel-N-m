export type MemoryPhoto = {
  src: string
  alt: string
}

const imageBase = `${import.meta.env.BASE_URL}images`

export const siteConfig = {
  letter: {
    // Add your own lines here. Leave the array empty to show the gentle placeholder.
    content: [] as string[],
    placeholder:
      'Giáng sinh tới rồi nè! Đây là giáng sinh đầu tiên của tớ và cậu. Cảm ơn cậu vì đã xuất hiện trong cuộc đời mình, và xin lỗi vì đã có những lần tớ chưa đủ tinh tế với cậu, mong cậu bỏ qua cho những lúc tớ chưa biết cách yêu thương cậu cho đúng. Ở trang tiếp theo là tất cả những gì tớ muốn nói cùng một món quà nhỏ dành cho cậu.',
  },
  memories: {
    heading: 'Cây thông kỷ niệm',
    photos: [
      { src: `${imageBase}/bo-hoa-dac-biet.webp`, alt: 'Bó hoa đặc biệt' },
      { src: `${imageBase}/bo-hoa.webp`, alt: 'Bó hoa' },
      { src: `${imageBase}/cong-vien.webp`, alt: 'Công viên' },
      { src: `${imageBase}/dang-iu.webp`, alt: 'Đáng iu' },
      { src: `${imageBase}/ho-guom.webp`, alt: 'Hồ Gươm' },
    ] satisfies MemoryPhoto[],
  },
  thankYou: {
    // Add your own lines here. Leave the array empty to show the gentle placeholder.
    content: [] as string[],
    placeholder:
      'Cảm ơn vì đã ghé qua và chọn ở lại trò chuyện với mình giữa những ngày cuối năm se lạnh này. Dù tụi mình mới quen nhau chưa lâu, nhưng từng cuộc nói chuyện, từng góc nhìn và cả những lần vô tình hiểu ý nhau lại khiến mình thấy dễ chịu đến lạ. Ngoài kia có rất nhiều người đi qua, nhưng mình vẫn thật sự thích cảm giác được lắng nghe và chờ đợi tin nhắn từ một người như cậu . Với mình, đây chẳng phải là lời cảm ơn khép lại một năm cũ, mà giống như một dấu mốc nhỏ dịu dàng cho một khởi đầu vẫn còn đang viết tiếp. Mong mùa Giáng sinh này sẽ ôm lấy cậu thật nhẹ nhàng, và hy vọng từ đây về sau, tụi mình sẽ còn có thêm thật nhiều những buổi trò chuyện ấm áp như thế nữa—để mình có thêm cơ hội hiểu cậu nhiều hơn.',
  },
  finalGift: {
    // Add the final photo path here when ready.
    image: '',
    imageAlt: '',
    letter:
      'Nếu cậu đã đi tới cuối bức thư này, thì hãy ra ngoài chỗ trọ cậu ngõ 72/1 Nguyễn Trãi đi nhé. Tớ đang ở đây, mang theo chút ấm áp và chờ cậu.',
    signature: '',
  },
}
