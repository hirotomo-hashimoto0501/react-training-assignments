import { useState } from 'react';
import NumberForm from './components/NumberForm.tsx';
import NumberList from './components/NumberList.tsx';
import './App.css';

// アプリ全体を担当するコンポーネント。
//
// この課題のポイントは「useState で配列を扱う」こと。
// 入力された数字の一覧（配列）は、フォームと一覧表示の両方から使うため、
// 2つの親である App が state として持つ（これを「state のリフトアップ」と呼ぶ）。
//   NumberForm … 数字を入力して「追加」を押す（App の配列を更新する側）
//   NumberList … 配列の中身を横一列に表示する（App の配列を読む側）
function App() {
  // numbers: これまでに入力された数字の配列。最初は空配列。
  // <number[]> は「数値の配列」という型の指定。
  const [numbers, setNumbers] = useState<number[]>([]);

  // 「追加」ボタンが押されたときに NumberForm から呼ばれる関数。
  const handleAdd = (value: number) => {
    // 【重要】state の配列は直接変更してはいけない。
    //   NG: numbers.push(value)  ← 元の配列を書き換えるだけで、React が変更に気づけず再描画されない
    //   OK: [...numbers, value]  ← 「既存の要素 + 新しい要素」で"新しい配列"を作って渡す
    //
    // (prev) => ... の形（関数形式の更新）にすると、
    // 「更新直前の最新の配列」を prev として受け取れるので、連続して呼ばれても取りこぼさない。
    setNumbers((prev) => [...prev, value]);
  };

  // 「クリア」ボタンが押されたときの処理。空の配列で置き換えるだけ。
  const handleClear = () => {
    setNumbers([]);
  };

  return (
    <main className="app">
      <div className="container">
        <h1>数字入力アプリ</h1>

        {/* props として「追加時に呼ぶ関数」を子に渡す */}
        <NumberForm onAdd={handleAdd} />

        {/* props として「表示する配列」と「クリア時に呼ぶ関数」を子に渡す */}
        <NumberList numbers={numbers} onClear={handleClear} />
      </div>
    </main>
  );
}

export default App;
