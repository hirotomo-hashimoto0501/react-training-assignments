import NumberList from './components/NumberList.tsx';
import './App.css';

// アプリ全体のレイアウトを担当するコンポーネント。
// 数字の管理（state）や入力処理は NumberList に任せ、
// ここでは見出しと配置だけを決める（04-react-todo と同じ役割分担）。
function App() {
  return (
    <main className="app">
      <div className="container">
        <h1>数字入力アプリ</h1>
        <NumberList />
      </div>
    </main>
  );
}

export default App;
