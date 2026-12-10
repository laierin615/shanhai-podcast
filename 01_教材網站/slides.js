/**
 * 上課簡報：五次上課各一組，加上「錄完之後」iPad 後製一組（1280×720 基準）。依賴 COURSE、MOCK。
 */
(function defineDecks(global) {
  "use strict";
  const C = global.COURSE;
  const M = global.MOCK;
  const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const li = (items) => items.map((i) => `<li>${i}</li>`).join("");
  /** 圖示：依關鍵字自動配一個小圖，讓條列變成看得懂的圖卡 */
  const ICONS = [
    [/手機|平板|iPad/, "📱"], [/猶豫|不錄/, "🤚"],
    [/禁忌|祭儀|靈觀/, "⚠️"], [/隱私|姓名|住址/, "🔒"], [/不舒服|蓋上螢幕/, "🙈"], [/不下載/, "⛔"],
    [/AirDrop|存檔|保存|上傳/, "📤"], [/音樂/, "🎵"], [/大聲|音量/, "🔊"], [/停頓|去頭去尾|剪/, "✂️"], [/刪掉/, "🗑️"],
    [/耳朵|聽/, "👂"], [/錄/, "🎙️"], [/念|說|唱|問候|自我介紹/, "🗣️"], [/問|？/, "❓"],
    [/長輩|耆老|來賓/, "👵"], [/主持人/, "🎤"], [/書|篇名|作者|出版|頁碼|圖書/, "📚"], [/網|上網/, "🌐"], [/摘錄|抄/, "✍️"],
    [/判讀|查證|來源|找得到/, "🔍"], [/一樣/, "✅"], [/不一樣|存疑/, "🤔"], [/分鐘|秒|時間/, "⏱️"],
    [/手機|平板|iPad|App/, "📱"], [/主題|一集/, "🎯"], [/節目名稱|封面|海報/, "🖼️"], [/民族課程|部落/, "🌾"],
    [/邀請卡|致謝卡|送/, "💌"], [/窗/, "🪟"], [/紙箱|毛毯|角/, "📦"], [/教室/, "🏫"], [/點頭/, "🙂"], [/學到|反思|改進/, "💡"],
    [/老師|檢查|交換/, "🧑‍🏫"], [/記/, "📝"],
  ];
  const iconOf = (t) => { const s = String(t).replace(/<[^>]+>/g, ""); const hit = ICONS.find(([re]) => re.test(s)); return hit ? hit[1] : "🌊"; };
  const tiles = (items, big) => `<ul class="s-tiles ${big ? "s-tiles-big" : ""} ${items.length > 4 ? "s-tiles-2" : ""}">${items.map((it, i) => {
    if (/^<a class="s-link/.test(it)) return `<li class="s-tile-link">${it}</li>`;
    const o = typeof it === "object" ? it : { t: it };
    return `<li class="s-tile s-c${i % 4}"><span class="s-ico" aria-hidden="true">${o.i || iconOf(o.t)}</span><span class="s-tt">${o.t}</span></li>`;
  }).join("")}</ul>`;
  const RUN_MIN = { "15 秒": 0.25, "1 分鐘": 1, "3 分鐘": 3, "6–8 分鐘": 7, "1–2 分鐘": 1.5, "30 秒": 0.5 };
  const RUN_ICON = ["🎵", "👋", "📚", "👵", "💡", "🙏"];
  const lessonOf = (n) => C.LESSONS.find((l) => l.n === n);
  const kick = (session, n) => `${session.date}（五）・${lessonOf(n).label}｜${lessonOf(n).title}`;

  const S = {
    title: ({ kicker, title, sub, chips = [] }) => `<div class="s s-center"><p class="s-kicker">${kicker}</p><h2 class="s-hero">${title}</h2>${sub ? `<p class="s-sub">${sub}</p>` : ""}${chips.length ? `<div class="s-chips">${chips.map((c) => `<span>${c}</span>`).join("")}</div>` : ""}<div class="s-wave" aria-hidden="true"></div></div>`,
    list: ({ kicker, title, items, aside = "", big = false }) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-split ${aside ? "" : "s-one"}">${tiles(items, big)}${aside ? `<div class="s-aside">${aside}</div>` : ""}</div></div>`,
    cards: ({ kicker, title, cards, cols = 3 }) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-cards" style="--cols:${cols}">${cards.map((c) => `<div class="s-card">${c.tag ? `<span class="s-tag">${c.tag}</span>` : ""}<h3>${c.h}</h3>${c.d ? `<p>${c.d}</p>` : ""}</div>`).join("")}</div></div>`,
    compare: ({ kicker, title, left, right }) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-compare"><div class="s-cmp s-cmp-a"><h3>${left.h}</h3><p>${left.d}</p></div><div class="s-arrow">→</div><div class="s-cmp s-cmp-b"><h3>${right.h}</h3><p>${right.d}</p></div></div></div>`,
    rundown: (kicker, title = "一集節目長這樣（約 14 分鐘）") => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-rbar">${C.RUNDOWN.map((r, i) => `<div class="s-rseg s-r${i}" style="flex:${RUN_MIN[r.len] || 1}"><span class="s-rico" aria-hidden="true">${RUN_ICON[i]}</span><b>${r.seg}</b><small>${r.len}</small></div>`).join("")}</div><div class="s-rcards">${C.RUNDOWN.map((r, i) => `<div class="s-rcard s-r${i}"><span class="s-rtime">${r.time}</span><b>${RUN_ICON[i]} ${r.seg}</b><small>${r.who}</small><p>${r.tip}</p></div>`).join("")}</div></div>`,
    tool: (kicker, key, idx) => {
      const tool = C.TOOLS[key];
      const steps = idx.map((i) => ({ ...tool.steps[i], n: i + 1 }));
      return `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title"><span class="s-app s-app-${tool.tone}">${tool.app}</span>${tool.title}</h2><div class="s-mocks" style="--n:${steps.length}">${steps.map((st) => `<figure class="s-mockfig">${M.svg(st.m[0], st.m[1])}<figcaption><b>${st.n}</b>${st.t}</figcaption></figure>`).join("")}</div>${tool.warn && idx.includes(2) ? `<p class="s-warn">${tool.warn}</p>` : ""}</div>`;
    },
    qr: ({ kicker, title, key, items }) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-split"><ol class="s-steps">${li(items)}</ol><div class="s-qr"><div class="qr-slot" data-qr="${key}"></div><p class="s-qr-cap" data-qr-cap="${key}"></p></div></div></div>`,
    groups: (kicker, title = "四組名單與角色") => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-cards" style="--cols:4">${C.GROUPS.map((g) => `<div class="s-card s-group"><span class="s-tag">${g.label}</span><h3>${g.members.join("、")}</h3>${g.note ? `<p>${g.note}</p>` : ""}</div>`).join("")}</div><div class="s-roles">${C.ROLES.map((r) => `<span><b>${r.name}</b>${r.job}</span>`).join("")}</div></div>`,
    radio: (kicker, title, focus) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-radio-grid"><figure class="s-photo"><img src="${C.RADIO.alian.photo.src}" alt="${C.RADIO.alian.photo.alt}"><figcaption>${C.RADIO.alian.photo.caption}</figcaption></figure><div class="s-radio-col"><div class="s-card s-radio"><span class="s-tag">${C.RADIO.alian.date}</span><h3>${C.RADIO.alian.station}${C.RADIO.alian.program}</h3><p>學長姐到台北的錄音室，介紹專輯《生活的詩》</p><div class="s-plays"><a class="s-play" data-link="radioAlian" data-label="▶ 播放節目" href="#" target="_blank" rel="noopener">▶ 播放節目</a><a class="s-play s-play-2" data-link="radioAlbum" data-label="♪ 專輯歌曲" href="#" target="_blank" rel="noopener">♪ 專輯歌曲</a><a class="s-play s-play-3" data-link="radioReel" data-label="◎ IG 短片" href="#" target="_blank" rel="noopener">◎ IG 短片</a></div></div><div class="s-card s-radio"><span class="s-tag">台東</span><h3>臺東教育電台</h3><p>學長姐在台東接受電台訪問</p><a class="s-play" data-link="radioTaitung" href="#" target="_blank" rel="noopener">▶ 播放片段</a></div></div></div><p class="s-note-line">${focus}</p></div>`,
    roadmap: (kicker) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">五個星期五，做出一集節目</h2><div class="s-road">${C.SESSIONS.map((s, i) => `<div class="s-stop ${i === C.SESSIONS.length - 1 ? "s-stop-end" : ""}"><span class="s-date">${s.date}</span><b>${s.theme}</b><small>${s.lessons.map((n) => lessonOf(n).label).join("・")}</small></div>`).join("")}</div></div>`,
    layers: (kicker) => {
      const L = [
        ["🥁", "節奏", "鼓", "讓人想跟著點頭", "s-l0", 4],
        ["🎸", "低音", "貝斯", "把聲音墊厚", "s-l1", 4],
        ["🎹", "旋律", "鋼琴或吉他", "讓人記得", "s-l2", 4],
        ["📣", "喊聲", "全組一起", "Nga'ay ho! 這裡是山海之聲！", "s-l3", 0],
      ];
      const row = ([ico, h, who, d, cls, n]) => `<div class="s-lrow"><div class="s-lname ${cls}"><span class="s-ico" aria-hidden="true">${ico}</span><span><b>${h}</b><small>${who}</small></span></div><div class="s-lbar">${n ? Array.from({ length: n }, (_, i) => `<span class="s-lblk ${cls}">${i ? "↻" : "Loop"}</span>`).join("") : `<span class="s-lblk s-lshout ${cls}">${d}</span>`}</div>${n ? `<div class="s-ldesc">${d}</div>` : ""}</div>`;
      return `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">主題曲配方：四層疊起來</h2><div class="s-layers">${L.map(row).join("")}<div class="s-lrow s-lruler"><div></div><div class="s-lscale"><span>第 1 小節</span><span>8 小節 ≈ 15 秒</span><span class="s-lfade">淡出 ▸</span></div><div></div></div></div></div>`;
    },
    cover: (kicker, title, items) => `<div class="s"><p class="s-kicker">${kicker}</p><h2 class="s-title">${title}</h2><div class="s-split"><ul class="s-list">${li(items)}</ul><div class="s-covers"><div class="s-cover-big">${M.cover(C.EXAMPLES.showName, "Salimpo 山海之聲・第2組")}</div><div class="s-cover-small">${M.cover(C.EXAMPLES.showName, "第2組")}<small>郵票大小也看得清楚</small></div></div></div></div>`,
  };

  const [D1, D2, D3, D4, D5] = C.SESSIONS;

  const intro = { id: "intro", label: "課程總覽", sub: "第一次上課前", slides: [
    { html: S.title({ kicker: "山海專題・高年級・P3-03 期末專題", title: "Salimpo 山海之聲", sub: "每組做一集 10–15 分鐘的 Podcast，請一位耆老當來賓", chips: ["5 個星期五", "10 節課", "4 組", "1/15 首播"] }), note: "第一次上課開場。" },
    { html: S.radio("我們的學長姐上過電台", "學長姐當過受訪者，這次換你們當主持人", "這次換你們自己設計節目、自己訪問長輩。"), note: "片段連結在「成果上傳」頁設定（電台片段）。" },
    { html: S.list({ kicker: "先認識一下", title: "什麼是 Podcast？", big: true, items: ["用耳朵聽的節目", "一集講一個主題", "有主持人，也常有來賓", "手機、平板隨時都能聽"], aside: `<p class="s-aside-h">跟電台有什麼不一樣？</p><p>電台要準時收聽；Podcast 錄好放著，想聽的時候再按播放。</p><a class="s-link s-link-solo" href="${C.LISTEN[0].url}" target="_blank" rel="noopener"><b>▶ 馬上聽一段</b><small>${C.LISTEN[0].show}｜${C.LISTEN[0].ep}</small></a>` }), note: "用學生熟悉的 YouTube 類比：Podcast 是「只有聲音的 YouTube 節目」。" },
    { html: S.list({ kicker: "先認識一下", title: "聽聽看：真的 Podcast", items: C.LISTEN.map((l) => `<a class="s-link" href="${l.url}" target="_blank" rel="noopener"><b>${l.show}</b><small>${l.ep}</small><span class="s-link-play" aria-hidden="true">▶</span></a>`), aside: `<p class="s-aside-h">邊聽邊找</p><p>開場怎麼說？一集講幾個主題？誰在說話？</p>` }), note: "點投影片上的節目名稱就會開 Podcast App 播放；播第 1 個（約 2 分鐘）；時間夠再播第 2 個的開場 1 分鐘。" },
    { html: S.rundown("一集節目的樣子"), note: "每一段都會在腳本裡寫出來。" },
    { html: S.roadmap("我們的路線圖"), note: "12/11 是耆老錄音日；1/15 首播。" },
    { html: S.groups("分組"), note: "第 1 組 Kolas 是單人組，錄音和剪輯時老師當助理。" },
    { html: S.cards({ kicker: "期末成果", title: "每組要交四樣東西", cols: 4, cards: [{ tag: "1", h: "一集 Podcast", d: "10–15 分鐘完成版音檔" }, { tag: "2", h: "正方形封面", d: "節目名稱＋族語詞" }, { tag: "3", h: "腳本 PDF", d: "Pages 匯出" }, { tag: "4", h: "發表會海報", d: "A4 海報 PDF" }] }), note: "四件都上傳到雲端資料夾。" },
  ] };

  const d1 = { id: "d1", label: `${D1.date}`, sub: "第 1–2 節", slides: [
    { html: S.title({ kicker: kick(D1, 1), title: "選一個值得說給大家聽的主題", sub: "今天要完成：分組、選題、節目名稱、企劃清單", chips: ["無邊記", "備忘錄", "學習單 1"] }) },
    { html: S.radio(kick(D1, 1), "先聽學長姐上電台", "邊聽邊想：沒有畫面，你怎麼知道他們在哪裡、在做什麼？"), note: "播放 1–2 分鐘，問：聽得出是誰嗎？主持人怎麼介紹的？" },
    { html: S.rundown(kick(D1, 1)), note: "說明一集節目要有的六段。" },
    { html: S.groups(kick(D1, 1)), note: "各組決定每人負責的兩個角色。" },
    { html: S.cards({ kicker: kick(D1, 1), title: "主題池：都要接回上過的民族課程", cols: 4, cards: C.TOPICS.map((t) => ({ tag: t.word, h: t.title, d: t.link })) }), note: "主題可以自己想，但要說得出跟哪一課有關。" },
    { html: S.tool(kick(D1, 1), "freeform", [0, 1, 2]) },
    { html: S.list({ kicker: kick(D1, 1), title: "選題三把尺", big: true, items: C.RULERS, aside: `<p class="s-aside-h">三把尺都過</p><p>便利貼改成<b class="s-red">紅色</b>，就是你們的主題</p>` }) },
    { html: S.tool(kick(D1, 1), "freeform", [3, 4]) },
    { html: S.tool(kick(D1, 1), "notes", [0, 1, 2]), note: "企劃清單四件事：節目名稱、核心問題、耆老、三個問題。" },
    { html: S.title({ kicker: kick(D1, 1), title: "30 秒節目預告", sub: `「Nga'ay ho! 這裡是《　　》，我是主持人＿＿。這一集我們想知道……」`, chips: [`範例：《${C.EXAMPLES.showName}》`] }) },
    { html: S.title({ kicker: kick(D1, 2), title: "把節目的骨架搭起來", sub: "今天要完成：流程表、開場稿、訪談大綱、邀請卡", chips: ["Pages", "學習單 2・5"] }) },
    { html: S.list({ kicker: kick(D1, 2), title: "聽電台開場：主持人說了哪幾件事？", big: true, items: ["問候", "節目名稱", "自我介紹", "這一集要談什麼"], aside: `<p class="s-aside-h">再聽兩個問題</p><p>哪一題讓學長姐說得比較多？<br>「是不是」的問題 → 說很少<br>「怎麼、為什麼」→ 說很多</p>` }), note: "播放臺東教育電台的開場。" },
    { html: S.rundown(kick(D1, 2), "把流程表填進 Pages"), note: "山海小知識先空著，12/4 再補。" },
    { html: S.tool(kick(D1, 2), "pagesScript", [0, 1, 2]) },
    { html: S.compare({ kicker: kick(D1, 2), title: "開場句型", left: { h: "句型", d: "Nga'ay ho! 這裡是 Salimpo 山海之聲《　　》，我是主持人＿＿。這一集我們想知道……" }, right: { h: "範例", d: C.EXAMPLES.opening } }) },
    { html: S.compare({ kicker: kick(D1, 2), title: "訪談題：考問式 → 經驗式", left: { h: "考問式（像考試）", d: C.EXAMPLES.questionsBad }, right: { h: "經驗式（請長輩說故事）", d: C.EXAMPLES.questionsGood } }) },
    { html: S.cards({ kicker: kick(D1, 2), title: "訪談大綱五段（範例）", cols: 5, cards: C.EXAMPLES.interview.map((r) => ({ tag: r.type, h: r.q })) }), note: "從 P3-02 的存疑清單和第 1 節的三個問題挑 6–8 題。" },
    { html: S.cards({ kicker: kick(D1, 2), title: "追問句型卡", cols: 3, cards: C.FOLLOW_UPS.map((f) => ({ tag: f.type, h: f.q })) }) },
    { html: S.list({ kicker: kick(D1, 2), title: "每一題都想兩件事", big: true, items: C.TABOO }) },
    { html: S.tool(kick(D1, 2), "pagesCard", [0, 1, 2]), note: "邀請卡要寫五件事；本週內親送給長輩。" },
    { html: S.list({ kicker: kick(D1, 2), title: "下課前", big: true, items: ["開場稿念一次，1 分鐘內念完", "老師檢查訪談題", "這星期把邀請卡送給長輩", "12/4 要去圖書室找資料"] }) },
  ] };

  const d2 = { id: "d2", label: `${D2.date}`, sub: "第 3–4 節", slides: [
    { html: S.title({ kicker: kick(D2, 3), title: "每一句話，都說得出是誰說的", sub: "今天要完成：3 則引註，貼到 Padlet", chips: ["備忘錄", "Padlet", "學習單 3"] }) },
    { html: S.compare({ kicker: kick(D2, 3), title: "哪一句比較可信？", left: { h: "A", d: "「福壽螺是外來種。」" }, right: { h: "B", d: "「根據＿＿的資料……，Awos 農場的 faki 也告訴我們……」" } }) },
    { html: S.list({ kicker: kick(D2, 3), title: "引註＝讓別人可以照著再查一次", items: ["作者", "書名或篇名", "出版年", "出版者", "頁碼", "摘錄原文（照抄，不改寫）", "我的判讀：回答了什麼、還缺什麼"] }) },
    { html: S.cards({ kicker: kick(D2, 3), title: "在書裡找資料的三個方法", cols: 3, cards: [{ tag: "1", h: "目錄", d: "找跟主題有關的章節" }, { tag: "2", h: "索引", d: "書後面的關鍵字表" }, { tag: "3", h: "圖片說明", d: "照片下面的小字" }] }) },
    { html: S.tool(kick(D2, 3), "notesScan", [0, 1, 2]) },
    { html: S.tool(kick(D2, 3), "padlet", [1, 2, 3]) },
    { html: S.list({ kicker: kick(D2, 3), title: "下課前：交換檢查", big: true, items: ["和隔壁交換引註清單", "照著對方的引註，找得到那一頁嗎？", "下一節上網查，規則一樣"] }) },
    { html: S.title({ kicker: kick(D2, 4), title: "不靠相信，靠查證", sub: "今天要完成：查證三問、交叉查證、山海小知識口語稿", chips: ["Safari", "Padlet", "學習單 4"] }) },
    { html: S.cards({ kicker: kick(D2, 4), title: "查證三問", cols: 3, cards: C.THREE_Q.map((q) => ({ tag: q.amis, h: q.zh, d: q.hint })) }) },
    { html: S.tool(kick(D2, 4), "safari", [0, 1, 3]) },
    { html: S.list({ kicker: kick(D2, 4), title: "交叉查證和存疑清單", items: ["同一件事，找兩個以上的來源", "說法一樣 → 可以用", "說法不一樣 → 寫下以哪個為準、為什麼", "查不到、或跟部落說法不同 → 放進存疑清單，錄音那天問長輩"], aside: `<p class="s-aside-h">碰到祭儀、禁忌</p><p>不念出來、不傳閱，直接抄進存疑清單給老師。</p>` }) },
    { html: S.compare({ kicker: kick(D2, 4), title: "把書面語變成說話語", left: { h: "書面語", d: C.EXAMPLES.spokenBefore }, right: { h: "說話語", d: C.EXAMPLES.spokenAfter } }), note: "一句一個重點，15 秒內念完。" },
    { html: S.list({ kicker: kick(D2, 4), title: "上網規則", big: true, items: ["不打自己或別人的姓名、住址", "不下載檔案", "看到不舒服的內容：馬上蓋上螢幕、舉手"] }) },
    { html: S.list({ kicker: kick(D2, 4), title: "下課前", big: true, items: ["一起念：cimaay、mihecaan、icowaay", "念一次山海小知識，3 分鐘內", "存疑的問題加進訪談大綱"] }) },
  ] };

  const d3 = { id: "d3", label: `${D3.date}`, sub: "第 5–6 節（耆老錄音日）", slides: [
    { html: S.title({ kicker: kick(D3, 5), title: "讓聲音乾淨、讓長輩安心", sub: "今天要完成：錄好主持段落、三請示彩排", chips: ["GarageBand", "學習單 6"] }) },
    { html: S.list({ kicker: kick(D3, 5), title: "聲音大挑戰", big: true, items: ["先聽學長姐在電台錄音室的聲音", "同一句話，在教室中間錄", "在窗邊錄", "在紙箱＋毛毯錄音角錄"], aside: `<p class="s-aside-h">好聲音三祕訣</p><p>嘴巴離 iPad 一個拳頭<br>找安靜的角落<br>打開勿擾模式</p>` }) },
    { html: S.tool(kick(D3, 5), "gbNew", [0, 1, 2]) },
    { html: S.tool(kick(D3, 5), "gbNew", [3, 4, 5]) },
    { html: S.list({ kicker: kick(D3, 5), title: "一段一段錄，不用一次錄完", big: true, items: ["開場、山海小知識、結尾分開錄", "說錯就停，從那一句重來", "錄完馬上聽一次", "這些就是正式版，好好保存"] }) },
    { html: S.list({ kicker: kick(D3, 5), title: "錄音前一定要問", items: [...C.ASKS, C.FOURTH_ASK, "這段聲音可以在哪裡播放？"], aside: `<p class="s-aside-h">長輩選一個</p><p>${C.LEVELS.map((l) => l.label).join("<br>")}</p>` }), note: "長輩沒說 manga'ay，就不錄、不公開。" },
    { html: S.cards({ kicker: kick(D3, 5), title: "模擬訪談五步驟", cols: 5, cards: [{ tag: "1", h: "問候", d: "Nga'ay ho" }, { tag: "2", h: "介紹", d: "節目、用途" }, { tag: "3", h: "請示", d: "三請示＋公開層級" }, { tag: "4", h: "提問", d: "先聽再問、不打斷" }, { tag: "5", h: "致謝", d: "Aray" }] }) },
    { html: S.cards({ kicker: kick(D3, 5), title: "等一下錄音時的分工", cols: 3, cards: [{ tag: "主持人", h: "問與聽", d: "用訪談小卡提問、追問" }, { tag: "製作人", h: "錄與看", d: "GarageBand 錄音；另一台語音備忘錄備份" }, { tag: "研究員", h: "記時間點", d: "例：05:30 長輩講到以前在田埂採 kamamit" }] }) },
    { html: S.title({ kicker: kick(D3, 6), title: "Nga'ay ho, malitengay", sub: "謝謝長輩來當我們節目的來賓", chips: ["迎接", "請示", "錄音", "致謝"] }) },
    { html: S.cards({ kicker: kick(D3, 6), title: "今天的流程", cols: 5, cards: [{ tag: "5 分", h: "迎接", d: "族語問候" }, { tag: "5 分", h: "請示", d: "三請示、公開層級、怎麼稱呼您" }, { tag: "20 分", h: "錄音", d: "提問、追問" }, { tag: "5 分", h: "檢查", d: "回放、備份" }, { tag: "5 分", h: "致謝", d: "Aray、radiw" }] }) },
    { html: S.list({ kicker: kick(D3, 6), title: "主持人的禮儀", big: true, items: ["先聽完，再問下一題", "不打斷長輩", "點頭回應", "追問：「可以再多說一點嗎？」", "長輩猶豫：「沒關係，這題我們不錄。」"] }) },
    { html: S.tool(kick(D3, 6), "voiceMemo", [0, 1, 2]) },
    { html: S.list({ kicker: kick(D3, 6), title: "錄完先別走", big: true, items: ["聽開頭 10 秒、結尾 10 秒", "確認有存檔", "馬上 AirDrop 給老師", "長輩說不能公開的地方，記下時間"] }) },
    { html: S.tool(kick(D3, 6), "airdrop", [0, 1]) },
    { html: S.title({ kicker: kick(D3, 6), title: "Aray！", sub: "唱 radiw、送致謝卡，邀請長輩 1/15 來聽首播", chips: ["radiw", "致謝卡", "1/15 首播"] }) },
  ] };

  const d4 = { id: "d4", label: `${D4.date}`, sub: "第 7–8 節", slides: [
    { html: S.title({ kicker: kick(D4, 7), title: "剪出好聽的節目", sub: "今天要完成：剪輯、配樂、匯出初版", chips: ["GarageBand", "學習單 6"] }) },
    { html: S.list({ kicker: kick(D4, 7), title: "剪輯四件事", big: true, items: ["去頭去尾", "拿掉太長的停頓", "加片頭片尾音樂", "說話比音樂大聲"], aside: `<p class="s-aside-h">一定要做</p><p>長輩說不能公開的段落，<b class="s-red">一定刪掉</b>（看學習單 5、6 記的時間）</p>` }) },
    { html: S.tool(kick(D4, 7), "gbEdit", [0, 1, 2]) },
    { html: S.tool(kick(D4, 7), "gbEdit", [3, 4]) },
    { html: S.layers(kick(D4, 7)), note: "先全班一起聽 3 種不同的鼓 Loop，讓學生說說哪個像海、哪個像田。每組 15 分鐘完成；片頭片尾用同一首，聽眾一聽就知道是你們的節目。" },
    { html: S.tool(kick(D4, 7), "gbTheme", [0, 1, 2, 3]) },
    { html: S.tool(kick(D4, 7), "gbTheme", [4, 5, 6]) },
    { html: S.tool(kick(D4, 7), "gbMusic", [0, 1, 2]) },
    { html: S.title({ kicker: kick(D4, 8), title: "做出門面，準備上線", sub: "今天要完成：封面、海報、試聽修訂、上傳四件成果", chips: ["Pages", "照片", "雲端硬碟", "學習單 7"] }) },
    { html: S.cover(kick(D4, 8), "好封面四要素", ["大大的節目名稱", "一個族語詞", "一張自己拍的主圖", "組別", "郵票測試：縮小還看得懂嗎？"]) },
    { html: S.tool(kick(D4, 8), "cover", [0, 1]) },
    { html: S.tool(kick(D4, 8), "cover", [2, 3]) },
    { html: S.list({ kicker: kick(D4, 8), title: "A4 發表會海報要有", big: true, items: ["節目名稱和封面", "一句節目介紹", "1/15 發表時間、地點", "長輩的稱謂（長輩同意才放）"] }) },
    { html: S.compare({ kicker: kick(D4, 8), title: "交換試聽：回饋句型", left: { h: "我欣賞你……", d: "你們的開場很清楚，一聽就知道這集要講什麼。" }, right: { h: "我建議你……", d: "長輩說話的地方，音樂可以再小聲一點。" } }) },
    { html: S.tool(kick(D4, 8), "gbExport", [0, 1, 2]) },
    { html: S.tool(kick(D4, 8), "driveUpload", [1, 2, 3]) },
    { html: S.qr({ kicker: kick(D4, 8), title: "掃 QR Code 上傳四件成果", key: "folder", items: ["完成版音檔", "封面", "腳本 PDF", "海報 PDF"] }) },
  ] };

  const d5 = { id: "d5", label: `${D5.date}`, sub: "第 9–10 節發表會", slides: [
    { html: S.title({ kicker: `${D5.date}（五）・第 9–10 節｜首播發表會`, title: "ON AIR", sub: "Salimpo 山海之聲，四集節目首次播出", chips: C.GROUPS.map((g) => `${g.label} ${g.members.join("、")}`) }) },
    { html: S.cards({ kicker: "首播發表會", title: "今天的流程", cols: 3, cards: [{ tag: "第 9 節", h: "開場＋第 1、2 組", d: "每組：1 分鐘介紹 → 播全集 → 長輩說一句話 → Padlet 回饋" }, { tag: "第 10 節", h: "第 3、4 組", d: "流程一樣" }, { tag: "最後 6 分鐘", h: "反思與致謝", d: "寫反思、唱 radiw、送致謝卡" }] }) },
    { html: S.groups("首播發表會", "播放順序") },
    { html: S.cards({ kicker: "首播發表會", title: "三明治回饋", cols: 3, cards: [{ tag: "上層麵包", h: "我欣賞……", d: C.EXAMPLES.sandwich.like }, { tag: "中間夾心", h: "我建議……", d: C.EXAMPLES.sandwich.suggest }, { tag: "下層麵包", h: "我期待……", d: C.EXAMPLES.sandwich.hope }] }) },
    { html: S.qr({ kicker: "首播發表會", title: "掃 QR Code 到 Padlet 留言", key: "padlet", items: ["找到「1/15 發表會回饋」那一欄", "按「＋」", "標題寫「給第 X 組」", "內文寫：我欣賞、我建議、我期待"] }) },
    { html: S.list({ kicker: "首播發表會", title: "我的反思", big: true, items: ["我從長輩身上學到的一句話", "我最會用的 iPad App", "下次我想改進的地方"] }) },
    { html: S.list({ kicker: "首播發表會", title: "把節目送回給長輩", big: true, items: ["唱 radiw、送致謝卡", "依長輩同意的範圍分享", "沒來的長輩：到文健站或家裡播給他聽"] }) },
    { html: S.qr({ kicker: "首播發表會", title: "Sa'icelen！下載講義", key: "handout", items: ["掃 QR Code 下載講義", "回家播給家人聽"] }) },
  ] };

  /* 錄完之後（iPad 後製）：GarageBand 剪聲音、iMovie＋照片剪影片、Pages 節目介紹單。
     放在最後，不影響總覽頁「第 i 次上課 → DECKS[i + 1]」的對應。內容同《Salimpo 山海之聲 Podcast｜iPad 剪輯與節目介紹手冊》。 */
  const KP = "錄完之後・iPad 後製";
  const KG = "第一段｜GarageBand 聲音剪輯";
  const KI = "第二段｜iMovie＋照片 影像剪輯";
  const KF = "第三段｜Pages 節目介紹單";
  const post = { id: "post", label: "錄完之後", sub: "iPad 後製：聲音・影像・介紹單", slides: [
    { html: S.title({ kicker: KP, title: "剪好聲音、剪好影片、做一張介紹單", sub: "照著步驟做，做完一項就打勾", chips: ["GarageBand", "iMovie", "照片", "Pages"] }), note: "對應學生手冊《iPad 剪輯與節目介紹手冊》。按鈕名稱照 2026 年 12 月 Apple 官方使用手冊；iPad 畫面不一樣時以畫面為準。" },
    { html: S.cards({ kicker: KP, title: "三段任務", cols: 3, cards: [
      { tag: "第一段・GarageBand", h: "聲音完成版", d: "一集 10–15 分鐘的節目音檔（m4a）。建議 3 節。" },
      { tag: "第二段・iMovie＋照片", h: "兩支影片", d: "橫式完整版（YouTube）＋直式精華版 30–60 秒（IG、限動）。建議 2 節。" },
      { tag: "第三段・Pages", h: "節目介紹單", d: "一頁 A4，輸出 PDF 和圖片。建議 1 節。" },
    ] }) },
    { html: S.cards({ kicker: KP, title: "六節課的進度", cols: 3, cards: [
      { tag: "第 1 節", h: "做剪輯清單", d: "念「公開之前」守則，戴耳機聽原始錄音" },
      { tag: "第 2 節", h: "剪對話", d: "GarageBand：備份、剪頭尾、剪停頓、刪講錯" },
      { tag: "第 3 節", h: "配樂與匯出", d: "片頭片尾音樂、音量、匯出，交換試聽" },
      { tag: "第 4 節", h: "剪影片", d: "iMovie：剪掉不要的地方、換鏡頭、開頭金句" },
      { tag: "第 5 節", h: "字幕與直式", d: "標題、重點字幕、不遮臉；匯出橫式、裁出直式" },
      { tag: "第 6 節", h: "介紹單", d: "Pages 排版、輸出；三張檢核表自評" },
    ] }), note: "只有兩節時：第 7 節做第一段（GarageBand），第 8 節做第三段（Pages），對應 1/8 簡報；影片版由老師後製，或之後再補兩節。" },
    { html: S.list({ kicker: KP, title: "開工前先準備", items: [
      { t: "錄音檔、影片檔 AirDrop 到自己組的 iPad", i: "📤" },
      { t: "錄音腳本和訪談當天的時間點紀錄", i: "📝" },
      { t: "長輩同意的公開範圍", i: "👵" },
      { t: "一副耳機：剪輯一定要戴耳機聽", i: "🎧" },
      { t: "分工輪流換：剪輯手、聽音員、紀錄員", i: "🔁" },
    ], aside: `<p class="s-aside-h">檔名這樣取</p><p>第幾組＋第幾集＋內容＋日期</p><p><b>第X組_EP1_聲音完成版_0108</b></p><p>每次大改之前，先複製一份備份。</p>` }), note: "三個 app 都是 Apple 的免費 app，上課前更新到最新版，並清出儲存空間（4K 影片很佔空間）。" },
    { html: S.list({ kicker: `${KP}・每次剪輯前全組念一次`, title: "公開之前（一）：聲音和話", items: [
      { t: "錄音前問過長輩：可以錄嗎？可以在哪裡播放？", i: "🎙️" },
      { t: "長輩說「這段不要放」→ 對照時間點紀錄，一定剪掉", i: "✂️" },
      { t: "家裡的私事、別人的全名、電話、住址 → 剪掉", i: "🔒" },
      { t: "只剪停頓和講錯，不把長輩的話剪到意思改變", i: "👂" },
      { t: "長輩唱的 radiw 先問過可以公開，才放進節目", i: "🎵" },
    ], aside: `<p class="s-aside-h">長輩沒有同意</p><p>就不錄、不公開。</p>` }) },
    { html: S.list({ kicker: `${KP}・每次剪輯前全組念一次`, title: "公開之前（二）：畫面、族語、音樂", items: [
      { t: "畫面裡的長輩和孩子都同意被拍、被放上網路", i: "📷" },
      { t: "有人沒同意：換鏡頭，或拍手、背影、物品", i: "🙈" },
      { t: "只寫長輩同意的稱呼，不寫全名", i: "👵" },
      { t: "族語句先不上字幕，寫進待確認清單", i: "🤔" },
      { t: "只用自己做的音樂、Apple 樂段、自己拍的照片", i: "🎵" },
    ], aside: `<p class="s-aside-h">誰按下公開</p><p>先播給長輩聽、看過，長輩點頭才上傳。</p><p>上傳 YouTube、IG 由老師操作；孩子把檔案交到組別資料夾就完成了。</p>` }), note: "孩子的肖像要有家長簽好的肖像授權同意書。沒有同意入鏡的人，上課前先告訴各組。" },

    { html: S.title({ kicker: KG, title: "聲音剪輯", sub: "做出 10–15 分鐘、聽得清楚的節目音檔", chips: ["剪輯清單", "剪頭尾和停頓", "片頭片尾音樂", "音量", "匯出"] }) },
    { html: S.cards({ kicker: KG, title: "專業版做的事，iPad 這樣做", cols: 3, cards: [
      { tag: "清音", h: "錄音時就做好", d: "安靜角落、離 iPad 一個拳頭；剪掉最吵的地方" },
      { tag: "刪停頓", h: "超過 2 秒就剪", d: "「分割」後把後面往前接" },
      { tag: "刪講錯", h: "「分割」＋「刪除」", d: "對照剪輯清單" },
      { tag: "配樂", h: "主題曲或 Apple 樂段", d: "網路下載的歌不能用" },
      { tag: "音量", h: "「音量」滑桿", d: "戴耳機聽，說話比音樂大聲" },
      { tag: "章節", h: "記下每段開始的時間", d: "之後放在 YouTube 說明欄" },
    ] }), note: "EP1、EP2 的專業版是老師用電腦程式做的；這頁是同樣的工作在 iPad 上的做法。" },
    { html: S.cards({ kicker: `${KG}・步驟 1`, title: "先聽一次，做剪輯清單", cols: 5, cards: [
      { tag: "00:00–00:08", h: "開錄前的說話聲", d: "剪掉" },
      { tag: "03:12", h: "主持人講錯重講", d: "留重講的，剪掉講錯的" },
      { tag: "06:40", h: "長輩說「這段不要放」", d: "一定剪掉" },
      { tag: "08:15", h: "安靜了 5 秒", d: "縮短到 1 秒" },
      { tag: "09:30", h: "長輩說族語", d: "保留；字幕先寫進待確認清單" },
    ] }), note: "全組戴耳機從頭聽一次，紀錄員寫：時間、發生什麼、怎麼處理。EP1 的章節表可當範例：00:17 開場、00:41 山海小知識、01:10 來賓登場。" },
    { html: S.tool(KG, "gbCut", [0, 1, 2]), note: "錄音日是用 GarageBand 錄的，直接複製那首；錄音是別的檔案，先在「我的歌曲」點「新增音訊錄音」開新歌曲（長度已設成「自動」），再拖錄音進來。" },
    { html: S.tool(KG, "gbCut", [3, 4, 5]) },
    { html: S.list({ kicker: KG, title: "剪停頓的規則", big: true, items: [
      { t: "超過 2 秒的安靜，縮短到 1 秒以內", i: "⏱️" },
      { t: "長輩想事情的短停頓可以留著", i: "👵" },
      { t: "剪刀放在聲波平平的地方，不剪在字的中間", i: "✂️" },
      { t: "接起來時留一點點空白，聽起來才自然", i: "👂" },
    ], aside: `<p class="s-aside-h">剪錯了？</p><p>點控制列的「還原」按鈕。</p>` }) },
    { html: S.tool(KG, "gbMix", [0, 1, 2]), note: "主題曲做法在 1/8 簡報的「主題曲配方」。片頭、片尾各 10–15 秒。" },
    { html: S.tool(KG, "gbMix", [3, 4, 5]), note: "要交給老師再處理就選「未壓縮（WAV）」。iPad 的 GarageBand 不能直接存成 mp3；m4a 一樣可以放進 iMovie、上傳雲端，一定要 mp3 時老師用電腦轉檔。" },
    { html: S.cards({ kicker: KG, title: "聲音剪輯常見錯誤", cols: 3, cards: [
      { tag: "錄音只剩前面十幾秒", h: "歌曲段落改「自動」", d: "「歌曲段落」→「檢閱器」→ 打開「自動」，再拖一次" },
      { tag: "找不到「音軌」按鈕", h: "先錄 1 秒再停", d: "按鈕就會出現；那 1 秒之後刪掉" },
      { tag: "一直有滴答聲", h: "關掉「節拍器」" },
      { tag: "剪到一半的字", h: "按「還原」", d: "把聲波放大，剪在平平的地方" },
      { tag: "音樂蓋過說話", h: "音樂「音量」往左拉" },
      { tag: "結尾突然斷掉", h: "「設定」→「淡出」" },
    ] }) },

    { html: S.title({ kicker: KI, title: "影像剪輯", sub: "橫式完整版放 YouTube，直式精華版放 IG 和限動", chips: ["換鏡頭", "標題和字幕", "不擋臉", "16:9＋9:16"] }), note: "iMovie 只能做橫式影片，直式版是先用 iMovie 做好，再用「照片」裁成 9:16。" },
    { html: S.cards({ kicker: KI, title: "先選一條路", cols: 2, cards: [
      { tag: "路線 A（建議）", h: "剪影片", d: "有錄影、影片聲音清楚時用。聲音用影片自己的，片頭片尾放 GarageBand 做的主題曲。照第一段的剪輯清單剪。" },
      { tag: "路線 B", h: "聲音配畫面", d: "只有錄音，或影片聲音不清楚時用。聲音用第一段剪好的完整音檔，畫面放照片和靜音的影片，總長度要和音檔一樣。" },
    ] }), note: "路線 B：超過 1 分鐘的音檔會變成綠色的「背景音樂」；影片比音檔短的話，聲音會被切掉。" },
    { html: S.tool(KI, "imEdit", [0, 1, 2, 3]) },
    { html: S.tool(KI, "imCam", [0, 1, 2]), note: "一台攝影機建議用 4K 拍，放大才不會糊。主持人問問題放大到主持人，長輩回答放大到長輩，兩個人對話回到雙人畫面。" },
    { html: S.tool(KI, "imTitle", [0, 1, 2, 3]), note: "先做重點句就好（大約 10–20 句）；完整字幕由老師在電腦上做。片頭標題放在沒有臉的畫面上，例如族服特寫、部落風景。" },
    { html: S.cards({ kicker: KI, title: "字放哪裡，才不會擋住臉", cols: 4, cards: [
      { tag: "臉在上半部", h: "放下方", d: "用「字幕條」" },
      { tag: "臉比較低、近距離特寫", h: "拖到上方", d: "用手指把字拖上去" },
      { tag: "兩個人一左一右", h: "中間下方", d: "不壓到任何一個人的下巴" },
      { tag: "直式精華版", h: "正中間那一條", d: "字和臉都在中間三分之一" },
    ] }) },
    { html: S.tool(KI, "imExport", [0, 1]), note: "原影片是 4K 也可以選 4K。匯出很久或空間不夠時，刪掉不用的計畫案，或改選 1080p。" },
    { html: S.tool(KI, "imExport", [2, 3]) },
    { html: S.cards({ kicker: KI, title: "影像剪輯常見錯誤", cols: 3, cards: [
      { tag: "一打開就有音樂", h: "關掉「主題音樂」", d: "在「計畫案設定」裡" },
      { tag: "聽到兩個聲音", h: "旁跳鏡頭要靜音", d: "點它 →「音訊」→「靜音」" },
      { tag: "字蓋到臉", h: "把字拖開", d: "或改用「字幕條」" },
      { tag: "字幕一下就不見", h: "打開完整持續時間", d: "「更多」→「完整剪輯片段持續時間」" },
      { tag: "直式裁切後臉被切掉", h: "回 iMovie 移到中間", d: "再匯出一次" },
      { tag: "放大後畫面模糊", h: "縮小一點", d: "下次用 4K 拍" },
    ] }) },

    { html: S.title({ kicker: KF, title: "節目介紹單", sub: "一頁 A4：發表會可以印出來貼，也能放上雲端", chips: ["空白佈局", "照片", "文字框", "PDF＋圖片"] }), note: "Pages 的基本功能不用付費；要訂閱的功能（例如「自動裁切」）這次用不到。" },
    { html: S.cards({ kicker: KF, title: "一定要有的 8 樣東西", cols: 4, cards: [
      { tag: "節目名稱", h: "Salimpo 山海之聲", d: "大大的，一眼看得到" },
      { tag: "集數", h: "EP1" },
      { tag: "主題", h: "一句話", d: "例：認識阿美族女性的 losid（族服）" },
      { tag: "來賓稱呼", h: "部落的阿嬤", d: "長輩同意的稱呼，不寫全名" },
      { tag: "主持人組別", h: "第 4 組" },
      { tag: "三個重點", h: "三句話", d: "每句 20 字以內" },
      { tag: "一張照片", h: "自己拍的", d: "畫面裡的人都同意" },
      { tag: "族語詞", h: "losid、alofo", d: "1–3 個，附中文意思" },
    ] }), note: "還可以加：收聽用的 QR Code（連結由老師給）、首播日期和地點。" },
    { html: S.list({ kicker: KF, title: "版面：照片最大，字最少", items: [
      { t: "節目名稱 48 pt 以上，三個重點 16 pt 以上", i: "🔠" },
      { t: "字型最多兩種，只挑一個重點色", i: "🎨" },
      { t: "淺色底配深色字", i: "🖼️" },
      { t: "四邊留白 1.5 公分，沿著參考線對齊", i: "📐" },
      { t: "站遠 2 公尺，還看得清楚節目名稱", i: "👀" },
    ], aside: M.flyer() }), note: "EP1 資料夾「IG圖文」的輪播圖可以參考：紙色底、磚紅色細線、只有實拍照片和文字。要放 IG 時，另開一份「自訂大小」寬 20 公分、高 25 公分（4:5）。" },
    { html: S.tool(KF, "pagesFlyer", [0, 1, 2, 3]), note: "紙張確認是 A4 直向：「動作選單」→「文件選項」→「文件設定」。打開參考線：「更多」→「設定」→「中央參考線」「邊緣參考線」。" },
    { html: S.cards({ kicker: KF, title: "介紹單常見錯誤", cols: 3, cards: [
      { tag: "照片一直跑走", h: "重開「空白佈局」", d: "「空白」是寫作文用的" },
      { tag: "照片被拉扁", h: "改拖四個角" },
      { tag: "字太多", h: "每句 20 字以內", d: "刪掉多餘的形容詞" },
      { tag: "印出來字很小", h: "放大字級", d: "節目名稱 48 pt、內文 16 pt 以上" },
      { tag: "寫了全名、電話", h: "只寫同意的稱呼" },
      { tag: "用了網路上的圖片", h: "換成自己拍的照片" },
    ] }) },

    { html: S.cards({ kicker: KP, title: "交件前，三張檢核表都打勾", cols: 3, cards: [
      { tag: "聲音", h: "10–15 分鐘", d: "沒有超過 2 秒的空白；說話比音樂大聲；長輩說不放的都剪掉" },
      { tag: "影像", h: "橫式＋直式", d: "字幕不蓋臉；族語字幕確認過；片尾謝謝長輩、寫上音樂來源" },
      { tag: "介紹單", h: "8 樣東西都有", d: "站遠看得清楚；沒有全名、電話、住址" },
    ] }), note: "完整檢核表在學生手冊每一段的最後。" },
    { html: S.list({ kicker: KP, title: "放進組別資料夾就完成了", big: true, items: [
      { t: "聲音完成版（m4a）", i: "🎧" },
      { t: "橫式完整版＋直式精華版", i: "🎬" },
      { t: "節目介紹單 PDF＋圖片", i: "📄" },
      { t: "三張檢核表", i: "✅" },
    ], aside: `<p class="s-aside-h">公開之前</p><p>先播給長輩聽、看過一次，長輩點頭，老師才上傳 YouTube、IG。</p>` }) },
  ] };

  global.DECKS = [intro, d1, d2, d3, d4, d5, post];
})(window);
