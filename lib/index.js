//#region src/index.ts
/**
* Host 端只提供 Loader 掛載點；瀏覽器端由 `dsh.client` 載入完整語言服務。
*/
/** Cordis 外掛名稱。 */
const name = "dsh-client-locale-zh-tw";
/** Host 端不註冊或修改 DSH 服務。 */
function apply() {}
//#endregion
export { apply, name };
