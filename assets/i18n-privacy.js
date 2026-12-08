/* 隐私政策文案（zh-CN / zh-TW）。英文原文留在 privacy.html 中，切回英文时由 lang.js 还原。 */
window.WISHLO_I18N = window.WISHLO_I18N || {};

window.WISHLO_I18N['zh-CN'] = {
  'meta.title': '隐私政策 - 星愿笔记 Wishlo',
  'meta.description': '星愿笔记（Wishlo）如何处理你的日记、星愿、待办、照片、Google Drive 备份、第三方服务与数据安全。',

  'pp.title': '隐私政策',
  'pp.updated': '生效日期：2026 年 1 月',
  'pp.intro': '一句话版本：你的日记、星愿、待办与心情记录都保存在你自己的设备上。应用是本地优先的，无广告，只有当你亲自开启可选备份时，它才会接触你的 Google Drive。',
  'pp.back': '返回星愿笔记首页',

  'pp.s1.title': '1. 关于我们与基本原则',
  'pp.s1.p1': '星愿笔记（Wishlo）是一款由独立开发者制作的 Android 手账与笔记应用。本隐私政策说明本应用及本网站如何收集、使用及保护你的个人信息。如果你使用本服务，即表示你同意本政策所述的信息处理方式。',

  'pp.s2.title': '2. 你的内容留在你的设备上',
  'pp.s2.p1': '手账页面、星愿及其进展记录、待办、心情像素、你添加的照片、录音、笔记锁密码及应用设置，均写入手机的应用私有存储（SQLite 本地数据库及私有文件）。这些内容绝不会上传给开发者，因为开发者并不运营用于存放用户内容的外部服务器。',
  'pp.s2.p2': '卸载应用会清除上述本地数据。在可选备份处于关闭状态时，你的手账仅存在于当前设备上，请在更换设备前自行做好备份。',

  'pp.s3.title': '3. 应用权限及申请原因',
  'pp.s3.li1': '<strong>照片</strong>——通过 Android 系统照片选择器（PickVisualMedia）选取，不申请全盘存储权限，仅读取你选中的图片。',
  'pp.s3.li2': '<strong>相机</strong>——仅在你拍摄照片并插入手账时使用。',
  'pp.s3.li3': '<strong>通知与闹钟</strong>——用于准时触发你设置的待办提醒与闹钟。',
  'pp.s3.li4': '<strong>粗略位置</strong>——仅用于给手账标注当时当地的位置与天气，坐标保存在设备本地，不申请精确位置。',
  'pp.s3.li5': '<strong>麦克风</strong>——仅在你录制语音笔记时使用。',
  'pp.s3.p1': '每项权限均在实际使用对应功能时触发申请，且随时可在 Android 系统设置中撤销。',

  'pp.s4.title': '4. Google Drive 数据使用说明（Google API 规则）',
  'pp.s4.p1': '网盘备份功能<strong>默认关闭</strong>。仅当你手动开启“Google Drive 备份”并登录 Google 账号后才会运行。',
  'pp.s4.p2': '<strong>访问范围：</strong>应用仅通过 <code>drive.appdata</code> 权限访问 Google Drive 中为星愿笔记创建的专有隐藏应用文件夹。我们<strong>绝不访问、读取、修改或删除</strong>你网盘中的任何其他个人文件、照片或文档。',
  'pp.s4.p3': '<strong>使用方式与加密：</strong>备份包在设备本地打包并加密后，直接传输至你的个人 Google Drive 中，供你在多设备间恢复与同步。',
  'pp.s4.p4': '<strong>数据不共享：</strong>开发者没有外部服务器，绝不将你的 Google 用户数据收集、存储或传输至任何第三方服务器。所有传输均直接在你的设备与 Google 官方服务器之间进行。',
  'pp.s4.p5': '<strong>遵守有限使用政策（Limited Use）：</strong>星愿笔记对 Google API 所获信息的使用严格遵循 <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API 服务用户数据政策</a>，包括其中的有限使用要求。数据不被出售、不用于广告、不用于训练机器学习模型。',
  'pp.s4.p6': '掌控权完全在你手中：你可以随时在应用内登出、在 <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener">myaccount.google.com/permissions</a> 撤销授权，或在网盘中删除应用文件夹。',

  'pp.s5.title': '5. 第三方服务 SDK 声明',
  'pp.s5.p1': '为保障应用基础功能与稳定性，本应用集成了以下官方第三方 SDK（不含任何广告 SDK）：',
  'pp.s5.li1': '<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Play 服务</a>（包含 Google Play Billing 结算与账号登录）',
  'pp.s5.li2': '<a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Google Analytics for Firebase</a>（匿名使用统计）',
  'pp.s5.li3': '<a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Firebase Crashlytics</a>（崩溃日志定位与稳定性分析）',

  'pp.s6.title': '6. 日志数据、诊断与 Cookies',
  'pp.s6.p1': '当应用发生异常崩溃时，第三方诊断工具（Firebase Crashlytics）会收集日志数据（Log Data），包含设备 IP 地址、设备型号、操作系统版本、应用版本及崩溃发生时的堆栈信息。<strong>手账正文、星愿标题、笔记内容及照片绝不包含在内。</strong>',
  'pp.s6.p2': '本应用及本网站不显式使用追踪 Cookies。Google 官方服务可能使用必要的标识符以完成验证与结算。',

  'pp.s7.title': '7. Google Play 购买',
  'pp.s7.p1': '星愿笔记 Pro 售卖由 Google Play Billing 处理。应用无法接触你的银行卡号、银行账户或账单地址。应用仅保存离线解锁凭证。',

  'pp.s8.title': '8. 无广告承诺',
  'pp.s8.p1': '本应用完全无广告，不含任何广告 SDK，不展示广告，未申请 <code>AD_ID</code> 广告标识符权限，不建立广告画像，也不出于营销目的出售或共享个人数据。',

  'pp.s9.title': '9. 数据安全',
  'pp.s9.p1': '我们重视你对个人信息的信任，采取商业上可接受的安全措施保护数据：本地私有沙箱隔离、密码/图案锁保护，以及网盘同步时的 HTTPS/TLS 加密传输。',

  'pp.s10.title': '10. 你的控制权与数据删除',
  'pp.s10.li1': '<strong>清除全部本地数据：</strong>设置 → 隐私与数据安全 → 清除全部本地数据（即刻清空本机所有手账、星愿、待办与设置）。',
  'pp.s10.li2': '<strong>断开 Google Drive：</strong>设置 → 隐私与数据安全 → 断开 Google Drive（撤销保存的授权）。',
  'pp.s10.li3': '<strong>删除云端备份：</strong>直接在 Google Drive 中删除应用隐藏文件夹。',
  'pp.s10.li4': '<strong>卸载应用：</strong>清除本机的全部应用私有数据。',

  'pp.s11.title': '11. 外部链接免责声明',
  'pp.s11.p1': '本服务可能包含指向第三方网站的链接（如 Google 授权管理页）。这些外部网站不受我们控制，建议你阅读对应网站的隐私政策。',

  'pp.s12.title': '12. 儿童隐私',
  'pp.s12.p1': '星愿笔记为通用效率类应用，不面向 13 岁以下儿童。我们不会在知情的情况下收集儿童的个人数据。若家长或监护人发现儿童向我们提交了信息，请联系我们，我们会即刻予以删除。',

  'pp.s13.title': '13. 隐私政策变更',
  'pp.s13.p1': '我们可能会不定期更新本隐私政策。建议你定期查看本页面。重大变更会在应用内通知。',

  'pp.s14.title': '14. 联系我们',
  'pp.s14.p1': '关于本隐私政策、你的数据或数据删除请求，请通过以下邮箱联系开发者：',
  'pp.s14.mail': 'lgmshare@gmail.com',

  'nav.home': '首页',
  'nav.privacy': '隐私',
  'nav.terms': '条款',
  'foot.tagline': '一款本地优先的 Android 手账应用。',
  'foot.legal': '法律',
  'foot.contact': '联系',
  'foot.note': '星愿笔记是一款独立开发的 Android 应用。Google Play 与 Google Drive 是 Google LLC 的商标。',
  'foot.rights': '保留所有权利。',
  'link.privacy': '隐私政策',
  'link.terms': '服务条款',
  'link.contact': '联系开发者'
};

window.WISHLO_I18N['zh-TW'] = {
  'meta.title': '隱私權政策 - 星願筆記 Wishlo',
  'meta.description': '星願筆記（Wishlo）如何處理你的日記、星願、待辦、照片、Google Drive 備份、第三方服務與資料安全。',

  'pp.title': '隱私權政策',
  'pp.updated': '生效日期：2026 年 1 月',
  'pp.intro': '一句話版本：你的日記、星願、待辦與心情記錄都保存在你自己的裝置上。應用程式是本機優先的，無廣告，只有在你親自開啟可選備份時，它才會接觸你的 Google Drive。',
  'pp.back': '返回星願筆記首頁',

  'pp.s1.title': '1. 關於我們與基本原則',
  'pp.s1.p1': '星願筆記（Wishlo）是一款由獨立開發者製作的 Android 手帳與筆記應用程式。本隱私權政策說明本應用程式及本網站如何蒐集、使用及保護你的個人資料。如果你使用本服務，即表示你同意本政策所述的資訊處理方式。',

  'pp.s2.title': '2. 你的內容留在你的裝置上',
  'pp.s2.p1': '手帳頁面、星願及其進展記錄、待辦、心情像素、你加入的照片、錄音、筆記鎖密碼及應用程式設定，均寫入手機的應用程式私有儲存空間（SQLite 本機資料庫及私有檔案）。這些內容絕不會上傳給開發者，因為開發者並不營運用於存放使用者內容的外部伺服器。',
  'pp.s2.p2': '解除安裝應用程式會清除上述本機資料。在可選備份處於關閉狀態時，你的手帳僅存在於目前裝置上，請在更換裝置前自行做好備份。',

  'pp.s3.title': '3. 應用程式權限及申請原因',
  'pp.s3.li1': '<strong>照片</strong>——透過 Android 系統相片選擇器（PickVisualMedia）選取，不申請全盤儲存權限，僅讀取你選中的圖片。',
  'pp.s3.li2': '<strong>相機</strong>——僅在你拍攝相片並插入手帳時使用。',
  'pp.s3.li3': '<strong>通知與鬧鐘</strong>——用於準時觸發你設定的待辦提醒與鬧鐘。',
  'pp.s3.li4': '<strong>粗略位置</strong>——僅用於為手帳標註當時當地的位置與天氣，座標保存在裝置本機，不申請精確位置。',
  'pp.s3.li5': '<strong>麥克風</strong>——僅在你錄製語音筆記時使用。',
  'pp.s3.p1': '每項權限均在實際使用對應功能時觸發申請，且隨時可在 Android 系統設定中撤銷。',

  'pp.s4.title': '4. Google Drive 資料使用說明（Google API 規則）',
  'pp.s4.p1': '雲端硬碟備份功能<strong>預設關閉</strong>。僅當你手動開啟「Google Drive 備份」並登入 Google 帳號後才會運作。',
  'pp.s4.p2': '<strong>存取範圍：</strong>應用程式僅透過 <code>drive.appdata</code> 權限存取 Google Drive 中為星願筆記建立的專有隱藏應用程式資料夾。我們<strong>絕不存取、讀取、修改或刪除</strong>你雲端硬碟中的任何其他個人檔案、相片或文件。',
  'pp.s4.p3': '<strong>使用方式與加密：</strong>備份在裝置本機打包並加密後，直接傳輸至你的個人 Google Drive 中，供你在多裝置間還原與同步。',
  'pp.s4.p4': '<strong>資料不分享：</strong>開發者沒有外部伺服器，絕不將你的 Google 使用者資料蒐集、儲存或傳輸至任何第三方伺服器。所有傳輸均直接在你的裝置與 Google 官方伺服器之間進行。',
  'pp.s4.p5': '<strong>遵循有限使用政策（Limited Use）：</strong>星願筆記對 Google API 所取得資訊的使用嚴格遵循 <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noopener">Google API 服務使用者資料政策</a>，包括其中的有限使用要求。資料不被出售、不用於廣告、不用於訓練機器學習模型。',
  'pp.s4.p6': '掌控權完全在你手中：你可以隨時在應用程式內登出、在 <a href="https://myaccount.google.com/permissions" target="_blank" rel="noopener">myaccount.google.com/permissions</a> 撤銷授權，或在雲端硬碟中刪除應用程式資料夾。',

  'pp.s5.title': '5. 第三方服務 SDK 聲明',
  'pp.s5.p1': '為保障應用程式基礎功能與穩定性，本應用程式整合了以下官方第三方 SDK（不含任何廣告 SDK）：',
  'pp.s5.li1': '<a href="https://policies.google.com/privacy" target="_blank" rel="noopener">Google Play 服務</a>（包含 Google Play Billing 結算與帳號登入）',
  'pp.s5.li2': '<a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Google Analytics for Firebase</a>（匿名使用統計）',
  'pp.s5.li3': '<a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener">Firebase Crashlytics</a>（當機日誌定位與穩定性分析）',

  'pp.s6.title': '6. 日誌資料、診斷與 Cookies',
  'pp.s6.p1': '當應用程式發生異常當機時，第三方診斷工具（Firebase Crashlytics）會蒐集日誌資料（Log Data），包含裝置 IP 地址、裝置型號、作業系統版本、應用程式版本及當機發生時的堆疊資訊。<strong>手帳正文、星願標題、筆記內容及相片絕不包含在內。</strong>',
  'pp.s6.p2': '本應用程式及本網站不顯式使用追蹤 Cookies。Google 官方服務可能使用必要的識別碼以完成驗證與結算。',

  'pp.s7.title': '7. Google Play 購買',
  'pp.s7.p1': '星願筆記 Pro 販售由 Google Play Billing 處理。應用程式無法接觸你的信用卡號、銀行帳戶或帳單地址。應用程式僅保存離線解鎖憑證。',

  'pp.s8.title': '8. 無廣告承諾',
  'pp.s8.p1': '本應用程式完全無廣告，不含任何廣告 SDK，不顯示廣告，未申請 <code>AD_ID</code> 廣告識別碼權限，不建立廣告剖析，也不出於行銷目的出售或分享個人資料。',

  'pp.s9.title': '9. 資料安全',
  'pp.s9.p1': '我們重視你對個人資料的信任，採取商業上可接受的安全措施保護資料：本機私有沙盒隔離、密碼/圖案鎖保護，以及雲端硬碟同步時的 HTTPS/TLS 加密傳輸。',

  'pp.s10.title': '10. 你的控制權與資料刪除',
  'pp.s10.li1': '<strong>清除全部本機資料：</strong>設定 → 隱私與資料安全 → 清除全部本機資料（即刻清空本機所有手帳、星願、待辦與設定）。',
  'pp.s10.li2': '<strong>中斷 Google Drive：</strong>設定 → 隱私與資料安全 → 中斷 Google Drive（撤銷儲存的授權）。',
  'pp.s10.li3': '<strong>刪除雲端備份：</strong>直接在 Google Drive 中刪除應用程式隱藏資料夾。',
  'pp.s10.li4': '<strong>解除安裝：</strong>清除本機的全部應用程式私有資料。',

  'pp.s11.title': '11. 外部連結免責聲明',
  'pp.s11.p1': '本服務可能包含指向第三方網站的連結（如 Google 授權管理頁）。這些外部網站不受我們控制，建議你閱讀對應網站的隱私權政策。',

  'pp.s12.title': '12. 兒童隱私',
  'pp.s12.p1': '星願筆記為通用效率類應用程式，不面向 13 歲以下兒童。我們不會在知情的情況下蒐集兒童的個人資料。若家長或監護人發現兒童向我們提交了資訊，請聯絡我們，我們會即刻予以刪除。',

  'pp.s13.title': '13. 隱私權政策變更',
  'pp.s13.p1': '我們可能會不定期更新本隱私權政策。建議你定期檢視本頁面。重大變更會在應用程式內通知。',

  'pp.s14.title': '14. 聯絡我們',
  'pp.s14.p1': '關於本隱私權政策、你的資料或資料刪除請求，請透過以下信箱聯絡開發者：',
  'pp.s14.mail': 'lgmshare@gmail.com',

  'nav.home': '首頁',
  'nav.privacy': '隱私',
  'nav.terms': '條款',
  'foot.tagline': '一款本機優先的 Android 手帳應用程式。',
  'foot.legal': '法律',
  'foot.contact': '聯絡',
  'foot.note': '星願筆記是一款獨立開發的 Android 應用程式。Google Play 與 Google Drive 是 Google LLC 的商標。',
  'foot.rights': '保留所有權利。',
  'link.privacy': '隱私權政策',
  'link.terms': '服務條款',
  'link.contact': '聯絡開發者'
};
