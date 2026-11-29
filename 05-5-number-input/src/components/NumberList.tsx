// 親(App)から受け取る props の型。
// numbers: 表示する数字の配列 / onClear: 「クリア」が押されたときに呼ぶ関数
type Props = {
  numbers: number[];
  onClear: () => void;
};

// 入力された数字を横一列に表示するコンポーネント。
// 自分では state を持たず、受け取った props を表示するだけ（表示専用）。
function NumberList({ numbers, onClear }: Props) {
  return (
    <section>
      <div className="list-header">
        {/* 配列の長さ(length)で件数を表示する */}
        <p className="list-count">入力された数字（{numbers.length}件）</p>

        {/* 1件もないときはクリアする意味がないので、ボタンを非表示にする */}
        {numbers.length > 0 && (
          <button type="button" className="clear-button" onClick={onClear}>
            クリア
          </button>
        )}
      </div>

      <div className="list-box">
        {numbers.length === 0 ? (
          // 配列が空のときの表示
          <p className="list-empty">まだ数字がありません</p>
        ) : (
          // 配列があるときは map で1要素ずつ <li> に変換して並べる。
          // 横一列の並びは CSS(flex)で実現している（App.css の .number-list を参照）。
          <ul className="number-list">
            {numbers.map((num, index) => (
              // key は React が「どの要素がどれか」を見分けるための目印。
              // 同じ数字を複数回入力できる（値が重複する）ため、値は key に使えない。
              // この一覧は「末尾に追加」「全削除」しかなく途中の並びが変わらないので、
              // index を key にしても問題ない。
              // （途中の削除や並べ替えがあるなら、要素ごとに一意な id を持たせるべき）
              <li key={index} className="number-item">
                {num}
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}

export default NumberList;
