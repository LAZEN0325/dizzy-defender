# Dizzy Defender

<div align="center">

**防3D暈眩程式 - 透過動態圓點減輕遊戲暈眩**

[![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)](../../releases)
[![License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
[![Platform](https://img.shields.io/badge/platform-Windows-blue.svg)](https://www.microsoft.com/windows)

</div>

---

## 📖 簡介

Dizzy Defender 是一款專為減輕 3D 遊戲暈眩設計的輔助工具。透過在螢幕上顯示智慧動態圓點，提供視覺參考點，幫助大腦更好地處理快速移動的畫面，從而減輕暈眩感。

### 為什麼需要這個程式？

許多玩家在玩第一人稱射擊遊戲（FPS）或 3D 遊戲時會感到：
- 😵 頭暈、噁心
- 🤢 視覺疲勞
- 😫 無法長時間遊玩

Dizzy Defender 透過提供固定的視覺參考點，讓你的大腦有穩定的錨點，減輕這些不適感。

---

## ✨ 功能特點

### 🎯 核心功能
- **智慧螢幕偵測**：即時偵測螢幕變化，只在需要時顯示圓點
- **動態圓點系統**：根據畫面變化自動調整圓點位置
- **多種渲染模式**：Canvas 2D、WebGL、HTML 三種渲染引擎

### 🎨 自訂選項
- **圓點數量**：1-50 個，依個人需求調整
- **圓點大小**：2-20 像素，找到最舒適的大小
- **顏色與透明度**：支援多色圓點，可調整透明度
- **靈敏度調整**：控制圓點出現的靈敏度（1-50）
- **移動範圍**：設定圓點的移動範圍（0-500 像素）

### 🌍 多語言支援
支援 8 種語言介面：
- 🇹🇼 繁體中文
- 🇺🇸 English
- 🇯🇵 日本語
- 🇰🇷 한국어
- 🇩🇪 Deutsch
- 🇪🇸 Español
- 🇷🇺 Русский
- 🇸🇦 العربية

---

## 💿 安裝方式

### 方法 1：下載執行檔（推薦）

1. 前往 [Releases](../../releases) 頁面
2. 下載最新版本：`Dizzy-Defender-Setup-1.0.0.exe`
3. 執行安裝程式
4. 完成安裝後啟動程式

### 方法 2：從源碼運行

需要先安裝 [Node.js](https://nodejs.org/)（建議 18.x 或 20.x）

```bash
# 克隆專案
git clone https://github.com/yourusername/dizzy-defender.git

# 進入專案目錄
cd dizzy-defender

# 安裝依賴
npm install

# 啟動程式
npm start
```

---

## 🚀 使用說明

### 首次使用

1. **選擇語言**：啟動程式後選擇你的語言
2. **閱讀警語**：仔細閱讀重要提醒
3. **調整設定**：根據需求調整圓點設定
4. **啟動偵測**：點擊「啟動畫面偵測」

### ⚠️ 重要警語

1. **健康警告**：如使用時有身體不適，請立即停止使用
2. **遊戲相容性**：本程式需要讀取螢幕，可能被某些競技遊戲的反外掛系統誤判

### 基本操作

- **隱藏控制面板**：點擊右上角 ✕
- **系統匣選單**：右鍵點擊系統匣圖示
- **調整設定**：在控制面板調整各項參數

---

## 🖥️ 系統需求

### 最低需求
- Windows 10 (64-bit)
- 4 GB RAM
- 支援硬體加速的顯卡

### 建議需求
- Windows 11 (64-bit)
- 8 GB RAM
- 獨立顯卡

---

## 🔧 技術細節

- **框架**：Electron
- **渲染**：Canvas 2D / WebGL
- **語言**：JavaScript, HTML, CSS
- **螢幕擷取**：MediaStream API

---

## 📄 授權

本專案採用 MIT 授權

---

## 💬 支援

- 🐛 回報問題：[Issues](../../issues)
- 💡 功能建議：[Discussions](../../discussions)

---

<div align="center">

**如果這個專案對你有幫助，請給一個 ⭐ Star！**

Made with ❤️

</div>
