export interface PolaroidItem {
  id: string;
  caption: string;
  tag: string;
  backNote: string;
  time: string;
  gradient: string;
}

export const DESK_POLAROID: PolaroidItem = {
  id: 'blue-hour',
  caption: '退潮前的海 · 点击翻面',
  tag: '22°N · BLUE HOUR',
  time: '18:42',
  backNote: '“走了一条完全没走过的巷子，尽头刚好撞见天黑前最后十分钟的蓝调时刻。”',
  gradient: 'linear-gradient(180deg, #1b3b4b 0%, #3d6b7c 45%, #c78b63 78%, #262d36 100%)',
};

export const DESK_AUDIO = {
  title: '深夜海浪 / 雨声',
  subtitle: 'Web Audio 实时合成 · 零音频依赖',
};
