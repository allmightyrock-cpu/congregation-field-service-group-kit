// 이 달의 봉사·청소 임명(notices/duty) — 구조화 데이터 ↔ 표 HTML.
// 저장: bodyJson(=JSON 문자열)에 구조, bodyHtml(성원 표시용 표), plainText(검색/대체).

export const DUTY_HEADING = '회중업무 진행요원 임명';

// 기본 template. 감독자가 값을 채우고 필요시 행 추가. (공개 배포본에는 이름을 넣지 않습니다.)
export function defaultDutyData() {
  const months = (cols) => ['1월', '2월', '3월'].map((m) => [m, ...cols.map(() => '')]);
  const section = (title, cols) => ({ title, rowLabel: '월', cols, rows: months(cols) });
  return {
    heading: DUTY_HEADING,
    sections: [
      section('청소 (구역 집단)', ['청중석', '회의실·화장실·로비']),
      section('내부 안내', ['실내', '로비']),
      section('주차 안내', ['1', '2']),
      section('연사 음료', ['담당']),
      { title: '호스트 · 엠프 · 연단', rowLabel: ' ', cols: ['호스트', '엠프', '연단'],
        rows: [['주', '', '', ''], ['보조', '', '', '']] }
    ]
  };
}

// bodyJson(문자열/객체) → 구조 데이터. 없거나 형식이 다르면 기본값.
export function parseDutyData(raw) {
  try {
    const d = typeof raw === 'string' ? JSON.parse(raw) : raw;
    if (d && Array.isArray(d.sections) && d.sections.length) {
      return {
        heading: typeof d.heading === 'string' ? d.heading : DUTY_HEADING,
        sections: d.sections.map((s) => ({
          title: String(s.title || ''),
          rowLabel: String(s.rowLabel == null ? '월' : s.rowLabel),
          cols: Array.isArray(s.cols) ? s.cols.map((c) => String(c)) : [],
          rows: Array.isArray(s.rows) ? s.rows.map((r) => (Array.isArray(r) ? r.map((c) => String(c ?? '')) : [])) : []
        }))
      };
    }
  } catch { /* fallthrough */ }
  return null;
}

const esc = (v) => String(v ?? '')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;').replace(/'/g, '&#39;');

// 구조 → 성원 표시용 HTML(표)
export function buildDutyHtml(data) {
  const parts = [];
  if (data.heading) parts.push(`<h2>${esc(data.heading)}</h2>`);
  for (const s of data.sections) {
    if (s.title) parts.push(`<h3>${esc(s.title)}</h3>`);
    const head = `<tr><th scope="col">${esc(s.rowLabel || ' ')}</th>${s.cols.map((c) => `<th scope="col">${esc(c)}</th>`).join('')}</tr>`;
    const body = s.rows.map((r) =>
      `<tr><th scope="row">${esc(r[0] || '')}</th>${s.cols.map((_, ci) => `<td>${esc(r[ci + 1] || '')}</td>`).join('')}</tr>`).join('');
    parts.push(`<table><thead>${head}</thead><tbody>${body}</tbody></table>`);
  }
  return parts.join('\n');
}

// 구조 → 검색/대체용 평문
export function buildDutyPlain(data) {
  const lines = [];
  if (data.heading) lines.push(data.heading);
  for (const s of data.sections) {
    lines.push('', `【${s.title}】`, [s.rowLabel || ' ', ...s.cols].join(' / '));
    for (const r of s.rows) lines.push(r.join(' / '));
  }
  return lines.join('\n').trim();
}
