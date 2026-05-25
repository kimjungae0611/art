export type ArtistStyle = {
  id: string;
  nameKo: string;
  periodKo: string;
  shortKo: string;
  studentPromptKo: string;
  apiPrompt: string;
  colors: string[];
};

export const artistStyles: ArtistStyle[] = [
  {
    id: "vangogh",
    nameKo: "반 고흐 느낌",
    periodKo: "후기 인상주의",
    shortKo: "움직이는 붓질과 강한 색",
    studentPromptKo:
      "소용돌이치는 붓질과 강한 노랑, 파랑을 사용해 밤하늘처럼 움직임이 느껴지는 그림으로 바꿉니다.",
    apiPrompt:
      "Restyle the uploaded image into an expressive post-impressionist artwork with swirling brush strokes, vivid yellows and blues, thick visible paint texture, and dynamic movement. If the uploaded image is a real photo or portrait, preserve the same person, face shape, expression, hair, clothing, pose, and camera framing while changing only the art style. Keep the original subject, object count, placement, background layout, and overall composition. Do not invent a new person, new face, new body, new scenery, animals, objects, or a different scene.",
    colors: ["#F4C430", "#3157A6", "#F26938"]
  },
  {
    id: "monet",
    nameKo: "모네 느낌",
    periodKo: "인상주의",
    shortKo: "부드러운 빛과 흐릿한 윤곽",
    studentPromptKo:
      "부드러운 빛과 흐릿한 윤곽을 사용해 햇살이 퍼지는 인상주의 그림처럼 바꿉니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into a gentle impressionist painting with soft natural light, broken color, airy brushwork, blurred edges, and a calm outdoor atmosphere. Preserve the original subject and layout.",
    colors: ["#9FC7D9", "#E9D8A6", "#7DAA72"]
  },
  {
    id: "munch",
    nameKo: "뭉크 느낌",
    periodKo: "표현주의",
    shortKo: "흔들리는 선과 강한 감정",
    studentPromptKo:
      "흔들리는 선, 강한 색, 불안하거나 깊은 감정이 느껴지는 표현주의 그림으로 바꿉니다.",
    apiPrompt:
      "Restyle the uploaded children's drawing into an expressionist painting inspired by late 19th century Nordic expressionism, with wavy contour lines, intense emotional color, dramatic sky-like gradients, simplified shapes, and a moody atmosphere. Keep the original drawing's exact subject, pose, object count, placement, background layout, and overall composition. Do not invent new people, faces, scenery, animals, objects, or a different scene.",
    colors: ["#D84A3A", "#283B73", "#F0A23A"]
  },
  {
    id: "renoir",
    nameKo: "르누아르 느낌",
    periodKo: "인상주의",
    shortKo: "따뜻한 색과 포근한 분위기",
    studentPromptKo:
      "따뜻한 색과 부드러운 붓질을 사용해 밝고 포근한 분위기의 그림으로 바꿉니다.",
    apiPrompt:
      "Restyle the uploaded children's drawing into a warm impressionist painting with soft rounded brushwork, rosy light, lively color, and gentle texture. Keep the original drawing's exact subject, pose, object count, placement, background layout, and overall composition. Do not invent new people, faces, scenery, animals, objects, or a different scene.",
    colors: ["#E58F88", "#F0C777", "#8FB9A8"]
  },
  {
    id: "gauguin",
    nameKo: "고갱 느낌",
    periodKo: "후기 인상주의",
    shortKo: "넓은 색면과 선명한 윤곽",
    studentPromptKo:
      "넓고 평평한 색면과 또렷한 윤곽선을 사용해 상상 속 장면처럼 표현합니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into a bold synthetist post-impressionist painting with flat areas of saturated color, strong outlines, simplified shapes, decorative rhythm, and a dreamlike scene. Keep the original subject clear.",
    colors: ["#D94F45", "#1F8A70", "#F2C14E"]
  },
  {
    id: "seurat",
    nameKo: "쇠라 느낌",
    periodKo: "점묘법",
    shortKo: "작은 점으로 만든 색",
    studentPromptKo:
      "작은 색 점들을 모아 전체 그림이 보이도록 만드는 점묘법 그림으로 바꿉니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into a pointillist painting made of many tiny colored dots, bright optical color mixing, careful composition, and a clean classroom-art look. Preserve the main shapes and subject.",
    colors: ["#2E86AB", "#F6C85F", "#6F4E7C"]
  },
  {
    id: "kandinsky",
    nameKo: "칸딘스키 느낌",
    periodKo: "추상미술",
    shortKo: "선, 원, 리듬의 추상화",
    studentPromptKo:
      "선, 원, 삼각형 같은 모양과 리듬감 있는 색을 사용해 음악처럼 느껴지는 추상화로 바꿉니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into an abstract expression with rhythmic circles, lines, triangles, balanced color blocks, playful motion, and musical energy. Preserve hints of the original drawing while making it imaginative and abstract.",
    colors: ["#E63946", "#FFD166", "#118AB2"]
  },
  {
    id: "klimt",
    nameKo: "클림트 느낌",
    periodKo: "장식미술",
    shortKo: "금빛 장식과 무늬",
    studentPromptKo:
      "금빛 색과 반복되는 장식 무늬를 더해 반짝이고 화려한 그림으로 바꿉니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into an ornate decorative painting with golden patterns, mosaic-like details, elegant repeated shapes, jewel tones, and a luminous handcrafted surface. Preserve the original subject.",
    colors: ["#D4AF37", "#6B4E16", "#1D7874"]
  },
  {
    id: "dali",
    nameKo: "달리 느낌",
    periodKo: "초현실주의",
    shortKo: "꿈처럼 낯선 장면",
    studentPromptKo:
      "현실에서는 보기 어려운 꿈속 장면처럼, 길게 늘어진 형태와 신비로운 분위기로 바꿉니다.",
    apiPrompt:
      "Restyle the uploaded children's drawing into a surrealist artwork inspired by dreamlike early 20th century surrealism, with precise painterly detail, strange perspective, elongated soft shapes, quiet desert-like light, mysterious shadows, and an imaginative dream atmosphere. Keep the original drawing's exact subject, pose, object count, placement, background layout, and overall composition. Do not add melting clocks, new faces, new animals, new objects, or a different scene unless they already exist in the original drawing.",
    colors: ["#D9A441", "#3C6E71", "#C44536"]
  },
  {
    id: "picasso",
    nameKo: "피카소 느낌",
    periodKo: "입체주의",
    shortKo: "여러 방향에서 본 모양",
    studentPromptKo:
      "얼굴과 사물을 여러 방향에서 본 것처럼 나누고, 기하학적인 모양으로 새롭게 표현합니다.",
    apiPrompt:
      "Transform the uploaded children's drawing into a cubist-inspired artwork with geometric facets, multiple viewpoints, angular shapes, expressive rearranged forms, and balanced earthy colors. Preserve the original subject in a child-friendly way.",
    colors: ["#B08968", "#457B9D", "#E9C46A"]
  }
];

export function getArtistStyle(id: string) {
  return artistStyles.find((style) => style.id === id);
}
