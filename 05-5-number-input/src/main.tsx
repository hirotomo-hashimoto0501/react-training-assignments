import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// index.html の <div id="root"> に React アプリを描画する入口。
// StrictMode は開発中だけ、副作用の書き方の問題などを検出しやすくするための仕組み。
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
