import { useState } from 'react';
import type { FormEvent } from 'react';

// このコンポーネントが親(App)から受け取る props の型。
// onAdd: 「追加」が押されたときに、入力された数値を親へ渡すための関数。
type Props = {
  onAdd: (value: number) => void;
};

// 数字を入力するフォーム。
// 「入力欄に今入っている文字列」だけをこのコンポーネント内の state で管理し、
// 確定した数値は onAdd を通して親に伝える。
function NumberForm({ onAdd }: Props) {
  // 入力欄の中身。<input> の値は常に「文字列」として扱われるため string 型にする。
  const [inputValue, setInputValue] = useState<string>('');

  // フォームが送信されたとき（「追加」クリック or 入力欄で Enter）の処理。
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    // フォームのデフォルト動作（ページのリロード）を止める。
    e.preventDefault();

    // 空欄、または空白だけの場合は何もしない。
    if (inputValue.trim() === '') {
      return;
    }

    // 文字列 → 数値に変換する。
    const value = Number(inputValue);

    // 数値として解釈できない場合（NaN など）は追加しない。
    // Number.isFinite は「NaN や Infinity ではない、普通の数値か」を判定する。
    if (!Number.isFinite(value)) {
      return;
    }

    // 親(App)に数値を渡して、配列への追加を依頼する。
    onAdd(value);

    // 追加できたら入力欄を空に戻し、続けて入力しやすくする。
    setInputValue('');
  };

  return (
    <form className="number-form" onSubmit={handleSubmit}>
      {/*
        制御コンポーネント:
        value を state にひも付け、onChange で state を更新する。
        こうすると「入力欄の中身」を常に React 側(state)で把握できる。
      */}
      <input
        type="number"
        className="number-input"
        placeholder="数字を入力してください"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />
      {/* form 内の button は既定で submit になる。クリックすると onSubmit が呼ばれる */}
      <button type="submit" className="add-button">
        追加
      </button>
    </form>
  );
}

export default NumberForm;
