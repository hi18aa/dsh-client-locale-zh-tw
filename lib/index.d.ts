//#region src/index.d.ts
/**
 * Host 端只提供 Loader 掛載點；瀏覽器端由 `dsh.client` 載入完整語言服務。
 */
/** Cordis 外掛名稱。 */
declare const name = "dsh-client-locale-zh-tw";
/** Host 端不註冊或修改 DSH 服務。 */
declare function apply(): void;
//#endregion
export { apply, name };