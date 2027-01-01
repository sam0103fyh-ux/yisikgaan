/* 靜心小屋四語：中文 / English / ไทย / 日本語。跟隨主站 yisik_lang。 */
(function () {
  var KEY = 'yisik_lang';
  function norm(v) {
    if (v == null || v === '') return 'zh-Hant';
    v = String(v);
    if (v.indexOf('zh') === 0) return 'zh-Hant';
    if (v.indexOf('en') === 0) return 'en';
    if (v.indexOf('th') === 0) return 'th';
    if (v.indexOf('ja') === 0) return 'ja';
    return 'zh-Hant';
  }
  function getLang() {
    try { if (window.__qsGetLang) return norm(window.__qsGetLang()); } catch (e) {}
    try { return norm(localStorage.getItem(KEY)); } catch (e) { return 'zh-Hant'; }
  }
  /* [English, ไทย, 日本語] */
  var D = {
    '返首頁': ['Back to home', 'กลับหน้าแรก', 'ホームに戻る'],
    '← 返首頁': ['← Home', '← หน้าแรก', '← ホーム'],
    '靜心小屋裏面，有人同貓貓一齊坐': ['Inside the quiet cabin, someone sits with a cat', 'ในกระท่อมสงบ มีคนนั่งอยู่กับแมว', '静心の小屋の中、人と猫がいっしょに座っています'],
    '錫吓隻貓': ['Pet the cat', 'ลูบแมว', '猫をなでる'],
    '天氣': ['Weather', 'อากาศ', '天気'],
    '天氣載入中': ['Loading weather', 'กำลังโหลดอากาศ', '天気を読み込み中'],
    '🏮 提燈已點亮': ['🏮 Lantern lit', '🏮 จุดโคมแล้ว', '🏮 ランタンが灯りました'],
    '靜心小屋立體房間': ['Quiet cabin 3D room', 'ห้องสามมิติของกระท่อมสงบ', '静心の小屋の3Dルーム'],
    '今日嘅心情係…？': ['How are you feeling today?', 'วันนี้รู้สึกอย่างไร…?', '今日の気分は…？'],
    '隨時可以記低心情同一句': ['You can note your mood and a line anytime', 'บันทึกความรู้สึกและหนึ่งประโยคได้ทุกเมื่อ', '気分とひとことを、いつでも書き留められます'],
    '今日已經記過，想改可以去「心情」': ['Already noted today. To change it, go to Mood.', 'วันนี้บันทึกแล้ว หากต้องการแก้ ไปที่「ความรู้สึก」', '今日はもう記録しました。変えるときは「気分」へ'],
    '今日一句…': ['A line for today…', 'หนึ่งประโยคของวันนี้…', '今日のひとこと…'],
    '今日一句': ['A line for today', 'หนึ่งประโยคของวันนี้', '今日のひとこと'],
    '儲存': ['Save', 'บันทึก', '保存'],
    '白噪音': ['White noise', 'เสียงสีขาว', 'ホワイトノイズ'],
    '放鬆下，唔使做咩': ['Nothing to do here', 'ไม่ต้องทำอะไร', '何もしなくて大丈夫'],
    '時長': ['Duration', 'ระยะเวลา', '長さ'],
    '進度': ['Progress', 'ความคืบหน้า', '進行状況'],
    '隨機': ['Shuffle', 'สุ่ม', 'シャッフル'],
    '上一首': ['Previous', 'ก่อนหน้า', '前へ'],
    '播放': ['Play', 'เล่น', '再生'],
    '下一首': ['Next', 'ถัดไป', '次へ'],
    '收藏': ['Favourite', 'รายการโปรด', 'お気に入り'],
    '聲音喺本機產生，唔使上網。撳播放就得。': ['Sounds are made on this device, no internet needed. Just press play.', 'เสียงสร้างในเครื่องนี้ ไม่ต้องใช้อินเทอร์เน็ต แค่กดเล่น', '音はこの端末で作られます。ネットは不要です。再生を押すだけ。'],
    '♡ 錫自己': ['♡ Be kind to yourself', '♡ ใจดีกับตัวเอง', '♡ 自分をいたわる'],
    '好好錫自己': ['Be kind to yourself', 'ใจดีกับตัวเอง', '自分をいたわる'],
    '今日唔使好叻，照顧好自己就好叻 ♡': ['You do not have to do a lot today. Looking after yourself is enough ♡', 'วันนี้ไม่ต้องเก่งมาก ดูแลตัวเองก็พอแล้ว ♡', '今日はたくさんできなくて大丈夫。自分を care できれば十分 ♡'],
    '＋ 加多件細細嘅事': ['＋ Add a small thing', '＋ เพิ่มเรื่องเล็ก ๆ', '＋ 小さなことを足す'],
    '今日感覺點呀': ['How do you feel today?', 'วันนี้รู้สึกอย่างไร', '今日はどんな気持ち？'],
    '揀一個就得，唔使諗太多': ['Pick one. No need to think too much.', 'เลือกหนึ่งอย่างพอ ไม่ต้องคิดมาก', 'ひとつ選ぶだけで大丈夫。考えすぎなくていい'],
    '一句就夠，寫畀自己': ['One line is enough, written for yourself', 'หนึ่งประโยคก็พอ เขียนให้ตัวเอง', 'ひとことで十分。自分のために書く'],
    '稍後再寫': ['Write later', 'ไว้เขียนทีหลัง', 'あとで書く'],
    '需要人陪下？': ['Want some company?', 'อยากมีคนอยู่เป็นเพื่อนไหม', 'だれかに寄り添ってほしい？'],
    '如果想傾吓，呢度有電話。撳掣就可以打出。': ['If you want to talk, here are phone numbers. Tap to call.', 'หากอยากคุย ที่นี่มีเบอร์โทร กดเพื่อโทรออก', '話したいときは、こちらに電話番号があります。押すと発信できます。'],
    '香港': ['Hong Kong', 'ฮ่องกง', '香港'],
    '泰國': ['Thailand', 'ไทย', 'タイ'],
    '日本': ['Japan', 'ญี่ปุ่น', '日本'],
    '私人紀錄': ['Private notes', 'บันทึกส่วนตัว', '個人の記録'],
    '靜心紀錄': ['Quiet notes', 'บันทึกการนั่งสงบ', '静心の記録'],
    '只留喺呢部機，唔會公開': ['Stays on this device, never public', 'เก็บไว้ในเครื่องนี้เท่านั้น ไม่เปิดเผย', 'この端末だけに残り、公開されません'],
    '呢幾日心境有啲低落。如果想搵人傾，下面有溫柔嘅支援資源。': ['Mood has been low these days. If you want to talk, gentle support is below.', 'ช่วงนี้ใจอาจหนัก หากอยากคุย มีแหล่งช่วยเหลืออย่างอ่อนโยนด้านล่าง', 'この数日、気分が沈みがちです。話したいときは、下にやさしい相談先があります。'],
    '今個月記咗': ['Noted this month', 'บันทึกเดือนนี้', '今月の記録'],
    '最多出現心情': ['Most frequent mood', 'ความรู้สึกที่พบบ่อย', 'いちばん多い気分'],
    '上月': ['Previous month', 'เดือนก่อน', '前の月'],
    '下月': ['Next month', 'เดือนหน้า', '次の月'],
    '光之收藏': ['Light collection', 'สะสมแสง', '光のコレクション'],
    '仲未點亮。收集滿二十粒光，提燈會喺小屋亮起。': ['Not lit yet. Collect twenty lights and the lantern will glow in the cabin.', 'ยังไม่ติด สะสมแสงครบยี่สิบดวง โคมจะสว่างในกระท่อม', 'まだ灯っていません。光を二十集めると、小屋のランタンが灯ります。'],
    '提燈已經亮起。你慢慢收集嘅光，都仍然會留喺呢度。': ['The lantern is lit. The lights you gathered slowly will stay here.', 'โคมสว่างแล้ว แสงที่ค่อย ๆ สะสมไว้ยังคงอยู่ที่นี่', 'ランタンは灯っています。ゆっくり集めた光は、ここに残ります。'],
    '近日紀錄': ['Recent notes', 'บันทึกล่าสุด', '最近の記録'],
    '暫時未有紀錄': ['No notes yet', 'ยังไม่มีบันทึก', 'まだ記録はありません'],
    '今日未寫一句': ['No line written today', 'วันนี้ยังไม่ได้เขียน', '今日はまだ書いていません'],
    '（冇寫一句）': ['(no line written)', '(ไม่ได้เขียนประโยค)', '（ひとことなし）'],
    '播放器喺主頁。撳下面就可以返去播。': ['The player is on Home. Tap below to go back and play.', 'เครื่องเล่นอยู่หน้าหลัก กดด้านล่างเพื่อกลับไปเล่น', 'プレーヤーはホームにあります。下を押すと戻って再生できます。'],
    '返主頁播白噪音': ['Back to Home for white noise', 'กลับหน้าหลักเพื่อเล่นเสียงสีขาว', 'ホームに戻ってホワイトノイズを再生'],
    '我自己': ['Me', 'ตัวฉัน', 'わたし'],
    '自訂同靜坐累積，只你自己睇到': ['Custom look and sitting totals, visible only to you', 'ปรับแต่งและเวลานั่งสะสม มีเพียงคุณที่เห็น', 'カスタマイズと静坐の積み重ね。見えるのはあなただけ'],
    '自訂外觀': ['Customise look', 'ปรับแต่งรูปลักษณ์', '見た目をカスタマイズ'],
    '揀你鍾意嘅人物同貓貓': ['Choose the person and cat you like', 'เลือกคนและแมวที่ชอบ', '好きな人と猫を選ぶ'],
    '人物': ['Person', 'ตัวละคร', '人物'],
    '髮型': ['Hair', 'ทรงผม', '髪型'],
    '貓貓': ['Cat', 'แมว', '猫'],
    '衫色': ['Shirt colour', 'สีเสื้อ', '服の色'],
    '小屋時段跟本地時間轉': ['Cabin time follows local time', 'ช่วงเวลาในกระท่อมตามเวลาท้องถิ่น', '小屋の時間帯は現地時間に合わせる'],
    '靜坐累積': ['Sitting total', 'เวลานั่งสะสม', '静坐の積み重ね'],
    '喺三個場景坐低累積嘅分鐘會顯示喺呢度。': ['Minutes spent sitting in the three scenes appear here.', 'นาทีที่นั่งในสามฉากจะแสดงที่นี่', '三つの場面で座った時間がここに表示されます。'],
    '喺海角禪院、泰國寺、鎌倉大佛坐低之後，分鐘會累積喺呢度。': ['After sitting at Cape Monastery, the Thai Temple, or Kamakura Daibutsu, minutes gather here.', 'หลังจากนั่งที่วัดบนแหลม วัดไทย หรือพระใหญ่คามาคุระ นาทีจะสะสมที่นี่', '岬の禅院、タイ寺院、鎌倉大仏で座ると、時間がここに積み重なります。'],
    '關於呢個小屋': ['About this cabin', 'เกี่ยวกับกระท่อมนี้', 'この小屋について'],
    '點一盞燈支持清風寮': ['Light a lamp to support Breeze & Beyond', 'จุดตะเกียงสนับสนุนชิงเฟิงเหลียว', '灯をともして清風寮を支える'],
    '靜心小屋係私人角落。你寫嘅一句只留喺呢部裝置。冇排名，冇連勝壓力，唔寫都完全冇事。': ['The quiet cabin is a private corner. A line you write stays on this device. No ranking, no streak pressure. Not writing is completely fine.', 'กระท่อมสงบเป็นมุมส่วนตัว ประโยคที่เขียนอยู่แค่ในเครื่องนี้ ไม่มีอันดับ ไม่มีแรงกดดันเรื่องต่อเนื่อง ไม่เขียนก็ไม่เป็นไร', '静心の小屋はプライベートな場所です。書いたひとことはこの端末だけに残ります。順位も連続記録のプレッシャーもありません。書かなくても大丈夫です。'],
    '主導覽': ['Main navigation', 'เมนูหลัก', 'メインメニュー'],
    '主頁': ['Home', 'หน้าหลัก', 'ホーム'],
    '心情': ['Mood', 'ความรู้สึก', '気分'],
    '記錄': ['Notes', 'บันทึก', '記録'],
    '改一句': ['Edit the line', 'แก้ประโยค', 'ひとことを直す'],
    '一句就夠': ['One line is enough', 'หนึ่งประโยคก็พอ', 'ひとことで十分'],
    '取消': ['Cancel', 'ยกเลิก', 'キャンセル'],
    '改': ['Edit', 'แก้ไข', '編集'],
    '完成': ['Done', 'เสร็จ', '完了'],
    '平靜': ['Still', 'สงบนิ่ง', '静か'],
    '開心': ['Happy', 'มีความสุข', 'うれしい'],
    '有啲攰': ['A bit tired', 'เหนื่อยนิดหน่อย', '少し疲れた'],
    '想家': ['Homesick', 'คิดถึงบ้าน', 'ホームシック'],
    '低落': ['Low', 'หดหู่', '落ち込み'],
    '充滿靈感': ['Inspired', 'มีแรงบันดาลใจ', 'ひらめき'],
    '飲杯水，伸下個懶腰': ['Drink water and stretch', 'ดื่มน้ำและยืดเส้น', '水を飲んで、伸びをする'],
    '出去行下，曬下太陽': ['Go outside and get some sun', 'ออกไปเดินและรับแดด', '外を歩いて、日を浴びる'],
    '寫低一件令自己開心嘅小事': ['Write one small thing that made you glad', 'เขียนเรื่องเล็ก ๆ ที่ทำให้ดีใจ', 'うれしかった小さなことを書く'],
    '休息五分鐘': ['Rest for five minutes', 'พักห้านาที', '五分休む'],
    '寫低一件細細嘅事': ['Write a small thing', 'เขียนเรื่องเล็ก ๆ', '小さなことを書く'],
    '落雨聲': ['Rain', 'เสียงฝน', '雨の音'],
    '海浪': ['Waves', 'คลื่นทะเล', '波の音'],
    '森林': ['Forest', 'ป่า', '森'],
    '夜晚': ['Night', 'กลางคืน', '夜'],
    '海角禪院': ['Cape Monastery', 'วัดบนแหลม', '岬の禅院'],
    '泰國寺': ['Thai Temple', 'วัดไทย', 'タイ寺院'],
    '鎌倉大佛': ['Kamakura Daibutsu', 'พระใหญ่คามาคุระ', '鎌倉大仏'],
    '女生': ['Girl', 'ผู้หญิง', '女の子'],
    '男生': ['Boy', 'ผู้ชาย', '男の子'],
    '不指定': ['Not specified', 'ไม่ระบุ', '指定しない'],
    '長髮': ['Long hair', 'ผมยาว', 'ロング'],
    '短髮': ['Short hair', 'ผมสั้น', 'ショート'],
    '紮髻': ['Bun', 'มวยผม', 'おだんご'],
    '麻花辮': ['Braid', 'เปีย', '三つ編み'],
    '雙馬尾': ['Twin tails', 'ผมแกละสองข้าง', 'ツインテール'],
    '剷青': ['Undercut', 'ไถข้าง', '刈り上げ'],
    '油頭': ['Slicked back', 'ผมเสย', 'オールバック'],
    '光頭': ['Bald', 'โล้น', '坊主'],
    '橙色': ['Orange', 'สีส้ม', 'オレンジ'],
    '白色': ['White', 'สีขาว', '白'],
    '虎斑': ['Tabby', 'ลายสลิด', 'キジトラ'],
    '黑色': ['Black', 'สีดำ', '黒'],
    '暹羅貓': ['Siamese', 'วิเชียรมาศ', 'シャム'],
    '緬因貓': ['Maine Coon', 'เมนคูน', 'メインクーン'],
    '米色': ['Beige', 'สีเบจ', 'ベージュ'],
    '粉色': ['Pink', 'สีชมพู', 'ピンク'],
    '藍色': ['Blue', 'สีฟ้า', 'ブルー'],
    '綠色': ['Green', 'สีเขียว', 'グリーン'],
    '情緒通': ['Mental Health Support', 'สายด่วนสุขภาพใจ', 'こころの健康相談'],
    '明愛向晴熱線': ['Caritas Family Crisis Line', 'สายด่วนคาริตัส', 'カリタス相談ホットライン'],
    '生命熱線': ['Suicide Prevention Services', 'สายด่วนป้องกันการฆ่าตัวตาย', 'いのちの電話（香港）'],
    '慈山寺': ['Tsz Shan Monastery', 'วัดฉือซาน', '慈山寺'],
    '菩提在線': ['Bodhi Online', 'โพธิ์ออนไลน์', '菩提オンライン'],
    '24小時': ['24 hours', '24 ชั่วโมง', '24時間'],
    '可致電查詢': ['Call to enquire', 'โทรสอบถามได้', '電話で問い合わせ可'],
    '星期一至五 12:00–18:00': ['Mon–Fri 12:00–18:00', 'จันทร์–ศุกร์ 12:00–18:00', '月〜金 12:00–18:00'],
    '24小時 · 泰文': ['24 hours · Thai', '24 ชั่วโมง · ภาษาไทย', '24時間 · タイ語'],
    '撳 2 英文 · 每日 12:00–22:00': ['Press 2 for English · daily 12:00–22:00', 'กด 2 สำหรับภาษาอังกฤษ · ทุกวัน 12:00–22:00', '2を押すと英語 · 毎日 12:00–22:00'],
    '撳 2 外語 · 每日 10:00–22:00': ['Press 2 for other languages · daily 10:00–22:00', 'กด 2 สำหรับภาษาอื่น · ทุกวัน 10:00–22:00', '2を押すと外国語 · 毎日 10:00–22:00'],
    '英文 · 請睇官方時間': ['English · see official hours', 'ภาษาอังกฤษ · ดูเวลาทางการ', '英語 · 公式の時間をご確認ください'],
    '揀一個心情先': ['Pick a mood first', 'เลือกความรู้สึกก่อน', '先に気分を選んでください'],
    '已儲存。返主頁會見到貓貓心心。': ['Saved. Back on Home you will see the cat heart.', 'บันทึกแล้ว กลับหน้าหลักจะเห็นหัวใจของแมว', '保存しました。ホームに戻ると猫のハートが見えます。'],
    '記低咗': ['Noted', 'บันทึกแล้ว', '書き留めました'],
    '記低咗 ♡ 今日嘅心情同句子已經留喺呢部機。': ['Noted ♡ Today\'s mood and line are kept on this device.', 'บันทึกแล้ว ♡ ความรู้สึกและประโยคของวันนี้อยู่ในเครื่องนี้', '書き留めました ♡ 今日の気分とひとことはこの端末に残っています。'],
    '唔緊要，之後再寫都得': ['That is fine. You can write later.', 'ไม่เป็นไร เขียนทีหลังก็ได้', '大丈夫。あとで書いてもいいです。'],
    '🐱 呼嚕聲：開': ['🐱 Purr: on', '🐱 เสียงคราง: เปิด', '🐱 ゴロゴロ音：オン'],
    '🐱 呼嚕聲：關': ['🐱 Purr: off', '🐱 เสียงคราง: ปิด', '🐱 ゴロゴロ音：オフ'],
    '呼嚕聲開住，撳一下關': ['Purr is on. Tap to turn off', 'เสียงครางเปิดอยู่ แตะเพื่อปิด', 'ゴロゴロ音はオンです。タップでオフ'],
    '呼嚕聲已關，撳一下開返': ['Purr is off. Tap to turn on', 'เสียงครางปิดอยู่ แตะเพื่อเปิด', 'ゴロゴロ音はオフです。タップでオン'],
    '貓貓撒嬌緊 ♡': ['The cat is being affectionate ♡', 'แมวกำลังอ้อน ♡', '猫が甘えています ♡'],
    '已達成': ['Reached', 'ถึงแล้ว', '達成'],
    '天氣暫時拎唔到': ['Weather is unavailable for now', 'ยังดึงข้อมูลอากาศไม่ได้', '天気をいま取得できません'],
    '改好咗': ['Updated', 'แก้ไขแล้ว', '直しました'],
    '深水埗': ['Sham Shui Po', 'ซัมซุยโป', '深水埗'],
    '你附近': ['Near you', 'ใกล้คุณ', 'あなたの近く'],
    '晴朗': ['Clear', 'แจ่มใส', '晴れ'],
    '多雲': ['Cloudy', 'มีเมฆ', 'くもり'],
    '陰天': ['Overcast', 'มืดครึ้ม', 'どんより'],
    '有霧': ['Fog', 'มีหมอก', '霧'],
    '有雪': ['Snow', 'มีหิมะ', '雪'],
    '有雨': ['Rain', 'มีฝน', '雨'],
    '落雨': ['Rain', 'ฝนตก', '雨'],
    '雷暴': ['Thunderstorm', 'พายุฝนฟ้าคะนอง', '雷雨'],
    '朝早': ['Morning', 'เช้า', '朝'],
    '正午': ['Midday', 'เที่ยง', '昼'],
    '中午': ['Midday', 'เที่ยง', '昼'],
    '黃昏': ['Dusk', 'พลบค่ำ', '夕暮れ'],
    '靜心小屋': ['Quiet Cabin', 'กระท่อมสงบ', '静心の小屋'],
    '私人角落 · 隨時記低心情': ['A private corner · note your mood anytime', 'มุมส่วนตัว · บันทึกความรู้สึกได้ทุกเมื่อ', 'プライベートな場所 · いつでも気分を書き留められます'],
    '語言': ['Language', 'ภาษา', '言語']
  };
  // fix accidental English word in Japanese string
  D['今日唔使好叻，照顧好自己就好叻 ♡'][2] = '今日はたくさんできなくて大丈夫。自分をいたわれれば十分 ♡';

  var IDX = { en: 0, th: 1, ja: 2 };
  var REV = {};
  Object.keys(D).forEach(function (zh) {
    REV[zh] = zh;
    D[zh].forEach(function (v) { if (v) REV[v] = zh; });
  });

  function tr(zh, lang) {
    if (lang === 'zh-Hant' || !D[zh]) return zh;
    return D[zh][IDX[lang]] || zh;
  }
  function canon(s) {
    var t = String(s).replace(/^\s+|\s+$/g, '');
    return REV[t] || null;
  }

  var WK = {
    'zh-Hant': ['日', '一', '二', '三', '四', '五', '六'],
    en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    th: ['อา.', 'จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.'],
    ja: ['日', '月', '火', '水', '木', '金', '土']
  };
  var MON_EN = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  var MON_TH = ['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];

  function translatePattern(src, lang) {
    var m;
    if (lang === 'zh-Hant') return src;
    m = src.match(/^(\d+)月(\d+)日 星期(.)$/);
    if (m) {
      var wi = '日一二三四五六'.indexOf(m[3]);
      if (lang === 'en') return MON_EN[+m[1] - 1] + ' ' + (+m[2]) + ', ' + (WK.en[wi] || m[3]);
      if (lang === 'th') return (+m[2]) + ' ' + MON_TH[+m[1] - 1] + ' ' + (WK.th[wi] || m[3]);
      return m[1] + '月' + m[2] + '日（' + (WK.ja[wi] || m[3]) + '）';
    }
    m = src.match(/^(\d+)年(\d+)月$/);
    if (m) {
      if (lang === 'en') return MON_EN[+m[2] - 1] + ' ' + m[1];
      if (lang === 'th') return MON_TH[+m[2] - 1] + ' ' + m[1];
      return m[1] + '年' + m[2] + '月';
    }
    m = src.match(/^(\d+) 分鐘 ▾$/);
    if (m) return lang === 'en' ? m[1] + ' min ▾' : lang === 'th' ? m[1] + ' นาที ▾' : m[1] + ' 分 ▾';
    m = src.match(/^(\d+) 分鐘$/);
    if (m) return lang === 'en' ? m[1] + ' min' : lang === 'th' ? m[1] + ' นาที' : m[1] + ' 分';
    m = src.match(/^解鎖 · (\d+) 分鐘$/);
    if (m) return lang === 'en' ? 'Unlock · ' + m[1] + ' min' : lang === 'th' ? 'ปลดล็อก · ' + m[1] + ' นาที' : '解除 · ' + m[1] + ' 分';
    m = src.match(/^三個場景一共大約 (\d+) 分鐘（只你自己睇到）$/);
    if (m) return lang === 'en' ? 'About ' + m[1] + ' minutes across the three scenes (only you can see this)' : lang === 'th' ? 'รวมสามฉากประมาณ ' + m[1] + ' นาที (เห็นได้เฉพาะคุณ)' : '三つの場面で合わせて約 ' + m[1] + ' 分（見えるのはあなただけ）';
    m = src.match(/^(朝早|中午|正午|黃昏|夜晚) · 慢慢嚟都得$/);
    if (m) {
      var p = tr(m[1], lang);
      return lang === 'en' ? p + ' · take your time' : lang === 'th' ? p + ' · ค่อย ๆ ก็ได้' : p + ' · ゆっくりで大丈夫';
    }
    m = src.match(/^(\d{4}-\d{2}-\d{2}) · (.+)$/);
    if (m) {
      var mood = canon(m[2]);
      if (mood) return m[1] + ' · ' + tr(mood, lang);
    }
    m = src.match(/^(\d+)日 · (.*)$/);
    if (m) {
      var rest = m[2].split(' · ').map(function (part) { var c = canon(part); return c ? tr(c, lang) : part; }).join(' · ');
      var day = lang === 'en' ? 'Day ' + m[1] : lang === 'th' ? 'วันที่ ' + m[1] : m[1] + '日';
      return day + ' · ' + rest;
    }
    // weather line: place temp desc
    m = src.match(/^(.+?) (-?\d+°|—°) (.+)$/);
    if (m) {
      var pl = canon(m[1]);
      var ds = canon(m[3]);
      if (pl || ds) return (pl ? tr(pl, lang) : m[1]) + ' ' + m[2] + ' ' + (ds ? tr(ds, lang) : m[3]);
    }
    // mood · note, only translate mood prefix if known and note is the empty marker or anything
    m = src.match(/^(.+?) · (.+)$/);
    if (m) {
      var md = canon(m[1]);
      if (md && D[md]) {
        var note = canon(m[2]);
        return tr(md, lang) + ' · ' + (note ? tr(note, lang) : m[2]);
      }
    }
    m = src.match(/^(\d+)／(\d+)$/);
    if (m) return m[1] + ' / ' + m[2];
    return null;
  }

  function translateString(raw, lang) {
    if (raw == null) return raw;
    var s = String(raw);
    var trimmed = s.replace(/^\s+|\s+$/g, '');
    if (!trimmed) return s;
    var lead = s.match(/^\s*/)[0];
    var tail = s.match(/\s*$/)[0];
    if (/^[日一二三四五六]$/.test(trimmed) && translateString._hd) {
      var wi='日一二三四五六'.indexOf(trimmed);
      var ww={en:['Sun','Mon','Tue','Wed','Thu','Fri','Sat'],th:['อา.','จ.','อ.','พ.','พฤ.','ศ.','ส.'],ja:['日','月','火','水','木','金','土']}[lang];
      if (lang==='zh-Hant') return s;
      return lead + ww[wi] + tail;
    }
    var zh = canon(trimmed);
    var out;
    if (zh) out = tr(zh, lang);
    else {
      var p = translatePattern(trimmed, lang);
      if (p == null) return s;
      out = p;
    }
    return lead + out + tail;
  }

  var textOrig = new WeakMap();
  var textLast = new WeakMap();
  var attrLast = new WeakMap();

  function sourceOf(node) {
    var cur = node.nodeValue;
    if (textLast.has(node) && textLast.get(node) === cur) return textOrig.get(node);
    textOrig.set(node, cur);
    return cur;
  }

  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1 };

  function walk(root, lang) {
    if (!root) return;
    var tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    var n;
    while ((n = tw.nextNode())) {
      var p = n.parentNode;
      if (!p || SKIP_TAGS[p.nodeName]) continue;
      if (p.closest && p.closest('.entry .note, [data-jx-user], #jxLangsw, #langsw')) continue;
      var src = sourceOf(n);
      translateString._hd = !!(p.classList && p.classList.contains('hd'));
      var next = translateString(src, lang);
      translateString._hd = false;
      if (n.nodeValue !== next) n.nodeValue = next;
      textLast.set(n, next);
    }
    var els = root.querySelectorAll ? root.querySelectorAll('[placeholder],[aria-label],[title],[alt]') : [];
    Array.prototype.forEach.call(els, function (el) {
      ['placeholder', 'aria-label', 'title', 'alt'].forEach(function (a) {
        if (!el.hasAttribute(a)) return;
        var store = attrLast.get(el) || {};
        var cur = el.getAttribute(a);
        var src = (store[a] && store[a].last === cur) ? store[a].src : cur;
        var next = translateString(src, lang);
        if (cur !== next) el.setAttribute(a, next);
        store[a] = { src: src, last: next };
        attrLast.set(el, store);
      });
    });
  }

  function applyAll() {
    var lang = getLang();
    var host = document.getElementById('jingxinApp');
    if (host) walk(host, lang);
    var card = document.getElementById('cardJingxin');
    if (card) walk(card, lang);
    markSwitcher(lang);
    syncRoom(lang);
  }

  function syncRoom(lang) {
    var frame = document.getElementById('jingxinRoomFrame');
    if (frame && frame.contentWindow) {
      try { frame.contentWindow.postMessage({ type: 'jingxin-lang', lang: lang }, location.origin); } catch (e) {}
    }
  }

  function setLang(l) {
    l = norm(l);
    if (window.__qsSetLang) window.__qsSetLang(l);
    else {
      try { localStorage.setItem(KEY, l); } catch (e) {}
      window.__QS_LANG = l;
    }
    applyAll();
  }

  function markSwitcher(lang) {
    document.querySelectorAll('#jxLangsw button[data-l]').forEach(function (b) {
      b.classList.toggle('on', norm(b.getAttribute('data-l')) === lang);
    });
  }

  function mountSwitcher() {
    if (document.getElementById('jxLangsw')) return;
    var app = document.querySelector('#jingxinApp .app');
    if (!app) return;
    var bar = document.createElement('div');
    bar.id = 'jxLangsw';
    bar.setAttribute('role', 'group');
    bar.setAttribute('aria-label', '語言');
    [['zh-Hant', '繁中'], ['en', 'EN'], ['th', 'ไทย'], ['ja', '日本語']].forEach(function (pair) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('data-l', pair[0]);
      b.textContent = pair[1];
      b.addEventListener('click', function (ev) {
        ev.preventDefault();
        ev.stopPropagation();
        setLang(pair[0]);
      });
      bar.appendChild(b);
    });
    app.appendChild(bar);
  }

  var nativePrompt = window.prompt;
  window.prompt = function (msg, def) {
    var lang = getLang();
    var m = msg != null ? translateString(String(msg), lang) : msg;
    var d = def != null ? translateString(String(def), lang) : def;
    return nativePrompt.call(window, m, d);
  };

  var scheduled = false;
  function schedule() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () {
      scheduled = false;
      applyAll();
    });
  }

  function boot() {
    mountSwitcher();
    applyAll();
    var host = document.getElementById('jingxinApp');
    if (host) {
      new MutationObserver(schedule).observe(host, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['placeholder', 'aria-label', 'title', 'alt'] });
    }
    var pick = document.getElementById('cardJingxin');
    if (pick) new MutationObserver(schedule).observe(pick, { subtree: true, childList: true, characterData: true });
    addEventListener('storage', function (e) { if (!e.key || e.key === KEY) schedule(); });
    addEventListener('message', function (e) {
      if (e.data && e.data.type === 'jingxin-room-need-lang') { syncRoom(getLang()); return; }
    if (e.data && (e.data.type === 'jingxin-lang' || e.data.qs === 'lang')) schedule();
    });
    var frame = document.getElementById('jingxinRoomFrame');
    if (frame) frame.addEventListener('load', function () { syncRoom(getLang()); });
    // main switcher clicks
    document.querySelectorAll('#langsw button[data-l]').forEach(function (b) {
      b.addEventListener('click', function () { setTimeout(applyAll, 0); });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  window.__jxApplyLang = applyAll;
})();
