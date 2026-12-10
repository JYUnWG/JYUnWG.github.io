// 每筆紀錄需要 title。date、place、note、url 均可省略。
// 依希望呈現的順序放入對應清單。
const journalEntries = {
  anime: [],
  concerts: [],
  japan: [],
  restaurants: [],
};

// 填入公開投稿表單的 HTTPS 網址才會開放投稿。
// 表單請提供「推薦動畫／有話想說」兩種選項、必填內容、選填暱稱。
// 若需匿名投稿，請關閉強制登入和自動收集電子郵件。
const submissionFormUrl = "";
