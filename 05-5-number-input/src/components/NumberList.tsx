import { useState } from 'react';
import NumberInput from './NumberInput';
import NumberItem from './NumberItem';
import type { NumberEntry } from '../types';

// この課題のポイントは「useState で配列を扱う」こと。
// 入力された数字の一覧（配列）は、このコンポーネントが一元管理する。
//   NumberInput … 数字を入力して「追加」を押す（配列を更新する依頼を出す側）
//   NumberItem  … 配列の1要素を表示する（配列を読む側）
function NumberList() {
  // 入力された数字の配列。最初は空配列。
  // <NumberEntry[]> は「NumberEntry 型の配列」という型の指定。
  const [numbers, setNumbers] = useState<NumberEntry[]>([]);

  // 数字を追加する関数（NumberInput から呼ばれる）
  const handleAddNumber = (value: number): void => {
    // id は crypto.randomUUID() で作る。呼ぶたびに重複しない文字列が返るため、
    // 「連番を数える state」を別に持つ必要がない。
    // （連番を state で持つと、同じ描画の間に2回呼ばれたとき古い値を使ってしまい、
    //   同じ id が2つできる恐れがある。UUID ならその心配がない）
    const newEntry: NumberEntry = { id: crypto.randomUUID(), value };

    // 【重要】state の配列は直接変更してはいけない。
    //   NG: numbers.push(newEntry)  ← 元の配列を書き換えるだけで、React が変更に気づけず再描画されない
    //   OK: [...prevNumbers, newEntry] ← 「既存の要素 + 新しい要素」で"新しい配列"を作って渡す
    //
    // (prevNumbers) => ... の形（関数形式の更新）にすると、
    // 「更新直前の最新の配列」を受け取れるので、連続して呼ばれても取りこぼさない。
    setNumbers((prevNumbers) => [...prevNumbers, newEntry]);
  };

  // 入力された数字をすべて消す関数。空の配列で置き換えるだけ。
  const handleClear = (): void => {
    setNumbers([]);
  };

  return (
    <div className="number-list-wrapper">
      <NumberInput onAdd={handleAddNumber} />

      <div className="list-header">
        {/* 配列の長さ（length）で件数を表示する */}
        <p className="list-count">入力された数字（{numbers.length}件）</p>

        {/* 1件もないときはクリアする意味がないので、ボタンを非表示にする */}
        {numbers.length > 0 && (
          <button type="button" className="clear-button" onClick={handleClear}>
            クリア
          </button>
        )}
      </div>

      <div className="list-box">
        {numbers.length === 0 ? (
          // 配列が空のときの表示
          <p className="list-empty">まだ数字がありません</p>
        ) : (
          // 配列があるときは map で1要素ずつ NumberItem に変換して並べる。
          // 横一列の並びは CSS（flex）で実現している（App.css の .number-list を参照）。
          <ul className="number-list">
            {numbers.map((entry) => (
              // key: React がリストの各要素を区別するための一意な値。
              // 同じ数字を複数回入力できるため、数字ではなく UUID の id を使う。
              <NumberItem key={entry.id} entry={entry} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default NumberList;
