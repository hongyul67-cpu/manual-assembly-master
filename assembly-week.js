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
  "1": [
    {
      "q": "조립도에서 동그라미 안의 숫자를 부품표와 맞춰 보는 까닭은?",
      "o": [
        "그 부품의 이름·규격·수량을 찾으려고",
        "조립할 순서를 알려고",
        "가공할 기계를 알려고",
        "도면의 척도를 알려고"
      ],
      "y": "품번은 부품을 구별하는 번호입니다. 순서는 맞닿는 곳과 막는 부품을 보고 따로 정합니다."
    },
    {
      "q": "부품표에서 구매 표준품으로 분류된 6003 베어링은 어떻게 준비하나요?",
      "o": [
        "표준품을 산다",
        "재료를 깎아 만든다",
        "용접해 만든다",
        "다른 부품에서 떼어 쓴다"
      ],
      "y": "호칭과 추가 사양, 수량을 확인해 맞는 표준품을 구입합니다."
    },
    {
      "q": "한 조에 볼트를 4개 씁니다. 9조를 조립하려면 볼트는 몇 개인가요?",
      "o": [
        "36개",
        "13개",
        "18개",
        "32개"
      ],
      "y": "한 조 수량 × 조 수 = 4 × 9 = 36개입니다."
    }
  ],
  "2": [
    {
      "q": "평평한 바닥에 놓고 벽에 밀착한 책장에서 아래쪽 높이 위치를 정하는 면은?",
      "o": [
        "책장 밑면과 바닥이 닿는 면",
        "책장 뒷면과 벽이 닿는 면",
        "책장을 벽에 묶은 나사 머리",
        "책장 문 안쪽 면"
      ],
      "y": "책장 밑면과 바닥이 맞닿아 높이 위치가 정해집니다."
    },
    {
      "q": "부품을 놓기 전에 기준면을 닦는 까닭은?",
      "o": [
        "칩이 끼면 그 두께만큼 위치가 달라져서",
        "볼트가 더 잘 돌아가서",
        "색을 고르게 하려고",
        "부품이 가벼워져서"
      ],
      "y": "기준면 사이에 낀 이물질은 조여도 사라지지 않고 높이나 기울기를 바꿉니다."
    },
    {
      "q": "볼트 구멍이 볼트보다 조금 큰 받침대를 조일 때 먼저 할 일은?",
      "o": [
        "맞춰야 할 위치를 확인한 뒤 조인다",
        "볼트를 구멍 한쪽으로 밀어 조인다",
        "볼트만 세게 조인다",
        "구멍을 테이프로 채운다"
      ],
      "y": "틈이 있으면 볼트만으로 옆 위치가 정해지지 않습니다. 기준이 되는 곳을 먼저 맞춥니다."
    }
  ],
  "3": [
    {
      "q": "안지름 25 mm의 고리가 축에 들어갑니다. 앞쪽에만 Ø30 mm 턱이 있고 반대쪽은 Ø24 mm입니다. 어느 쪽에서 끼우나요?",
      "o": [
        "고리가 턱에 걸리므로 반대쪽 끝에서 끼운다",
        "고리를 두드려 턱을 넘긴다",
        "턱을 지나간 뒤 끼운다",
        "순서와 상관없이 끼울 수 있다"
      ],
      "y": "30은 25보다 커서 고리가 턱을 통과하지 못합니다. 24인 반대쪽으로 접근합니다."
    },
    {
      "q": "두 작업 가·나의 순서를 바꿔도 되는지 알아보는 방법은?",
      "o": [
        "한쪽을 먼저 했을 때 다른 쪽의 길이 막히는지 본다",
        "품번이 작은 쪽을 먼저 한다",
        "무거운 부품을 항상 먼저 한다",
        "도면에서 왼쪽 부품을 먼저 한다"
      ],
      "y": "서로 길을 막지 않으면 앞뒤를 바꿔도 됩니다. 조립 순서의 답이 하나가 아닐 수 있습니다."
    },
    {
      "q": "순서표의 잘못을 고칠 때 함께 적어야 할 것은?",
      "o": [
        "막는 부품과 막히는 방향",
        "부품의 색",
        "작업자의 나이",
        "도면 번호만"
      ],
      "y": "「무엇이 어느 쪽을 막는다 → 고친 순서」로 적으면 다른 사람도 까닭을 확인할 수 있습니다."
    }
  ],
  "4": [
    {
      "q": "머리 안쪽에 육각 홈이 파인 볼트를 조일 공구는?",
      "o": [
        "L형 육각 렌치",
        "양구 스패너",
        "십자 드라이버",
        "플라이어"
      ],
      "y": "홈에 끼우는 공구가 필요합니다. 머리 바깥이 육각이면 스패너를 씁니다."
    },
    {
      "q": "대각선으로 나누어 체결하도록 지정된 네 볼트 덮개의 조임 방법은?",
      "o": [
        "모두 손으로 물린 뒤 대각선으로 나눠 조인다",
        "한 개를 끝까지 조이고 다음으로 간다",
        "시계 방향으로 하나씩 끝까지 조인다",
        "두 개만 조인다"
      ],
      "y": "모두 가볍게 물린 후 대각선으로 나누어 조이면 기울어짐을 줄일 수 있습니다. 토크와 단계 수는 작업표를 따릅니다."
    },
    {
      "q": "축에 빡빡한 베어링을 밀어 넣을 때 힘을 주는 곳은?",
      "o": [
        "축과 맞닿는 안쪽 고리",
        "바깥 고리",
        "볼이 보이는 틈",
        "고리 아무 데나"
      ],
      "y": "빡빡한 쪽 고리를 밀어야 볼에 힘이 지나가지 않습니다."
    }
  ],
  "5": [
    {
      "q": "순서를 검토한 글로 가장 좋은 것은?",
      "o": [
        "「풀리가 스패너가 돌 자리를 막으므로 볼트를 먼저 조인다」",
        "「순서가 이상하다」",
        "「다시 한다」",
        "「볼트가 중요하다」"
      ],
      "y": "막는 부품, 막히는 곳, 고친 순서가 모두 있어야 짝이 같은 방법으로 확인할 수 있습니다."
    },
    {
      "q": "짝의 순서를 검토하다가 한 단계에서 멈췄습니다. 다음에 할 일은?",
      "o": [
        "멈춘 단계 번호와 까닭을 적고 순서를 고친다",
        "모르는 척 끝까지 진행한다",
        "처음부터 모두 지운다",
        "공구를 더 큰 것으로 바꾼다"
      ],
      "y": "어느 단계에서 왜 막혔는지가 순서를 고치는 근거가 됩니다."
    },
    {
      "q": "덮개를 씌우면 안이 보이지 않습니다. 안쪽 볼트 조임은 언제 확인하나요?",
      "o": [
        "덮개를 씌우기 전",
        "덮개를 씌운 뒤",
        "전원을 넣은 뒤",
        "확인하지 않는다"
      ],
      "y": "가려지기 전에 확인합니다. 점검은 「어디를」만이 아니라 「언제」까지 정합니다."
    }
  ],
  "6": [
    {
      "q": "롤러 축의 바깥지름을 잴 측정면은?",
      "o": [
        "외측 측정면",
        "내측 측정면",
        "깊이 바",
        "본척 끝면"
      ],
      "y": "바깥지름·두께는 두 외측 측정면 사이에 부품을 물려 잽니다."
    },
    {
      "q": "원형 구멍 Ø47의 축에 직각인 같은 단면 안에서 캘리퍼스 내측 측정면을 평행 이동할 때 지름에 해당하는 값은?",
      "o": [
        "구멍 안에서 측정면을 조금씩 움직여 찾은 가장 큰 값",
        "가장 작은 값",
        "처음 닿았을 때의 값",
        "두 번 잰 값 중 아무것이나"
      ],
      "y": "원의 중심을 지나는 현이 가장 깁니다. 축에 대해 측정기를 기울이지 않습니다."
    },
    {
      "q": "축 키홈의 깊이를 잴 때 쓰는 부분은?",
      "o": [
        "깊이 바",
        "외측 측정면",
        "내측 측정면",
        "고정 나사"
      ],
      "y": "본척 끝을 축 바깥면에 대고 깊이 바를 홈 바닥까지 내립니다."
    }
  ],
  "7": [
    {
      "q": "외측 측정면을 닦고 닫았을 때 정상인 모습은?",
      "o": [
        "아들자 0선과 본척 0선이 일직선이다",
        "아들자 0선이 본척 1 mm 선에 있다",
        "측정면 사이로 빛이 보인다",
        "손을 떼면 아들자가 저절로 움직인다"
      ],
      "y": "정상이면 0선끼리, 아들자 끝 「10」 선과 본척 19 mm 선이 일직선입니다."
    },
    {
      "q": "닫았을 때 +0.05가 읽히는 캘리퍼스로 20.10을 읽었습니다. 실제에 가까운 값은?",
      "o": [
        "20.05 mm",
        "20.15 mm",
        "20.10 mm",
        "20.00 mm"
      ],
      "y": "0일 때 이미 0.05가 더 읽히므로 읽은 값에서 0.05를 뺍니다. 어긋난 양을 기록하고 선생님께 알립니다."
    },
    {
      "q": "영점이 맞지 않을 때 할 일은?",
      "o": [
        "캘리퍼스 번호와 어긋난 양을 적고 선생님께 알린다",
        "고정 나사를 세게 조여 맞춘다",
        "측정면을 줄로 갈아 맞춘다",
        "그대로 잰다"
      ],
      "y": "측정기를 스스로 고치지 않습니다. 기록을 남기고 다른 측정기로 바꾸거나 보정값을 함께 씁니다."
    }
  ],
  "8": [
    {
      "q": "버니어 캘리퍼스 눈금을 읽으세요.",
      "cal": [
        10,
        40
      ]
    },
    {
      "q": "버니어 캘리퍼스 눈금을 읽으세요.",
      "cal": [
        40,
        70
      ]
    },
    {
      "q": "아들자 숫자 「3」 눈금이 본척과 일직선입니다. 본척값에 더할 값은?",
      "o": [
        "0.30 mm",
        "0.03 mm",
        "0.15 mm",
        "3 mm"
      ],
      "y": "아들자 숫자는 0.1 mm 단위입니다. 「3」은 6번째 눈금이라 6 × 0.05 = 0.30 mm입니다."
    }
  ],
  "9": [
    {
      "q": "같은 조건으로 두 번 잰 기록은?",
      "o": [
        "같은 위치·같은 방향에서 같은 힘으로 두 번",
        "첫 번째는 가운데, 두 번째는 끝에서",
        "첫 번째는 세게, 두 번째는 가볍게",
        "두 사람이 한 번씩"
      ],
      "y": "개인 반복 측정은 한 사람이 같은 조건으로 두 번 잽니다. 두 사람 비교는 다음 주에 합니다."
    },
    {
      "q": "두 번 잰 값이 59.95와 60.00입니다. 아들자 몇 눈금 차이인가요?",
      "o": [
        "1눈금(0.05 mm)",
        "5눈금",
        "0.5눈금",
        "2눈금"
      ],
      "y": "60.00 − 59.95 = 0.05 mm = 최소 읽음값 한 눈금입니다."
    },
    {
      "q": "롤러 바깥지름을 잴 때 캘리퍼스 본척은 롤러 축과 어떤 각을 이뤄야 하나요?",
      "o": [
        "직각",
        "나란함",
        "45°",
        "아무 각이나"
      ],
      "y": "비스듬히 대면 지름보다 긴 거리를 재게 되어 값이 커집니다."
    }
  ],
  "10": [
    {
      "q": "짝이 같은 곳을 다시 잴 때 맞는 방법은?",
      "o": [
        "내 값을 보지 않고 따로 읽고 기록한 뒤 비교한다",
        "내 값을 듣고 같은 값이 나올 때까지 잰다",
        "내 캘리퍼스를 물린 채 그대로 읽는다",
        "다른 곳을 잰다"
      ],
      "y": "앞 사람의 값을 알면 같은 값으로 맞춰 읽기 쉽습니다. 각자 기록한 뒤 비교합니다."
    },
    {
      "q": "A 10.00 mm, B 10.20 mm입니다. 큰 값 − 작은 값은?",
      "o": [
        "0.20 mm",
        "0.02 mm",
        "20.20 mm",
        "0.40 mm"
      ],
      "y": "10.20 − 10.00 = 0.20 mm, 아들자 4눈금 차이입니다."
    },
    {
      "q": "두 사람의 값이 같아도 둘 다 틀릴 수 있는 경우는?",
      "o": [
        "같은 캘리퍼스의 영점이 어긋나 있을 때",
        "측정면을 닦았을 때",
        "눈을 눈금과 직각에 두었을 때",
        "같은 위치를 쟀을 때"
      ],
      "y": "같은 측정기를 쓰면 영점 어긋남이 두 값에 똑같이 들어갑니다. 7주 확인 기록이 필요한 까닭입니다."
    }
  ],
  "11": [
    {
      "q": "눈금을 비스듬히 보면 생기는 잘못은?",
      "o": [
        "시차 — 맞은 눈금을 옆 눈금으로 읽는다",
        "영점이 바뀐다",
        "측정면이 닳는다",
        "부품이 늘어난다"
      ],
      "y": "눈을 눈금과 직각에 두고 읽어야 맞은 눈금을 바로 찾습니다."
    },
    {
      "q": "평행한 두 면을 수직 거리 대신 비스듬한 선을 따라 쟀을 때 그 선의 길이는?",
      "o": [
        "실제보다 크게 나온다",
        "실제보다 작게 나온다",
        "같다",
        "0이 된다"
      ],
      "y": "두 평행면 사이의 최단 거리는 수직 거리입니다. 비스듬한 선은 이보다 깁니다."
    },
    {
      "q": "다시 잰 뒤 기록에 함께 남길 것은?",
      "o": [
        "바꾼 조건(위치·자세)과 다시 잰 값",
        "처음 값만",
        "짝의 이름만",
        "캘리퍼스 색"
      ],
      "y": "무엇을 바꿨더니 차이가 줄었는지가 남아야 다른 사람이 같은 방법으로 확인할 수 있습니다."
    }
  ],
  "12": [
    {
      "q": "Ø47 위 치수 허용차 +0.025, 아래 치수 허용차 0의 허용 범위는?",
      "o": [
        "47.000~47.025 mm",
        "46.975~47.025 mm",
        "47.000~47.250 mm",
        "47.025~47.050 mm"
      ],
      "y": "최소 허용 치수 = 47 + 0, 최대 허용 치수 = 47 + 0.025입니다."
    },
    {
      "q": "60 ± 0.1에서 측정값 59.90은?",
      "o": [
        "합격 — 양끝 값도 범위에 든다",
        "불합격",
        "반올림하면 합격",
        "알 수 없다"
      ],
      "y": "허용 범위는 59.90~60.10이고 양끝 값을 포함합니다."
    },
    {
      "q": "47.031은 최대 허용 치수 47.025보다 얼마나 큰가요?",
      "o": [
        "0.006 mm",
        "0.031 mm",
        "0.06 mm",
        "0.025 mm"
      ],
      "y": "47.031 − 47.025 = 0.006 mm 벗어나 불합격입니다."
    }
  ],
  "13": [
    {
      "q": "최소 틈새를 구하는 조합은?",
      "o": [
        "가장 작은 구멍 − 가장 큰 축",
        "가장 큰 구멍 − 가장 작은 축",
        "가장 큰 구멍 − 가장 큰 축",
        "가장 작은 구멍 − 가장 작은 축"
      ],
      "y": "구멍이 가장 작고 축이 가장 클 때 가장 빡빡합니다."
    },
    {
      "q": "구멍 20.000~20.030, 축 19.975~19.995의 최대 틈새는?",
      "o": [
        "0.055 mm",
        "0.005 mm",
        "0.030 mm",
        "0.020 mm"
      ],
      "y": "가장 큰 구멍 − 가장 작은 축 = 20.030 − 19.975 = 0.055 mm입니다."
    },
    {
      "q": "「구멍 − 축」이 음수로 나오면?",
      "o": [
        "죔새 — 축이 더 커서 눌러 끼워야 한다",
        "틈새가 크다",
        "계산이 틀렸다",
        "헐거운 끼워맞춤이다"
      ],
      "y": "음수의 크기만큼 축이 구멍보다 큽니다. 이것을 죔새라고 합니다."
    }
  ],
  "14": [
    {
      "q": "최소 틈새가 0 이상이고 축이 구멍보다 커질 수 없는 끼워맞춤은?",
      "o": [
        "헐거운 끼워맞춤",
        "억지 끼워맞춤",
        "중간 끼워맞춤",
        "열박음"
      ],
      "y": "구멍 최소에서 축 최대를 뺀 값이 0 이상입니다. 경계에서는 틈새가 0일 수 있습니다."
    },
    {
      "q": "축과 함께 돌고 빠지면 안 되는 베어링 안쪽 고리에 알맞은 것은?",
      "o": [
        "억지 끼워맞춤",
        "헐거운 끼워맞춤",
        "끼워맞춤 없이 올려놓기",
        "접착제만 바르기"
      ],
      "y": "돌면서 미끄러지지 않도록 언제나 죔새가 생기게 합니다."
    },
    {
      "q": "청소할 때 손으로 빼야 하고 돌 때는 축과 함께 돌아야 하는 롤러는?",
      "o": [
        "헐거운 끼워맞춤에 멈춤나사로 고정",
        "억지 끼워맞춤",
        "용접",
        "중간 끼워맞춤에 망치로 빼기"
      ],
      "y": "빼낼 수 있게 틈새를 두고, 함께 도는 일은 멈춤나사가 맡습니다."
    }
  ],
  "15": [
    {
      "q": "받침대 바닥과 베드 사이의 틈을 볼 도구는?",
      "o": [
        "틈새 게이지",
        "다이얼 게이지",
        "캘리퍼스 깊이 바",
        "직각자"
      ],
      "y": "얇은 판(0.05 mm 등)이 틈에 들어가는지로 들뜸을 봅니다."
    },
    {
      "q": "교사의 무동력 모형 검사에서 롤러 바깥면의 흔들림을 숫자로 읽을 도구는?",
      "o": [
        "다이얼 게이지",
        "틈새 게이지",
        "스패너",
        "수평기"
      ],
      "y": "교사의 검사 기록에서 접촉자의 움직임에 따른 다이얼 지침의 최댓값과 최솟값의 차이를 읽습니다."
    },
    {
      "q": "조립하면 가려지는 곳은 언제 확인하나요?",
      "o": [
        "가려지기 전",
        "가린 뒤",
        "시운전 뒤",
        "확인하지 않는다"
      ],
      "y": "관찰 위치를 정할 때 「언제」까지 함께 정합니다."
    }
  ],
  "16": [
    {
      "q": "베어링 구멍은 범위 안인데 롤러가 흔들립니다. 맞는 판단은?",
      "o": [
        "치수 말고 다른 원인(바닥 틈·조임 등)을 찾는다",
        "치수가 맞으니 문제없다",
        "흔들림은 무시한다",
        "구멍을 더 크게 깎는다"
      ],
      "y": "한 곳의 지름은 받침대의 기울어짐이나 조임 상태를 알려 주지 않습니다."
    },
    {
      "q": "교체 전 구멍 47.12는 최대 허용 치수 47.025보다 얼마나 큰가요?",
      "o": [
        "0.095 mm",
        "0.12 mm",
        "0.025 mm",
        "0.95 mm"
      ],
      "y": "47.12 − 47.025 = 0.095 mm입니다."
    },
    {
      "q": "흔들림 기준이 0.3 mm 이하일 때 0.45 mm는?",
      "o": [
        "기준을 넘는다",
        "기준 안이다",
        "기준과 같다",
        "알 수 없다"
      ],
      "y": "0.45는 0.3보다 큽니다. 기준을 초과했음을 기록하고 교사에게 알립니다."
    }
  ],
  "17": [
    {
      "q": "구멍 20.000~20.030에서 H2 20.034는?",
      "o": [
        "불합격 — 0.004 mm 크다",
        "합격",
        "불합격 — 0.034 mm 크다",
        "반올림하면 합격"
      ],
      "y": "20.034 − 20.030 = 0.004 mm 벗어납니다."
    },
    {
      "q": "H1 20.025와 S1 19.983의 지름 차이는?",
      "o": [
        "0.042 mm",
        "0.008 mm",
        "0.052 mm",
        "0.058 mm"
      ],
      "y": "20.025 − 19.983 = 0.042 mm, 허용 틈새 0.005~0.055 안입니다."
    },
    {
      "q": "돌 때마다 같은 각도에서 걸린다면 먼저 볼 곳은?",
      "o": [
        "그 각도의 축·구멍 표면과 다른 단면의 지름",
        "가운데 한 곳의 지름만",
        "부품표",
        "공구함"
      ],
      "y": "같은 각도에서 반복되면 그 자리의 흠·이물질이나 원이 찌그러진 곳을 의심합니다."
    }
  ]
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
        finish(Number(f.value) === +ans.toFixed(2), isMic ? '슬리브 ' + w + ' + 딤블 ' + k + ' × 0.01 = ' + ans.toFixed(2) + ' mm' : '본척 ' + w + ' + 아들자 ' + k + '번째 × 0.05 = ' + ans.toFixed(2) + ' mm');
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
    const slides=[...document.querySelectorAll('#slides article.slide')];
    if (slides.length) {
  function addRecap(anchor,questions,why) {
    const review=document.createElement('section');
    review.className='step-recap';
    const d=document.createElement('details');
    const hint=document.createElement('details');
    function node(tag,value) {
      const n=document.createElement(tag);
      n.textContent=value;
      return n;
    }
    d.append(node('summary','같이 복습하자'));
    for (const q of new Set(questions)) d.append(node('p', q));
    hint.append(node('summary','근거 보기'),node('p',why));
    d.ontoggle=()=>{ if(!d.open)hint.open=false; };
    d.append(hint);review.append(d);anchor.before(review);
  }
  const recapStyle=document.createElement('style');
  recapStyle.textContent='.step-recap{padding:10px 14px;margin:.8em 0;border-radius:12px;background:#f4fafa;color:#143742;border:1px solid #a0c6c8;text-align:left;overflow-wrap:anywhere}.step-recap summary{font-weight:750;line-height:1.65;cursor:pointer;padding:.55rem;color:#14545a}.step-recap details details{border-top:1px solid #a0c6c8}.step-recap p{font-size:1rem;color:#173c47;line-height:1.6}.step-recap summary:focus-visible{outline:2px solid #087d84}';
  document.head.append(recapStyle);
      const recapAnswers=["1번 받침대 본체, 2번 베어링 보스, 5번 볼 베어링, 6번 육각 볼트입니다. 왼쪽과 오른쪽의 같은 부품은 품번이 같습니다. 볼트는 앞에서 두 개만 보여도 한 조에는 네 개가 필요합니다.", "볼트만으로 높이를 정할 수 없습니다. 그림에서 평판 밑면이 닿는 평행대 윗면이 높이 기준이고, 고정 조는 옆 위치를 정하며 움직이는 조는 평판을 누릅니다.", "서로의 통로가 열려 있고 위치 결정과 공구 접근 등 다른 선행 조건도 없다면 바꿀 수 있습니다. 이 볼펜 모형은 앞통을 먼저 닫으면 심과 스프링이 들어갈 앞쪽이 막혀 순서를 바꿀 수 없습니다.", "이 모의 시연은 덮개 위에서 나사 축을 따라 아래로 접근했습니다. 십자 홈에 끝이 닿고 손잡이를 돌리는 동안 간섭이 없었으므로 이 공구의 회전 공간은 충분합니다.", "수정한 카드 순서에서 볼트를 조일 때 스패너 자리가 열려 있는지 먼저 봅니다. 풀리를 놓은 다음에는 축이 걸림 없이 회전하는지도 확인 항목으로 남깁니다.", "끝으로만 집으면 접촉이 불안정해 기울기나 힘의 영향을 받기 쉽습니다. 그림의 외측 측정면 안쪽에서 축과 본척이 직각을 이루는 경우와 비교합니다. 오차 방향은 이 정보만으로 정할 수 없습니다.", "닫았을 때 0.05 mm 크게 읽히므로 보정량은 −0.05 mm입니다. 기록상 20.05 − 0.05 = 20.00 mm입니다. 실제 수업에서는 영점 이상을 기록해 알리고 다른 기구로 다시 확인합니다.", "0선 다음부터 여덟 번째 눈금입니다. 숫자 4는 0.40 mm이고 한 눈금이 0.05 mm이므로 0.40 ÷ 0.05 = 8입니다.", "같은 조건이 아닙니다. 가는 왼쪽 끝에서 5 mm 떨어진 같은 자리여도 0°와 90°는 서로 다른 방향입니다. 0°로 반복한 값끼리 비교하고 90° 값은 따로 기록합니다.", "일치만으로 정확하다고 판단할 수 없습니다. 두 사람 모두 같은 영점 오차를 놓치면 같은 값이 나올 수 있습니다. 시범의 두 값은 6.10 − 6.05 = 0.05 mm로 한 눈금 차이입니다.", "12번 보스의 처음 값 10.00과 10.20 mm, 버가 걸린 위치, 끝에서 3 mm 안쪽으로 옮긴 조건, 다시 잰 10.00과 10.05 mm를 함께 남깁니다. 차이는 0.20 mm에서 0.05 mm로 줄었습니다.", "주어진 판정 규칙에서는 기록값을 그대로 29.98~30.04 mm와 비교합니다. 30.044 mm는 상한보다 0.004 mm 크므로 30.04 mm로 반올림해 합격으로 바꿀 수 없습니다.", "틈새가 가장 작아집니다. 가장 작은 구멍 10.000 mm에서 가장 큰 핀 9.995 mm를 빼면 지름 틈새는 0.005 mm입니다. 반대 조합의 최대 틈새는 10.015 − 9.986 = 0.029 mm입니다.", "가의 최소 틈새는 20.000 − 19.995 = 0.005 mm이고 최대는 20.030 − 19.975 = 0.055 mm입니다. 틈새가 있어 청소할 때 롤러를 빼기 쉽습니다. 운전 중에는 축과 함께 돌도록 멈춤나사가 상대 회전을 막습니다.", "맞닿은 뒤 가려지는 면은 조립하기 직전에 위치와 상태를 남깁니다. 가의 바닥 밑면은 미리 보고, 조립 뒤에는 같은 받침대 앞뒤에서 0.05 mm 틈새 게이지가 들어가는지 대조합니다.", "5번은 두 구멍 지름이 범위 안인데도 흔들림 0.45 mm가 기준 0.30 mm를 넘고 한 바퀴에 한 번 걸립니다. 오른쪽 바닥 앞에 0.05 mm 게이지가 들어간 기록을 바탕으로 기준면 접촉과 축 정렬을 더 확인합니다. 원인은 아직 확정할 수 없습니다.", "가운데 한 곳이라는 기록만으로는 방향과 기준면 접촉을 재현하기 어렵습니다. R-6의 H1과 S1에 측정 위치·방향을 표시하고 20.025 − 19.983 = 0.042 mm를 남깁니다. H2는 상한 20.030 mm를 0.004 mm 넘습니다. 걸린 각도와 기준면 접촉도 따로 기록합니다."];
      const samples={
  "1": [
    "RB-20 부품 목록 일부",
    [
      "품명",
      "규격",
      "한 조 수량"
    ],
    [
      "받침대 본체",
      "바닥 100 × 60 mm",
      "2"
    ],
    [
      "베어링 보스",
      "Ø70 mm",
      "2"
    ],
    [
      "롤러",
      "Ø60 mm",
      "1"
    ],
    [
      "볼 베어링",
      "6204",
      "2"
    ],
    [
      "육각 볼트",
      "M10 × 25",
      "4"
    ]
  ],
  "4": [
    "응용 · 덮개를 옆에서 본 모의 시연",
    [
      "살핀 곳",
      "관찰 기록"
    ],
    [
      "덮개 윗면",
      "십자 홈 나사 4개의 축이 수직"
    ],
    [
      "공구 끝",
      "위에서 ↓ 십자 홈까지 내려감"
    ],
    [
      "손잡이",
      "돌리는 동안 주위 벽에 닿지 않음"
    ]
  ],
  "5": [
    "풀리 조립 모의 카드",
    [
      "구분",
      "기록"
    ],
    [
      "처음",
      "풀리를 먼저 놓자 스패너가 볼트에 닿지 않음"
    ],
    [
      "수정",
      "볼트 조이기 → 풀리 놓기"
    ],
    [
      "기능 요구",
      "축이 걸리지 않고 회전"
    ]
  ],
  "7": [
    "그림은 영점이 맞는 예 · C-03은 별도 기록",
    [
      "기구",
      "닫았을 때",
      "측정 기록"
    ],
    [
      "C-03",
      "+0.05 mm",
      "20.05 mm"
    ]
  ],
  "9": [
    "같은 자리에서의 두 상황",
    [
      "기록",
      "첫 방향",
      "둘째 방향"
    ],
    [
      "가 · 시범",
      "0°",
      "0°"
    ],
    [
      "가 · 비교",
      "0°",
      "90°"
    ]
  ],
  "10": [
    "11번 바닥 두께 · 최소 읽음값 0.05 mm",
    [
      "측정자",
      "본척",
      "맞은 눈금"
    ],
    [
      "A",
      "6 mm",
      "1번째"
    ],
    [
      "B",
      "6 mm",
      "2번째"
    ]
  ],
  "11": [
    "12번 보스 길이 · 단위 mm",
    [
      "조건",
      "A",
      "B"
    ],
    [
      "끝에서 B의 측정면이 버에 걸림",
      "10.00",
      "10.20"
    ],
    [
      "끝에서 3 mm 안쪽으로 옮김",
      "10.00",
      "10.05"
    ]
  ],
  "12": [
    "응용 · 기록된 값을 그대로 판정",
    [
      "기준 치수",
      "허용차",
      "기록값"
    ],
    [
      "30.00 mm",
      "−0.02 ~ +0.04 mm",
      "30.044 mm"
    ]
  ],
  "14": [
    "가 · 롤러와 축의 사용 조건",
    [
      "항목",
      "범위와 요구"
    ],
    [
      "구멍 지름",
      "20.000 ~ 20.030 mm"
    ],
    [
      "축 지름",
      "19.975 ~ 19.995 mm"
    ],
    [
      "청소할 때",
      "손으로 분리"
    ],
    [
      "사용할 때",
      "롤러와 축이 함께 회전"
    ]
  ],
  "16": [
    "5번 교체 후 가상 기록 · 단위 mm",
    [
      "항목",
      "기준",
      "관찰"
    ],
    [
      "좌우 구멍",
      "47.000 ~ 47.025",
      "47.010 / 47.008"
    ],
    [
      "흔들림",
      "0.30 이하",
      "0.45"
    ],
    [
      "회전",
      "걸림 없음",
      "한 바퀴에 한 번 걸림"
    ],
    [
      "오른쪽 바닥 앞",
      "접촉 확인",
      "0.05 게이지 들어감"
    ]
  ],
  "17": [
    "R-6 · 조립 전후 모의 기록",
    [
      "항목",
      "기준 또는 기록"
    ],
    [
      "구멍 허용 범위",
      "20.000 ~ 20.030 mm"
    ],
    [
      "축 허용 범위",
      "19.975 ~ 19.995 mm"
    ],
    [
      "구멍",
      "H1 가운데 한 곳 20.025 mm · H2 20.034 mm"
    ],
    [
      "축",
      "S1 가운데 한 곳 19.983 mm"
    ],
    [
      "조립 뒤",
      "H1과 S1 조립 후 한 바퀴마다 같은 각도에서 한 번 걸림"
    ],
    [
      "기준면 접촉",
      "기록 없음"
    ]
  ]
};
      function supply(slide,week) {
        const before=slide.querySelector('.demo');
        const sample=samples[week];
        if (week===9) {
          before.innerHTML=before.innerHTML.replace('한 눈금 차이, 한 번 더 잽니다.', '한 눈금 차이입니다. 이 사례는 비교 연습을 위해 한 번 더 관찰합니다.');
        }
        if (week===16) {
          before.innerHTML=before.innerHTML.replace('치수로 설명됨.', '구멍 치수 초과가 한 가지 원인일 수 있습니다.');
        }
        if (week===8) {
          const figure=document.createElement('figure');
          figure.className='aw-ruler';
          figure.innerHTML=caliper(23.45,false);
          const cap=document.createElement('figcaption');
          cap.textContent='아들자 눈금 · 위는 본척, 아래는 아들자입니다. 0 다음 칸부터 세어 보세요.';
          figure.appendChild(cap);
          before.before(figure);
        }
        if (!sample) return;
        const table=document.createElement('table');
        table.className='aw-observe';
        table.createCaption().textContent=sample[0];
        sample.slice(1).forEach((cells,i)=>{
          const row=table.insertRow();
          cells.forEach(value=>{
            const el=document.createElement(i?'td':'th');
            el.textContent=value;
            row.appendChild(el);
          });
        });
        before.before(table);
      }
      recapStyle.textContent+=`
      .slide .prompt[hidden]{display:none!important}
      .aw-observe{background:white;color:#142d3b;border-collapse:collapse;width:100%;margin:.8rem 0;font-size:1rem;line-height:1.45}
      .aw-observe caption{color:#143742;text-align:left;padding:.4em 0;font-weight:700}
      .aw-observe :is(th,td){border:1px solid #84999c;background:white;color:#142d3b;padding:.4em;text-align:left;overflow-wrap:anywhere}
      .aw-observe th{background:#dbeeea}
      .aw-ruler{margin:.7em 0;overflow:auto}
      .aw-ruler svg{width:100%;min-width:555px;height:auto}
      #slide-activity-record :is(section,figure){min-width:0;max-width:100%;overflow-wrap:anywhere}
      @media screen and (max-width:600px){
        body.slide-activity-page #slide-activity-record{padding:.3rem}
        body.slide-activity-page #slide-activity-record section{padding:.55em}
        .aw-observe :is(th,td){font-size:.88rem;padding:.25em;word-break:normal}
        #slides figure,#slide-activity-record figure{margin:.5em auto;overflow-x:auto}
      }
      @media print{
        .step-recap{display:none!important}
        body.slide-activity-page #slide-activity-record{padding:0;margin:0;font:10pt/1.3 "Malgun Gothic",sans-serif}
        body.slide-activity-page #slide-activity-record section{margin:2mm auto;padding:2mm}
        body.slide-activity-page #slide-activity-record h1{margin:0 0 2mm;font-size:15pt}
        body.slide-activity-page #slide-activity-record p{margin:1mm 0}
        body.slide-activity-page #slide-activity-record figure{display:block!important;margin:1mm auto;overflow:visible}
        body.slide-activity-page #slide-activity-record svg{display:block;min-width:0!important;max-width:100%;max-height:82mm;margin:0 auto}
        body.slide-activity-page #slide-activity-record .aw-observe{margin:1mm auto;font-size:10pt}
        body.slide-activity-page #slide-activity-record .aw-observe :is(th,td){padding:.6mm 1mm}
      }`;
      const reset=new MutationObserver(entries=>{for(const {target} of entries) if(target.hidden)target.querySelectorAll('.step-recap details[open]').forEach(e=>e.open=false);});
      slides.forEach(sl=>reset.observe(sl,{attributes:true,attributeFilter:['hidden']}));
      const script=document.createElement('script');
      script.src=location.protocol==='file:'?'../links/slide-activity.js':'https://hongyul67-cpu.github.io/links/slide-activity.js';
      script.onload=()=>{
        for (const slide of slides) {
          const week=Number(slide.querySelector('small').textContent.match(/(\d+)주/)[1]);
          const module=week<6?1:week<12?2:3;
          const url=new URL(location.href);url.searchParams.set('w',week);url.searchParams.delete('activity');url.hash='slides';
          const question=slide.querySelector('.prompt') || slide.querySelector('p:last-child');
          const items=[{label:'응용 · '+week+'주 유인물',url:'handout/w'+String(week).padStart(2,'0')+'.html'},
            {label:'응용 · '+week+'주 도면·기록에 적용하는 짝 실습',url:'handout/class-w'+String(week).padStart(2,'0')+'.html#practice'},
            {label:'응용 · 기초·심화 보충지 · '+module+'단원',url:'handout/m'+module+'-plus.html'}];
          supply(slide,week);
          question.hidden=true;
          const marker=document.createElement('span');slide.append(marker);
          addRecap(marker,[question.textContent],recapAnswers[week-1]);marker.remove();
          if(window.SlideActivity.mount({key:'assembly/'+location.pathname.split('/').pop()+'/'+week,
            title:slide.querySelector('h3').textContent,source:[...slide.children].filter(s=>!['SMALL','H3'].includes(s.tagName)&&s!==question&&!s.matches('.step-recap,.demo')),
            questions:[question.textContent,'그 판단의 근거로 짚은 도면의 위치나 시범의 값·단위를 쓰세요.'],
            anchor:slide,where:'beforeend',url:url.href,current:!slide.hidden,items}))return;
        }
      };
      document.head.append(script);
    }
    document.querySelectorAll('[data-practice]').forEach(practice);
    if (location.hash === '#practice') { var p = document.getElementById('practice'); if (p) setTimeout(function () { p.scrollIntoView(); }, 60); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
