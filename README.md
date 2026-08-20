# DSH 臺灣繁體中文外掛

這是 DeepSeek Harness Web 的獨立替換式語言外掛。安裝後，Bundle 會停用官方 `locale` 提供者，改由此外掛提供相同的 `ctx.locale` 服務、簡體中文、英文與臺灣繁體中文翻譯；外掛不修改 DeepSeek Harness 原始碼。

## 安裝

建議安裝已驗證的固定版本，避免日後 `main` 更新後與舊版 DSH 不相容：

```powershell
dsh plugin --profile web add github:hi18aa/dsh-client-locale-zh-tw#v0.1.0
dsh web
```

從本機 checkout 安裝：

```powershell
dsh plugin --profile web add C:\path\to\dsh-client-locale-zh-tw
dsh web
```

安裝、移除或更新 Bundle 後必須重新啟動 Web Profile。

## 相容版本

外掛版本與已實測 DSH 版本記錄在 [COMPATIBILITY.md](COMPATIBILITY.md)。既有 Git 標籤不會移動；新版 DSH 若需要調整外掛，會發布新的外掛版本，舊版使用者仍可安裝原本的標籤。

## 移除

```powershell
dsh plugin --profile web remove dsh-client-locale-zh-tw
```

重新啟動後，官方 `locale` 提供者會自動恢復。

## 行為與限制

- 語言選擇保存在目前瀏覽器的 `localStorage`，不會修改 `$DSH_HOME/settings.yaml`，因此移除外掛不會留下官方 DSH 無法解析的 `zh-TW` 設定。
- 語言偏好不會跨瀏覽器或跨裝置同步。
- 瀏覽器語言為 `zh-TW`、`zh-Hant`、`zh-HK` 或 `zh-MO` 時，首次開啟會自動選擇臺灣繁體中文。
- DSH 新增介面文字後，尚未翻譯的 key 會暫時退回英文，直到此外掛更新字典。
- 外掛實作目前 DSH Web 使用的 `ctx.locale` 介面；DSH 若變更該介面，外掛必須同步更新。

## 開發

```powershell
pnpm install
pnpm run check
```

儲存庫提交已建置的 `lib/`，且沒有 `prepare` 安裝腳本，因此從 GitHub 安裝時不需要設定 pnpm `allowBuilds`。
