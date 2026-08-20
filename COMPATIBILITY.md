# DSH 版本相容性

此外掛使用獨立版本號。每個外掛 Git 標籤對應一組已實際驗證的 DeepSeek Harness 版本；未列出的組合不代表無法使用，只代表尚未完成相同層級的驗證。

## 已驗證組合

| 外掛版本 | DSH 官方標籤 | DSH commit | 驗證平台 | 結果 |
| --- | --- | --- | --- | --- |
| `v0.1.0` | `dsh-v0.1.0-rc.8` | `141eb6fef83422698aef7a981029e843e8161534` | Windows | 已從公開 GitHub 儲存庫安裝，並確認官方 `locale` 停用、`locale-zh-tw` 插入 Web Profile。 |

macOS 與 Linux 尚未完成實機驗證，因此目前不列為已驗證平台。此外掛沒有平台專用程式碼或原生套件，但這項結構性判斷不能取代實際安裝結果。

## 安裝指定版本

```sh
dsh plugin --profile web add github:hi18aa/dsh-client-locale-zh-tw#v0.1.0
dsh web
```

## 版本維護原則

- 已發布的 Git 標籤保持不變，讓舊版 DSH 使用者可以重新安裝原本的外掛版本。
- 官方 DSH 更新後，先用新版本完成安裝、組態與 Web 介面驗證，再決定是否發布新的外掛版本。
- 新版 DSH 若改變 `ctx.locale` 介面或翻譯 key，外掛提升次版本，例如從 `v0.1.0` 提升為 `v0.2.0`。
- `main` 是後續開發版本，不提供固定相容性保證；一般使用者應安裝明確的 Git 標籤。
