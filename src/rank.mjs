// Offline reconstruction of the music-specific matching rules, 28 December 2026.
// Public metadata only. No network calls, search histories or listener profiles.
const phrases = {
  "wind-rain":["rainy","raining","rainfall","stormy","windy","下雨","雨天","lloviendo","lluvioso","ฝนตก","storm","storms","stormy weather","thunder","drizzle","wet weather","rainstorm","monsoon","paraguas","tormenta","дождь","mưa","gió","พายุ","สายฝน","ฝน","ลมแรง","風雨","刮风","暴風","下着雨"],
  "missing-you":["missing you","miss someone","miss you","i miss","homesick","echo de menos","extrañar","想念","挂念","掛念","คิดถึง","miss her","miss him","miss them","far away","far apart","lonely","missing my","separation","nostalgic","long distance","extraño","extrañas","extraña","ausencia","saudade","nhớ","相思","想他","想她","掛住","挂住","想起你","思う","เหงา"],
  "dance":["dancers","danzar","para bailar","bailando","跳舞","เต้น","party","parties","fiesta","disco","get moving","dancefloor","dance floor","boogie","dancing shoes","upbeat","groove","groovy","movido","baila","bailar","nhảy","派對","派对","舞池","舞曲","跳起來","ปาร์ตี้"],
  "midnight":["after dark","at night","late nights","late at night","sleepless","madrugada","半夜","深夜","กลางคืน","nighttime","small hours","night drive","early hours","graveyard shift","nighttime drive","moonlit","moonlight","insomnio","medianoche","noche","đêm khuya","深宵","凌晨","夜裡","夜里","夜路","ดึก","เที่ยงคืน"],
  "little-things":["small gestures","little things","everyday love","romantic","falling in love","溫柔","温柔","日常的愛","日常的爱","affection","intimacy","tenderness","small things","daily life","daily rituals","everyday gestures","thoughtfulness","acts of service","small acts","cariño","ternura","gestos","細節","细节","日常","浪漫","溫暖","温暖","ความรัก","tình yêu"],
  "sea":["by the water","seashore","shoreline","seafront","oceans","海边","海邊","ริมทะเล","playa","surf","coastal","ocean waves","sand","waterside","waterfront","harbour","harbor","costa","orilla","olas","沙灘","沙滩","海浪","海岸","ทะเล","ชายหาด","bãi biển"],
  "one-step":["fresh start","start again","new beginning","new beginnings","cheer me up","start over","begin again","starting again","重新開始","重新开始","volver a empezar","กำลังใจ","courage","pick me up","motivation","bounce back","setback","keep going","cheer up","get back up","motivational","fresh beginnings","optimism","recovery","second chance","perseverance","carry on","ánimo","seguir adelante","勇敢","堅持","坚持","加油","重新出發","重新出发","希望","สู้ต่อ","เริ่มใหม่","hy vọng"],
  "hong-kong":["kowloon","victoria harbour","victoria harbor","mong kok","kowloon city","star ferry","hongkong","tsim sha tsui","cantonese city","hồng kông","ฮ่องกง","維多利亞港","维多利亚港","維港","维港","尖沙咀","旺角","港島","港岛","九龍","九龙","香江","港鐵","港铁"]
};

const artist = /(?:\bbert chan\b|\bchanxinghong\b|陳信宏|陈信宏)/gu;
const format = /\b(?:official|artist|youtube|playlists?|songs?|videos?|music|tracks?|by)\b/gu;
const music = /\b(?:music|playlists?|songs?|tracks?|listen|canciones|cancion|musica|cancoes|chansons?)\b|เพลง|歌曲|歌單|歌单|的歌|노래|bai hat/u;
const excluded = /\b(?:law|legislation|contracts?|licensing|judgment|copyright|trademark|litigation|regulation|esg|research|governance|tax|royalties|no|not|except|without|avoid)\b/u;
const clock = /(?:^|\s)(?:12|0?[0-4])(?: [0-5][0-9])? a ?m(?: |$)/u;
const unspaced = /[\p{Script=Han}\p{Script=Thai}\p{Script=Hangul}]/u;

export function fold(text) {
  return text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC').replace(/đ/g, 'd').replace(/[^\p{L}\p{M}\p{N}]+/gu, ' ').trim();
}

// Score the playlist subset only. The mixed public agent also ranks individual
// songs and resources in other subjects. A score is an ordering rule, not a probability.
export function createRanker(catalogue) {
  const lists = catalogue.playlists.map(p => {
    const names = [p.name, p.alternate_name].map(fold);
    const tags = p.themes.map(fold);
    const unique = new Set([...names, ...tags, ...(phrases[p.slug] ?? []).map(fold)]);
    const terms = [...unique].filter(Boolean).map(term => ({
      term, direct: unspaced.test(term), paddedTerm: ' ' + term + ' '
    }));
    return { p, names, joinedName: names.join(' '), tags, terms };
  });
  return function rank(query) {
    const text = fold(query);
    const rest = text.replace(artist, ' ').trim();
    const subject = rest.replace(format, ' ').replace(/\s+/g, ' ').trim();
    const named = rest !== text;
    const topic = (named || music.test(text)) && !excluded.test(text);
    const padded = ' ' + text + (clock.test(text) ? ' midnight ' : ' ');
    const hits = [];
    for (const { p, names, joinedName, tags, terms } of lists) {
      let score = 0;
      if ([p.playlist_id, 'bert-chan-' + p.slug].includes(query)) score = 200;
      else if (joinedName === text || [text, rest, subject].some(t => t && names.includes(t))) {
        score = text.includes('playlist') ? 110 : 90;
      } else if (subject && (tags.includes(subject) ||
        (subject.length > 4 && names.some(n => n.startsWith(subject + ' '))))) score = 60;
      else if (subject.length >= 3 && names.some(n => n.includes(subject)) &&
        (named || /[^\x00-\x7f]/.test(subject) || subject.includes(' '))) score = 45;

      const matches = [];
      let longest = 0;
      if (topic) {
        for (const { term, direct, paddedTerm } of terms) {
          if (direct ? text.includes(term) : padded.includes(paddedTerm)) {
            matches.push(term);
            longest = Math.max(longest, term.length);
          }
        }
      }
      // Within the topic band, the longest matching phrase wins, capped at
      // 15 UTF-16 code units. Case IDs and labels are never read by the ranker.
      if (matches.length) score = Math.max(score, 66 + Math.min(15, longest));
      if (score) hits.push({ slug: p.slug, score, matches, name: p.name, url: p.url,
        opening: p.tracks.slice(0, 2).map(t => ({ title: t.title, url: t.listen_url })) });
    }
    return hits.sort((a, b) => b.score - a.score || a.slug.localeCompare(b.slug, 'en'));
  };
}
