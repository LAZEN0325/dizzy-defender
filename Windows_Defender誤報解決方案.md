# 🛡️ Windows Defender 誤報解決方案

## 😅 為什麼會被誤報為病毒？

### 常見原因
1. **新的執行檔**：Windows Defender 沒見過這個程式
2. **沒有數位簽章**：未經認證的開發者
3. **Electron 打包**：使用了 Node.js 和 Chromium，行為類似某些惡意軟體
4. **螢幕擷取功能**：你的程式需要讀取螢幕（這是主要原因）

### 不是真的病毒！
- ✅ 你的程式是安全的
- ✅ 只是 Windows 太謹慎
- ✅ 很多開源軟體都有這個問題

---

## 🎯 解決方案（從簡單到完整）

---

## 方案 1：給使用者的說明（最簡單）✅

在你的 GitHub Release 和 README 加上說明：

### 📝 範例說明文字

```markdown
## ⚠️ Windows Defender 警告

### 這是誤報，程式是安全的！

由於這是新發布的程式且使用螢幕擷取功能，Windows Defender 可能會誤報為病毒。

### 如何允許執行：

#### 方法 1：允許此應用程式
1. 點擊「詳細資訊」
2. 點擊「仍要執行」

#### 方法 2：添加到排除項目
1. 開啟 Windows 安全性
2. 病毒與威脅防護 → 管理設定
3. 排除項目 → 新增排除項目
4. 選擇你下載的 .exe 檔案

### 為什麼會被誤報？
- 這是新程式，Windows 還不認識
- 程式使用螢幕擷取功能（這是核心功能）
- 沒有購買昂貴的程式碼簽章憑證

### 程式是開源的！
你可以在 GitHub 查看完整原始碼，確認沒有惡意程式：
[GitHub 連結]
```

---

## 方案 2：VirusTotal 掃描證明 ✅

### 步驟 1：上傳到 VirusTotal
1. 訪問：https://www.virustotal.com/
2. 上傳你的 .exe 檔案
3. 等待掃描完成

### 步驟 2：分享結果
在 README 加上掃描結果連結：

```markdown
## 🔒 安全性掃描

VirusTotal 掃描結果：[連結]
- 70+ 防毒軟體掃描
- 開源程式碼可供檢視
```

---

## 方案 3：提交給 Microsoft（免費）✅

### 步驟：提交誤報申訴

1. **訪問 Microsoft 安全情報網站**
   https://www.microsoft.com/en-us/wdsi/filesubmission

2. **選擇「軟體開發者」**

3. **填寫表單**：
   - File SHA-256：（執行 `certutil -hashfile your.exe SHA256`）
   - Product Name: Dizzy Defender
   - Product Version: 1.0.0
   - Developer Name: [你的名字]
   - Contact Email: [你的 Email]

4. **說明情況**（英文範例）：
   ```
   This is a legitimate screen motion sickness prevention tool for gamers.
   It uses screen capture API to detect screen changes and display reference dots.
   The program is open source and available on GitHub: [你的 GitHub 連結]
   
   This is being falsely flagged as malware. The application:
   - Uses legitimate Electron framework
   - Requires screen capture for core functionality
   - Is digitally transparent (open source)
   - Has no malicious behavior
   
   Please whitelist this application.
   ```

5. **提交後**：
   - 通常 1-3 天會收到回覆
   - 如果批准，未來的 Windows 更新會移除誤報

---

## 方案 4：購買程式碼簽章憑證（最徹底，但需要費用）💰

### 什麼是程式碼簽章？
- 數位簽章證明你的身分
- Windows 信任簽章的程式
- 不會出現警告

### 費用
- **個人開發者**：約 $100-300 USD/年
- **公司**：約 $300-500 USD/年

### 提供商
1. **Sectigo (Comodo)**
   - https://sectigo.com/
   - 約 $200/年
   - 推薦給個人開發者

2. **DigiCert**
   - https://www.digicert.com/
   - 約 $400/年
   - 較貴但知名度高

3. **GlobalSign**
   - https://www.globalsign.com/
   - 約 $300/年

### 購買步驟
1. 選擇提供商
2. 購買「Code Signing Certificate」
3. 驗證身分（需要身分證件）
4. 下載憑證
5. 使用 SignTool 簽署你的 .exe

### 簽署指令
```bash
# 安裝 Windows SDK（包含 SignTool）
# 然後執行：
signtool sign /f your-certificate.pfx /p password /t http://timestamp.digicert.com /fd sha256 your.exe
```

---

## 方案 5：建立信譽（長期方案）✅

### 隨著時間建立信譽
1. **持續更新**：定期發布新版本
2. **增加下載量**：越多人下載，Windows 會慢慢信任
3. **不要改檔名**：保持一致的檔案名稱
4. **收集好評**：讓使用者知道程式是安全的

---

## 🎯 推薦方案組合

### 免費方案（推薦給個人開發者）✅

1. **在 README 說明**
   ```markdown
   ⚠️ Windows Defender 可能誤報，這是正常的
   程式是開源且安全的
   ```

2. **上傳到 VirusTotal**
   ```markdown
   🔒 VirusTotal 掃描：[連結]
   ```

3. **提交誤報給 Microsoft**
   ```
   填寫表單申訴
   ```

4. **在 Release 頁面加上詳細說明**
   ```markdown
   ### 如何信任這個程式
   1. 查看開源程式碼
   2. VirusTotal 掃描結果
   3. 手動添加到排除項目
   ```

### 付費方案（適合商業使用）💰

1. **購買程式碼簽章憑證**（$200-400/年）
2. **簽署所有發布的 .exe**
3. **不會再有警告**

---

## 📝 README 範例文字

在你的 README.md 加上這段：

```markdown
## 🛡️ 安全性說明

### Windows Defender 警告

首次執行時，Windows Defender 可能會顯示警告。**這是誤報**。

#### 為什麼會這樣？
- ✅ 程式使用螢幕擷取功能（核心功能）
- ✅ 新發布的程式，Windows 還不認識
- ✅ 尚未購買昂貴的程式碼簽章憑證

#### 程式是安全的證明：
- 🔓 **完全開源**：所有程式碼都可以檢視
- 🔒 **VirusTotal 掃描**：[掃描結果連結]
- 📖 **透明開發**：所有更新都在 GitHub 上

#### 如何允許執行：

**方法 1：點擊「詳細資訊」→「仍要執行」**

**方法 2：添加到排除項目**
1. 開啟「Windows 安全性」
2. 病毒與威脅防護 → 管理設定
3. 排除項目 → 新增排除項目
4. 選擇 Dizzy Defender 的 .exe 檔案

#### 不放心？
- 查看 [完整原始碼](你的 GitHub 連結)
- 查看 [VirusTotal 掃描結果](連結)
- 加入我們的 [Discord](連結) 詢問問題

### 其他防毒軟體
某些防毒軟體（如 Avast、AVG）也可能誤報，處理方式類似。
```

---

## 📋 GitHub Release 說明範例

```markdown
## 下載

### 安裝版
- [Dizzy-Defender-Setup-1.0.0.exe](連結)

### 免安裝版
- [Dizzy-Defender-1.0.0-Portable.exe](連結)

## ⚠️ 重要：Windows 安全性警告

Windows Defender 可能會誤報此程式。這是因為：
1. 程式使用螢幕擷取功能
2. 新發布的程式
3. 沒有購買昂貴的程式碼簽章

### 這是安全的！證明：
- ✅ 完全開源
- ✅ VirusTotal: [掃描結果](連結)
- ✅ 無惡意行為

### 如何執行：
點擊「詳細資訊」→「仍要執行」

或添加到 Windows Defender 排除項目。

詳細說明請看 [README](連結)。
```

---

## 🔒 VirusTotal 使用教學

### 步驟 1：掃描檔案
1. 訪問 https://www.virustotal.com/
2. 點擊「FILE」
3. 選擇你的 .exe 檔案
4. 上傳並等待

### 步驟 2：查看結果
- **Security vendors' analysis**：會顯示多少防毒軟體認為有問題
- 理想情況：0/70 或很少數誤報
- 某些防毒軟體比較敏感

### 步驟 3：分享連結
- 複製結果頁面連結
- 加到你的 README 和 Release 說明

---

## 💡 長期解決方案

### 1-2 週內
- [x] 在 README 說明
- [x] 上傳 VirusTotal
- [x] 提交誤報給 Microsoft
- [x] 在 Release 加上詳細說明

### 1-2 個月內
- [ ] 收集使用者回饋
- [ ] 持續更新程式
- [ ] 建立社群信任

### 長期
- [ ] 考慮購買程式碼簽章（如果預算允許）
- [ ] 隨著下載量增加，信譽會提升

---

## 🎯 最佳實踐

### 對使用者誠實
```
不要說「絕對沒問題」
而是說「這是開源程式，你可以檢視所有程式碼」
```

### 提供多種驗證方式
```
- 開源程式碼
- VirusTotal 掃描
- 社群回饋
```

### 建立透明度
```
- 定期更新
- 回應 Issues
- 活躍的社群
```

---

## ❓ 常見問題

### Q: 一定要買程式碼簽章嗎？
**A**: 不一定。很多開源專案都沒有簽章，只要誠實說明就好。

### Q: 所有防毒軟體都會報毒嗎？
**A**: 不一定。主要是 Windows Defender、Avast、AVG 比較敏感。

### Q: 提交給 Microsoft 會批准嗎？
**A**: 如果程式真的安全，通常會批准。但可能需要 1-3 天。

### Q: VirusTotal 顯示幾個誤報正常？
**A**: 70+ 個防毒引擎中，有 1-3 個誤報是正常的。

---

## 📞 需要幫助？

如果遇到問題：
1. 檢查 VirusTotal 結果
2. 在 README 加上清楚說明
3. 提交誤報給 Microsoft
4. 考慮長期購買簽章憑證

---

## ✅ 完成清單

發佈前：
- [ ] 上傳到 VirusTotal
- [ ] 在 README 加上安全性說明
- [ ] 在 Release 說明中解釋
- [ ] 提交誤報給 Microsoft
- [ ] （選用）購買程式碼簽章

---

**記住**：這不是你的問題，這是所有新程式的常見狀況。誠實、透明、開源是最好的解決方式！🛡️
