// 入力された数字1件分のデータ構造
// id   : 一覧描画時の key や、後から対象を特定するための一意な値
//        （同じ数字を複数回入力できるので、数字そのものは key に使えない）
//        crypto.randomUUID() で作る文字列（例: "3b241101-e2bb-4255-8caf-4136c566a962"）
// value: 入力された数字（表示する内容）
export type NumberEntry = {
  id: string;
  value: number;
};
