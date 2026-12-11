/* 기계수동조립 17주 — 수업 세 쪽(assembly-plan · caliper-sheet · fit-check)이 함께 쓰는 눈금 그림과 주차 연습.
   쓰는 법
     <div data-caliper="12.35" data-show></div>   버니어 캘리퍼스(1/20) 눈금 그림. data-show 가 있으면 읽는 자리를 표시
     <div data-mic="7.62" data-show></div>        외측 마이크로미터(0.01) 눈금 그림
     <section id="practice"><div data-practice="1,2,3,4,5"></div></section>   주차 연습(주소의 ?w=N 이면 그 주부터)
   규칙은 홈의 눈금 읽기 게임과 같다: 아들자 19 mm 를 20등분, 딤블 50칸에 0.5 mm. 딤블 숫자는 위로 갈수록 커진다.
   채점은 문항마다 한 번. 답과 까닭은 채점한 뒤에만 나온다. 기록은 저장·제출하지 않는다. */
(function () {
  'use strict';
  var INK = '#16212b';
  function line(x1, y1, x2, y2, w) { return '<line x1="' + x1.toFixed(1) + '" y1="' + y1 + '" x2="' + x2.toFixed(1) + '" y2="' + y2 + '" stroke="' + INK + '" stroke-width="' + (w || 1.2) + '"/>'; }
  function text(x, y, s, a) { return '<text x="' + x.toFixed(1) + '" y="' + y + '" text-anchor="' + (a || 'middle') + '" font-size="15" font-weight="700" fill="' + INK + '">' + s + '</text>'; }
  function wrap(w, h, body, label) {
    return '<div style="overflow-x:auto" tabindex="0" role="group" aria-label="' + label + '"><svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + label + '" style="display:block;width:100%;min-width:' + Math.min(w, 600) + 'px;max-width:' + w + 'px;height:auto;background:#fff;border-radius:6px">' + body + '</svg></div>';
  }
  function caliper(value, show) {
    var px = 30.5, x0 = 18, y = 64, start = Math.max(Math.floor(value + 1e-6) - 1, -1), b = '', m, k, x, big;
    var X = function (v) { return x0 + (v - start) * px; };
    b += '<rect x="4" y="24" width="692" height="40" fill="#e9eef3"/><rect x="' + (X(value) - 12).toFixed(1) + '" y="64" width="' + (19 * px + 24) + '" height="46" fill="#fff" stroke="#8793a0"/>';
    for (m = Math.max(start, 0); X(m) <= 692; m++) { big = m % 5 === 0; x = X(m); b += line(x, y, x, y - (big ? 20 : 12), big ? 1.8 : 1.2); if (big) b += text(x, y - 23, m); }
    for (k = 0; k <= 20; k++) { big = k % 2 === 0; x = X(value + k * 0.95); b += line(x, y, x, y + (big ? 18 : 12), big ? 1.8 : 1.2); if (big) b += text(x, y + 35, k / 2); }
    if (show) {
      var whole = Math.floor(value + 1e-6), t = Math.round((value - whole) * 20);
      b += '<circle cx="' + X(whole).toFixed(1) + '" cy="57" r="10" fill="none" stroke="#b3261e" stroke-width="2.4"/><ellipse cx="' + X(value + t * 0.95).toFixed(1) + '" cy="64" rx="9" ry="19" fill="none" stroke="#b3261e" stroke-width="2.4"/>' +
        text(Math.max(X(whole) - 10, 8), 16, '① 본척 ' + whole, 'start') + (t > 2 ? text(X(value + t * 0.95), 16, '② 맞은 눈금 ' + t + '번째') : '');
    }
    return wrap(700, 114, b, '버니어 캘리퍼스 눈금 그림. 위가 본척, 아래가 아들자');
  }
  function mic(value, show) {
    var P = 20, x0 = 46, yc = 70, sp = 10.5, b = '', i, v, x, d, n, y;
    var base = value >= 10 ? Math.floor(value / 5) * 5 - 5 : 0, X = function (u) { return x0 + (u - base) * P; }, edge = X(value);
    b += '<rect x="20" y="34" width="' + (edge - 20).toFixed(1) + '" height="72" fill="#e9eef3"/>' + line(20, yc, edge, yc, 1.8);
    for (i = base * 2; i / 2 <= value + 1e-6; i++) { v = i / 2; x = X(v); b += line(x, yc, x, i % 2 ? yc + 13 : yc - 14, 1.5); if (i % 10 === 0) b += text(x, yc - 18, v); }
    b += '<rect x="' + edge.toFixed(1) + '" y="10" width="110" height="120" fill="#fff" stroke="' + INK + '" stroke-width="1.6"/>';
    var cur = Math.round(value * 100) % 50;
    for (d = -5; d <= 5; d++) { n = ((cur + d) % 50 + 50) % 50; y = yc - d * sp; b += line(edge, y, edge + (n % 5 ? 20 : 34), y, 1.5); if (n % 5 === 0) b += text(edge + 42, y + 5, n, 'start'); }
    if (show) b += text(edge - 6, 124, '① 슬리브 ' + (Math.floor(value * 2 + 1e-6) / 2), 'end') + text(edge + 118, yc + 5, '② 딤블 ' + cur, 'start');
    return wrap(520, 138, b, '외측 마이크로미터 눈금 그림. 왼쪽이 슬리브, 오른쪽이 딤블');
  }
  window.AssemblyWeek = { caliper: caliper, mic: mic };

  /* 주차 연습 — o: 보기(첫째가 정답, 화면에서 섞는다) · cal/mic: 그림을 보고 값을 적는 문항(범위 안에서 새로 뽑는다) · y: 채점 뒤에 보이는 까닭 */
  var Q = {
    1: [
      { q: '조립도에서 동그라미 안의 숫자를 부품표와 맞춰 보는 까닭은?', o: ['그 부품의 이름·규격·수량을 찾으려고', '조립할 순서를 알려고', '가공할 기계를 알려고', '도면의 척도를 알려고'], y: '품번은 부품을 구별하는 번호입니다. 순서는 맞닿는 곳과 막는 부품을 보고 따로 정합니다.' },
      { q: '부품표 규격 칸이 「6003」처럼 규격 번호로 적힌 부품은 어떻게 준비하나요?', o: ['표준품을 산다', '재료를 깎아 만든다', '용접해 만든다', '다른 부품에서 떼어 쓴다'], y: '규격 번호만으로 크기가 정해지는 표준품입니다. 치수가 적힌 부품은 그 치수대로 만듭니다.' },
      { q: '한 조에 볼트를 4개 씁니다. 9조를 조립하려면 볼트는 몇 개인가요?', o: ['36개', '13개', '18개', '32개'], y: '한 조 수량 × 조 수 = 4 × 9 = 36개입니다.' }],
    2: [
      { q: '벽에 붙인 책장에서 「높이」를 정하는 면은?', o: ['책장 밑면과 바닥이 닿는 면', '책장 뒷면과 벽이 닿는 면', '책장을 벽에 묶은 나사 머리', '책장 문 안쪽 면'], y: '밑에서 받치는 면이 높이를, 옆에서 닿는 면이 옆 위치를 정합니다. 나사는 움직이지 않게 잡습니다.' },
      { q: '부품을 놓기 전에 기준면을 닦는 까닭은?', o: ['칩이 끼면 그 두께만큼 위치가 달라져서', '볼트가 더 잘 돌아가서', '색을 고르게 하려고', '부품이 가벼워져서'], y: '기준면 사이에 낀 이물질은 조여도 사라지지 않고 높이나 기울기를 바꿉니다.' },
      { q: '볼트 구멍이 볼트보다 조금 큰 받침대를 조일 때 먼저 할 일은?', o: ['맞춰야 할 위치를 확인한 뒤 조인다', '볼트를 구멍 한쪽으로 밀어 조인다', '볼트만 세게 조인다', '구멍을 테이프로 채운다'], y: '틈이 있으면 볼트만으로 옆 위치가 정해지지 않습니다. 기준이 되는 곳을 먼저 맞춥니다.' }],
    3: [
      { q: '안지름 25 mm인 고리를 축에 끼우려는데, 축 앞쪽에 지름 30 mm인 턱이 있습니다.', o: ['고리가 턱에 걸리므로 반대쪽 끝에서 끼운다', '고리를 두드려 턱을 넘긴다', '턱을 지나간 뒤 끼운다', '순서와 상관없이 끼울 수 있다'], y: '30이 25보다 커서 지나갈 수 없습니다. 지나갈 부품과 구멍의 크기를 견주어 끼우는 쪽과 순서를 정합니다.' },
      { q: '두 작업 가·나의 순서를 바꿔도 되는지 알아보는 방법은?', o: ['한쪽을 먼저 했을 때 다른 쪽의 길이 막히는지 본다', '품번이 작은 쪽을 먼저 한다', '무거운 부품을 항상 먼저 한다', '도면에서 왼쪽 부품을 먼저 한다'], y: '서로 길을 막지 않으면 앞뒤를 바꿔도 됩니다. 조립 순서의 답이 하나가 아닐 수 있습니다.' },
      { q: '순서표의 잘못을 고칠 때 함께 적어야 할 것은?', o: ['막는 부품과 막히는 방향', '부품의 색', '작업자의 나이', '도면 번호만'], y: '「무엇이 어느 쪽을 막는다 → 고친 순서」로 적으면 다른 사람도 까닭을 확인할 수 있습니다.' }],
    4: [
      { q: '머리 안쪽에 육각 홈이 파인 볼트를 조일 공구는?', o: ['L형 육각 렌치', '양구 스패너', '십자 드라이버', '플라이어'], y: '홈에 끼우는 공구가 필요합니다. 머리 바깥이 육각이면 스패너를 씁니다.' },
      { q: '네 볼트로 덮개를 붙입니다. 알맞은 방법은?', o: ['모두 손으로 물린 뒤 대각선으로 나눠 조인다', '한 개를 끝까지 조이고 다음으로 간다', '시계 방향으로 하나씩 끝까지 조인다', '두 개만 조인다'], y: '한쪽부터 끝까지 조이면 덮개가 기울 수 있어 대각선으로 2~3번 나눠 조입니다.' },
      { q: '축에 빡빡한 베어링을 밀어 넣을 때 힘을 주는 곳은?', o: ['축과 맞닿는 안쪽 고리', '바깥 고리', '볼이 보이는 틈', '고리 아무 데나'], y: '빡빡한 쪽 고리를 밀어야 볼에 힘이 지나가지 않습니다.' }],
    5: [
      { q: '순서를 검토한 글로 가장 좋은 것은?', o: ['「풀리가 스패너가 돌 자리를 막으므로 볼트를 먼저 조인다」', '「순서가 이상하다」', '「다시 한다」', '「볼트가 중요하다」'], y: '막는 부품, 막히는 곳, 고친 순서가 모두 있어야 짝이 같은 방법으로 확인할 수 있습니다.' },
      { q: '짝의 순서를 검토하다가 한 단계에서 멈췄습니다. 다음에 할 일은?', o: ['멈춘 단계 번호와 까닭을 적고 순서를 고친다', '모르는 척 끝까지 진행한다', '처음부터 모두 지운다', '공구를 더 큰 것으로 바꾼다'], y: '어느 단계에서 왜 막혔는지가 순서를 고치는 근거가 됩니다.' },
      { q: '덮개를 씌우면 안이 보이지 않습니다. 안쪽 볼트 조임은 언제 확인하나요?', o: ['덮개를 씌우기 전', '덮개를 씌운 뒤', '전원을 넣은 뒤', '확인하지 않는다'], y: '가려지기 전에 확인합니다. 점검은 「어디를」만이 아니라 「언제」까지 정합니다.' }]
  };
  window.AssemblyWeek.items = Q;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function shuffle(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function pick(r, step) { var n = Math.round((r[1] - r[0]) / step), v = r[0] + Math.floor(Math.random() * (n + 1)) * step; return Math.round(v * 100) / 100; }

  function item(it, n, done) {
    var box = document.createElement('div'); box.className = 'aw-item';
    var ans, out = document.createElement('p'); out.className = 'aw-out'; out.setAttribute('role', 'status');
    function finish(ok, msg) { out.innerHTML = '<b>' + (ok ? '○ 맞았습니다.' : '× 다시 볼 곳입니다.') + '</b> ' + msg; box.classList.add(ok ? 'aw-ok' : 'aw-no'); done(ok); }
    if (it.o) {
      box.innerHTML = '<p class="aw-q"><b>' + n + '.</b> ' + esc(it.q) + '</p>';
      var list = document.createElement('div'); list.className = 'aw-opts';
      shuffle(it.o.slice()).forEach(function (s) {
        var b = document.createElement('button'); b.type = 'button'; b.textContent = s;
        b.onclick = function () {
          if (box.dataset.done) return; box.dataset.done = 1;
          Array.prototype.forEach.call(list.children, function (c) { c.disabled = true; if (c.textContent === it.o[0]) c.classList.add('aw-right'); });
          b.classList.add('aw-mine'); finish(s === it.o[0], esc(it.y));
        };
        list.appendChild(b);
      });
      box.appendChild(list);
    } else {
      var isMic = !!it.mic, v;
      do { v = pick(it.mic || it.cal, isMic ? 0.01 : 0.05); } while (!isMic && Math.abs(v - Math.round(v)) < 0.001);
      ans = v;
      box.innerHTML = '<p class="aw-q"><b>' + n + '.</b> ' + esc(it.q) + '</p>' + (isMic ? mic(v) : caliper(v));
      var row = document.createElement('form'); row.className = 'aw-row'; row.setAttribute('data-keep', 'off');
      row.innerHTML = '<label>읽은 값 <input type="number" step="any" inputmode="decimal" data-keep="off" aria-label="읽은 값 mm"> mm</label><button type="submit">채점</button>';
      row.onsubmit = function (e) {
        e.preventDefault(); var f = row.querySelector('input'); if (box.dataset.done || !f.value.trim()) { f.focus(); return; }
        box.dataset.done = 1; f.disabled = true; row.querySelector('button').disabled = true;
        var w = isMic ? Math.floor(ans * 2 + 1e-6) / 2 : Math.floor(ans + 1e-6), k = isMic ? Math.round((ans - w) * 100) : Math.round((ans - w) * 20);
        finish(Math.abs(+f.value - ans) < 0.001, isMic ? '슬리브 ' + w + ' + 딤블 ' + k + ' × 0.01 = ' + ans.toFixed(2) + ' mm' : '본척 ' + w + ' + 아들자 ' + k + '번째 × 0.05 = ' + ans.toFixed(2) + ' mm');
      };
      box.appendChild(row);
    }
    box.appendChild(out); return box;
  }

  function practice(root) {
    var weeks = root.getAttribute('data-practice').split(',').map(Number), asked = +new URLSearchParams(location.search).get('w');
    var tabs = document.createElement('div'), body = document.createElement('div'), foot = document.createElement('p'), now;
    tabs.className = 'aw-tabs'; tabs.setAttribute('role', 'group'); tabs.setAttribute('aria-label', '연습할 주 고르기'); foot.className = 'aw-foot'; foot.setAttribute('role', 'status');
    function show(w) {
      now = w; body.textContent = ''; var all = Q[w] || [], n = 0, right = 0;
      foot.textContent = all.length + '문항 · 한 문항에 한 번 채점합니다.';
      Array.prototype.forEach.call(tabs.children, function (b) { b.setAttribute('aria-pressed', +b.dataset.w === w); });
      all.forEach(function (it, i) { body.appendChild(item(it, i + 1, function (ok) { n++; if (ok) right++; if (n === all.length) foot.textContent = w + '주 연습 ' + all.length + '문항 가운데 ' + right + '문항을 맞았습니다. × 문항은 까닭을 읽고 「새로 풀기」를 누르세요.'; })); });
    }
    weeks.forEach(function (w) { var b = document.createElement('button'); b.type = 'button'; b.dataset.w = w; b.textContent = w + '주'; b.onclick = function () { show(w); }; tabs.appendChild(b); });
    var again = document.createElement('button'); again.type = 'button'; again.className = 'aw-again'; again.textContent = '새로 풀기'; again.onclick = function () { show(now); };
    [tabs, body, foot, again].forEach(function (e) { root.appendChild(e); });
    show(weeks.indexOf(asked) >= 0 ? asked : weeks[0]);
  }

  var css = document.createElement('style');
  css.textContent = '.aw-tabs{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.aw-tabs button,.aw-again,.aw-row button{min-height:44px;padding:8px 16px;border:1px solid #8ba3a0;border-radius:8px;background:#fff;color:#174b45;font:inherit;font-weight:700;cursor:pointer}.aw-tabs button[aria-pressed=true]{background:#174b45;color:#fff}' +
    '.aw-item{margin:14px 0;padding:14px;border:1px solid #cbd7d0;border-left:5px solid #8ba3a0;border-radius:8px;background:#fff}.aw-item.aw-ok{border-left-color:#1f7a3f}.aw-item.aw-no{border-left-color:#b3261e}.aw-q{margin:0 0 8px}.aw-opts{display:grid;gap:8px}' +
    '.aw-opts button{min-height:44px;padding:9px 12px;border:1px solid #a6bab0;border-radius:8px;background:#f7faf8;color:#1b2f29;font:inherit;font-weight:500;text-align:left;cursor:pointer}.aw-opts button:disabled{opacity:1;cursor:default;color:#1b2f29}.aw-opts button.aw-mine{outline:3px solid #8a6d1d}.aw-opts button.aw-right{background:#dff3e4;border-color:#1f7a3f;font-weight:700}' +
    '.aw-row{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:10px 0 0}.aw-row label{display:flex;align-items:center;gap:8px;margin:0}.aw-row input{width:8em;min-height:44px;padding:6px;border:1px solid #87988e;border-radius:4px;font:inherit}.aw-out{margin:8px 0 0;min-height:1.5em}.aw-foot{font-weight:700}@media print{#practice{display:none!important}}';
  document.head.appendChild(css);
  function start() {
    document.querySelectorAll('[data-caliper]').forEach(function (e) { e.innerHTML = caliper(+e.getAttribute('data-caliper'), e.hasAttribute('data-show')); });
    document.querySelectorAll('[data-mic]').forEach(function (e) { e.innerHTML = mic(+e.getAttribute('data-mic'), e.hasAttribute('data-show')); });
    document.querySelectorAll('[data-practice]').forEach(practice);
    if (location.hash === '#practice') { var p = document.getElementById('practice'); if (p) setTimeout(function () { p.scrollIntoView(); }, 60); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
