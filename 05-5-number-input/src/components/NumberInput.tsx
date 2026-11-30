import { useState } from 'react';
import type { KeyboardEvent } from 'react';

type NumberInputProps = {
  // 数字の追加処理は状態を持つ親（NumberList）に任せ、
  // この関数を呼び出すだけにすることで責務を分離する
  onAdd: (value: number) => void;
};

// 数字を入力する欄と「追加」ボタンのコンポーネント。
function NumberInput({ onAdd }: NumberInputProps) {
  // 入力欄の値はこのコンポーネント内だけで完結するローカルな状態。
  // <input> の値は数字を入力していても「文字列」として扱われるため string 型にする。
  const [text, setText] = useState<string>('');

  const handleAdd = (): void => {
    // 空文字（または空白のみ）は追加しない
    if (text.trim() === '') {
      return;
    }

    // 文字列 → 数値に変換する
    const value = Number(text);

    // 数値として解釈できない場合（NaN など）は追加しない。
    // Number.isFinite は「NaN や Infinity ではない、普通の数値か」を判定する。
    if (!Number.isFinite(value)) {
      return;
    }

    // 親（NumberList）に数値を渡して、配列への追加を依頼する
    onAdd(value);
    setText(''); // 追加後は入力欄をクリアして、続けて入力しやすくする
  };

  // Enter キーでも追加できるようにする
  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>): void => {
    if (event.key === 'Enter') {
      handleAdd();
    }
  };

  return (
    <div className="input-area">
      {/*
        制御コンポーネント:
        value を state にひも付け、onChange で state を更新する。
        こうすると「入力欄の中身」を常に React 側（state）で把握できる。
      */}
      <input
        type="number"
        placeholder="数字を入力してください"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button type="button" onClick={handleAdd}>
        追加
      </button>
    </div>
  );
}

export default NumberInput;
