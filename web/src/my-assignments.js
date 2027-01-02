// 내 임명 찾기 — 평일 집회·공개강연·월 단위 임명·봉사 모임·전시대에서 한 사람의 임명만 모은다.
// 화면과 분리한 순수 계산(테스트 대상).
import { parseMidBody, monthOffset, resolveAssigneeGroup, DUP_NAMES } from './mwb-parse.js';

const pad = (n) => String(n).padStart(2, '0');
const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const squash = (v) => String(v || '').replace(/\s+/g, '');

// "갑돌/갑순", "갑순 자매", "갑돌 외" → 이름 토큰. 부분 일치(홍길 ⊂ 홍길동)는 허용하지 않는다.
export function namesIn(text) {
  return String(text || '')
    .split(/[\s/,·&+()[\]:]+/u)
    .map((t) => t.replace(/(형제|자매)$/u, ''))
    .filter(Boolean);
}

// 같은 이름이 다른 집단에도 있으면 (섹션·파트) 규칙으로 가린다.
function isMine(text, me, sectionTitle = '', partTitle = '') {
  if (!namesIn(text).includes(me.name)) return false;
  if (!DUP_NAMES.includes(me.name)) return true;
  const group = resolveAssigneeGroup(me.name, sectionTitle, partTitle);
  return !group || group === me.group;
}

// "1월 4-10일", "12월 28일-1월 3일" → 시작·끝 날짜 (연도는 저장한 날 기준)
export function weekRange(label, savedAt) {
  const pairs = [...String(label || '').matchAll(/(\d{1,2})월\s*(\d{1,2})/g)];
  if (!pairs.length) return null;
  const dateOf = (month, day) => new Date(
    savedAt.getFullYear(), savedAt.getMonth() + monthOffset(month, savedAt), Number(day));
  const start = dateOf(pairs[0][1], pairs[0][2]);
  let end;
  if (pairs[1]) end = dateOf(pairs[1][1], pairs[1][2]);
  else {
    const m = /[-~–]\s*(\d{1,2})\s*일/.exec(label);
    end = m ? new Date(start.getFullYear(), start.getMonth(), Number(m[1])) : start;
  }
  if (end < start) end = new Date(end.getFullYear(), end.getMonth() + 1, end.getDate());
  return { start, end };
}

function fromMeetings(me, today, mid) {
  const out = [];
  if (!mid?.body) return out;
  const savedAt = mid.savedAt || new Date();
  for (const week of parseMidBody(mid.body)) {
    const range = weekRange(week.date, savedAt);
    if (!range || ymd(range.end) < today) continue;
    // 이번 주가 지난달에 시작했으면 이번 달 아래에 둔다.
    const shown = ymd(range.start) < today ? today : ymd(range.start);
    const add = (role) => out.push({
      sort: shown,
      month: shown.slice(0, 7),
      when: `${week.date.replace(/\s*주$/u, '')} 주`,
      role,
      source: '평일 집회',
      open: 'mid'
    });
    if (isMine(week.chairman, me, '', '사회자')) add('사회자');
    if (isMine(week.openingPrayer, me, '', '시작하는 기도')) add('시작하는 기도');
    for (const section of week.sections) {
      for (const part of section.parts) {
        if (isMine(part.name, me, section.title, part.title)) add(part.title);
      }
    }
    if (isMine(week.closingPrayer, me, '', '마치는 기도')) add('마치는 기도');
  }
  return out;
}

const WEEKDAY = ['일', '월', '화', '수', '목', '금', '토'];

function fromTalks(me, today, talks, congName) {
  const out = [];
  // '○○ 회중' → '○○'. 회중 이름을 설정하지 않았으면 회중명이 비어 있는 연사만 우리 성원으로 본다.
  const cong = squash(congName).replace(/회중$/u, '');
  for (const t of talks || []) {
    const date = String(t.date || '');
    if (date < today || !/^\d{4}-\d{2}-\d{2}$/.test(date)) continue;
    const day = new Date(`${date}T00:00:00`);
    const add = (role, detail = '') => out.push({
      sort: date,
      month: date.slice(0, 7),
      when: `${day.getMonth() + 1}월 ${day.getDate()}일 (${WEEKDAY[day.getDay()]})`,
      role,
      detail,
      source: '공개강연',
      open: 'talk'
    });
    // 연사는 우리 회중 성원일 때만(다른 회중의 같은 이름과 섞이지 않게)
    const ours = !t.speakerCong || Boolean(cong && squash(t.speakerCong).includes(cong));
    if (ours && isMine(t.speakerName, me)) add('연사', String(t.title || ''));
    // 대회·특별모임 주에는 강연 임명이 없고, 순회 방문 주에는 사회자만 있다(임명표 화면과 같은 기준).
    if (['convention', 'assembly', 'event'].includes(t.talkType)) continue;
    if (isMine(t.chairman, me)) add('공개강연 사회');
    if (t.talkType === 'circuit') continue;
    if (isMine(t.watchtowerReader, me)) add('낭독');
    if (isMine(t.closingPrayer, me)) add('마치는 기도');
  }
  return out;
}

// 월 단위 임명: 제목의 "2026년 12월~" 을 첫 달로 삼고, 그보다 앞선 월 번호는 다음 해로 본다.
function dutyYearMonth(month, heading, savedAt) {
  const m = /(\d{4})년\s*(\d{1,2})월/.exec(heading || '');
  if (m) {
    const year = Number(m[1]) + (month < Number(m[2]) ? 1 : 0);
    return `${year}-${pad(month)}`;
  }
  return ymd(new Date(savedAt.getFullYear(), savedAt.getMonth() + monthOffset(month, savedAt), 1)).slice(0, 7);
}

function fromDuty(me, today, duty) {
  const dated = [];
  const ongoing = [];
  const cleaning = [];
  const thisMonth = today.slice(0, 7);
  const savedAt = duty?.savedAt || new Date();
  for (const section of duty?.data?.sections || []) {
    const isCleaning = /청소/u.test(section.title);
    for (const row of section.rows) {
      const month = /^(\d{1,2})월$/.exec(squash(row[0]))?.[1];
      const ym = month ? dutyYearMonth(Number(month), duty.data.heading, savedAt) : '';
      if (ym && ym < thisMonth) continue;
      section.cols.forEach((col, i) => {
        const cell = row[i + 1] || '';
        const label = section.cols.length > 1 ? `${section.title.replace(/\s*\(.*\)\s*/u, '')} · ${col}` : section.title;
        const item = { sort: `${ym}-00`, month: ym, when: `${Number(month)}월 한 달`, role: label, source: '월 단위 임명' };
        if (isCleaning) {
          const mineGroup = me.groupLabel && squash(cell).replace(/집단$/u, '') === squash(me.groupLabel).replace(/집단$/u, '');
          if (ym && mineGroup) cleaning.push({ ...item, role: col, open: 'duty' });
        } else if (isMine(cell, me)) {
          if (ym) dated.push({ ...item, open: 'duty' });
          else ongoing.push({ role: `${col} (${row[0]})`, detail: section.title, open: 'duty' });
        }
      });
    }
  }
  return { dated, ongoing, cleaning };
}

// "화요일 오후 2:50 / 장소 / 인도자 갑돌·보조자 갑순"
function fromRecurring(me, items) {
  const out = [];
  const kinds = { 'fixed-servicemeet': '야외 봉사 모임', 'fixed-witnessing': '전시대 봉사' };
  for (const item of items || []) {
    const kind = kinds[item.id];
    if (!kind) continue;
    for (const line of String(item.plainText || '').split(/\r?\n/)) {
      const parts = line.split('/').map((p) => p.trim());
      if (parts.length < 2) continue;
      for (const piece of parts[parts.length - 1].split('·')) {
        const m = /^(인도자|보조자)\s*(.*)$/u.exec(piece.trim());
        if (m && isMine(m[2], me)) {
          out.push({ role: `${kind} ${m[1] === '인도자' ? '인도' : '보조'}`, detail: parts[0], open: item.id });
        }
      }
    }
  }
  return out;
}

export function findMyAssignments({ name, group, groupLabel, congName, now = new Date(), mid, talks, duty, items }) {
  // 명단의 동명이인 구분 글자(홍길동S)는 임명표에 없으므로 뗀다.
  const me = { name: squash(name).replace(/[A-Za-z]+$/, ''), group, groupLabel };
  const today = ymd(now);
  const fromMonth = fromDuty(me, today, duty);
  const dated = [...fromMeetings(me, today, mid), ...fromTalks(me, today, talks, congName), ...fromMonth.dated]
    .sort((a, b) => a.sort.localeCompare(b.sort));
  return {
    dated,
    weekly: fromRecurring(me, items),
    ongoing: fromMonth.ongoing,
    cleaning: fromMonth.cleaning.sort((a, b) => a.sort.localeCompare(b.sort))
  };
}
