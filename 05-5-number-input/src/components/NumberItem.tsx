import type { NumberEntry } from '../types';

type NumberItemProps = {
  // 表示対象の数字1件分のデータ
  entry: NumberEntry;
};

// 数字を1件だけ表示するコンポーネント。
// state は持たず、受け取ったデータを表示するだけの「見た目担当」。
function NumberItem({ entry }: NumberItemProps) {
  return <li className="number-item">{entry.value}</li>;
}

export default NumberItem;
