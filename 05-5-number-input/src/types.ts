// 入力された数字1件分のデータ構造
// id   : 一覧描画時の key や、後から対象を特定するための一意な値
//        （同じ数字を複数回入力できるので、数字そのものは key に使えない）
// value: 入力された数字（表示する内容）
export type NumberEntry = {
  id: number;
  value: number;
};
