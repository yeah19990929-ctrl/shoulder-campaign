/*
 * 주간 기업 발굴 데이터
 * - 매주 월요일, 아래 WEEKS 배열 맨 앞에 새 주차 객체를 추가합니다.
 * - issueType: "용역" | "채용" | "예산·준공" | "인증"
 * - signal: "강" (이번 주 직접 확인) | "중" (최근 1개월 내 확인) | "약" (간접 신호)
 * - contact.verified: true = 공개 출처에서 번호 확인 / false = 대표 창구 경유, 담당자 확인 필요
 * - relaxed: 기준 완화(800명/500명)로 채운 경우 "800" 또는 "500", 아니면 생략
 */
window.WEEKS = [
  {
    week: "2026-12-21",
    label: "2026년 12월 4주차 (12/21 월)",
    collectedAt: "2026-12-21",
    emptyHubs: [],
    note: "연말을 맞아 지자체·지방공기업이 4분기 산업안전보건위원회에서 2027년 안전보건계획을 확정한 소식이 지난 7일 안에 몰려, 이를 가장 강한 신호로 보고 우선했습니다(지방공기업·지자체는 1,000명 미만도 포함). 여수시(광주자생한방병원)와 부산교통공사(부산자생한방병원)는 새 이슈가 생겨 재등장했습니다. 덜 알려진 중견기업 쪽은 새로 확인된 이슈가 드물어 분당·수원자생한방병원에는 신호가 약한 곳을 넣었고, 평촌자생한의원은 제외했습니다.",
    companies: [
      {
        id: "songpa-sisul", hub: "잠실", name: "송파구시설관리공단", type: "공공기관", employees: "1,000명 미만 (지방공기업 예외 적용, 확인 필요)",
        jobs: "체육·주차·시설 운영 현업 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "4분기 산업안전보건위원회(12/11)에서 2027년 안전보건관리계획 의결 — 전 사업장 안전점검·위험성평가 내실화, 근로자 건강관리 포함. ISO 45001 인증 2029년까지 연장 (12/16 보도)",
        source: "https://www.gukjenews.com/news/articleView.html?idxno=3784492",
        contact: { dept: "안전보건 담당 부서 / 경영지원(홍보)", phone: "", email: "", note: "공단 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "막 의결한 2027년 안전보건관리계획의 근로자 건강관리 항목을 채울 시설 현업 인력 근골격계 관리"
      },
      {
        id: "bucheon-city", hub: "부천", name: "부천시청", type: "지자체", employees: "수천 명 (현업근로자 포함, 추정)",
        jobs: "도로·환경·시설 현업직 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "2026년 제4분기 산업안전보건위원회(12/16) 개최 — 관리감독자 안전교육·사업장 점검 결과 검토, 2027년 부천시 산업안전보건 추진계획 심의 (12/17 보도)",
        source: "http://www.yitoday.com/news/articleView.html?idxno=585939",
        contact: { dept: "행정안전국 산업안전 담당 부서", phone: "", email: "", note: "시청 대표번호로 산업안전보건위원회 주관 부서 연결 요청", verified: false },
        hook: "2027년 산업안전보건 추진계획에 바로 넣을 수 있는 현업근로자 근골격계 예방 관리"
      },
      {
        id: "daedeok-gu", hub: "대전", name: "대전 대덕구청", type: "지자체", employees: "1,000명 미만 (지자체 예외 적용, 확인 필요)",
        jobs: "환경·시설 현업직 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "2026년 4분기 산업안전보건위원회(12/14)에서 2027년 안전·보건관리계획 심의 — 산업재해 제로 목표, 정기 위험성평가·현장 점검·안전보건교육 강화",
        source: "http://www.gocj.net/news/articleView.html?idxno=155398",
        contact: { dept: "산업안전보건위원회 주관 부서(안전 담당)", phone: "", email: "", note: "구청 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "산업재해 제로 목표를 받쳐 줄 현업근로자의 허리·어깨 부담 예방 관리"
      },
      {
        id: "ulsan-donggu", hub: "울산", name: "울산 동구청", type: "지자체", employees: "1,000명 미만 (지자체 예외 적용, 확인 필요)",
        jobs: "환경·시설 현업직 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "2026년 4분기 산업안전보건위원회(12/17) 개최 — 2027년도 산업안전보건관리 종합계획 수립안 심의, 위험성평가·작업환경측정 지속 추진",
        source: "https://www.webeconomy.co.kr/news/articleView.html?idxno=2421170",
        contact: { dept: "산업안전보건 담당 부서", phone: "", email: "", note: "구청 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "2027년 산업안전보건관리 종합계획에 담을 현업근로자 근골격계 예방 관리"
      },
      {
        id: "ganghwa-gun", hub: "인천", name: "인천 강화군청", type: "지자체", employees: "1,000명 미만 (지자체 예외 적용, 확인 필요)",
        jobs: "도로·환경·농업 현업직 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "4분기 산업안전보건위원회(12/14)에서 2027년 1분기 중점 추진계획 의결 — ISO 45001 인증 추진, 근골격계질환 예방·관리 프로그램 신규 운영, 하반기 현업근로자 건강상담 실시 (12/15 보도)",
        source: "https://www.kinn.co.kr/news/article.html?no=851752",
        contact: { dept: "산업안전보건 담당 부서", phone: "", email: "", note: "군청 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "내년에 새로 여는 근골격계질환 예방·관리 프로그램을 한의 진료·상담과 함께 꾸리는 현업근로자 관리"
      },
      {
        id: "yeosu", hub: "광주", name: "여수시청", type: "지자체", employees: "현업근로자 약 1,500명",
        jobs: "도로·환경·시설 현업직", issueType: "용역", signal: "강",
        issue: "재등장: 유해요인조사 사후관리로 근골격계질환 예방교육 실시(12/10, 보건소 동의보감홀 — 폼롤러·스트레칭 실습). 참여자들이 지속적인 건강관리 프로그램을 희망 (12/17·19 보도)",
        source: "https://www.jnilbo.com/news/articleView.html?idxno=90000094699",
        contact: { dept: "안전총괄과 중대재해팀 / 보건소", phone: "", email: "", note: "시청 대표번호로 안전총괄과 중대재해팀 연결 요청", verified: false },
        hook: "1회성 교육에서 끝내지 않고 참여자가 원한 지속형 건강관리로 잇는 현업근로자 근골격계 관리"
      },
      {
        id: "humetro", hub: "부산", name: "부산교통공사", type: "공공기관", employees: "4,701명 (2024년 12월 기준, 보도)",
        jobs: "도시철도 운전·차량정비·역무 · 교대근무", issueType: "인증", signal: "중",
        issue: "재등장: ISO 45001 국제 안전보건 인증 획득(11/19) — 적용 범위를 6개 사업소에서 17개 전 사업장으로 확대, 11/27 인증서 현판식 (12/2 보도)",
        source: "https://www.joongdo.co.kr/web/view.php?key=20261202010000592",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "전 사업장으로 넓힌 안전보건경영체계에 맞춘 정비·역무 인력 근골격계 관리"
      },
      {
        id: "gimpo-city", hub: "일산", name: "김포시청", type: "지자체", employees: "확인 필요 (지자체)",
        jobs: "도로·환경·시설 현업직 · 장시간 사무", issueType: "예산·준공", signal: "중",
        issue: "현업부서 관리감독자·주무관 88명 대상 하반기 정기 안전보건교육(11/26~27) — 근골격계질환 예방·위험성평가 과목 포함 (11/30 보도)",
        source: "https://www.ggtopnews.com/news/article.html?no=259453",
        contact: { dept: "현업부서 안전보건 담당", phone: "", email: "", note: "시청 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "관리감독자 교육에서 다룬 근골격계 예방을 현장 근로자 진료·상담으로 이어 가는 관리"
      },
      {
        id: "seongnam-dc", hub: "분당", name: "성남도시개발공사", type: "공공기관", employees: "확인 필요 (지방공기업)",
        jobs: "체육·주차·지하차도 등 시설 운영 현업 · 장시간 사무", issueType: "인증", signal: "약",
        issue: "안전보건경영시스템(KOSHA MS) 사후심사 적합 판정 (9/23 보도) — 2007년 지방공기업 최초 KOSHA18001 인증, 찾아가는 건강상담·직무스트레스 프로그램 운영",
        source: "https://www.1gan.co.kr/news/articleView.html?idxno=404674",
        contact: { dept: "사장 직속 안전 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "운영 중인 찾아가는 건강상담에 근골격계 항목을 더하는 시설 현업 인력 관리"
      },
      {
        id: "suwon-uc", hub: "수원", name: "수원도시공사", type: "공공기관", employees: "확인 필요 (지방공기업)",
        jobs: "장사·환경·체육 시설 운영 현업 · 장시간 사무", issueType: "인증", signal: "약",
        issue: "안전보건공단 근로자 건강증진활동 우수사업장 신규 선정 (1/18 보도) — 평가 항목에 작업 관련 근골격계질환 예방 포함, 원거리 근무자 참여 체계 도입",
        source: "https://www.joongboo.com/news/articleView.html?idxno=363714619",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "건강증진 우수사업장 유지 실적으로 쓸 수 있는 현업 인력 근골격계 관리"
      }
    ]
  },
  {
    week: "2026-12-14",
    label: "2026년 12월 3주차 (12/14 월)",
    collectedAt: "2026-12-15",
    emptyHubs: [],
    note: "누구나 아는 대기업(삼성·현대·CJ·롯데·한화·농심 등)은 빼고 덜 알려진 중견기업·지방공기업으로 다시 골랐습니다. 평촌자생한의원은 제외했습니다. 지난 7일 안에 새로 확인된 이슈가 드물어 증설 투자·채용·용역 같은 최근 신호를 우선했고, 10개 병원을 다 채울 후보가 부족해 창원자생한방병원에 2곳(오성사·한국남동발전)을 넣었습니다.",
    companies: [
      {
        id: "amkor", hub: "광주", name: "앰코테크놀로지코리아 (광주공장)", type: "기업", employees: "수천 명 (추정)",
        jobs: "반도체 패키징 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "광주공장 증축 착공식 (10/19) — 2031년까지 3조 원 투자, 약 2,000명 고용 계획. 공장 4개동 2027년 하반기~2028년 상반기 완공 목표",
        source: "https://news.mtn.co.kr/article/2026101915433719881",
        contact: { dept: "광주공장 안전보건 부서 → 홍보", phone: "", email: "", note: "공식 홈페이지 문의 경유. 대규모 신규 채용 전 선제 제안", verified: false },
        hook: "대규모 신규 채용 인력의 입사 초기부터 시작하는 교대근무자 근골격계 예방 관리"
      },
      {
        id: "pajucity", hub: "일산", name: "파주도시공사", type: "공공기관", employees: "1,000명 미만 (지방공기업 예외 적용)",
        jobs: "시설 운영 현업 · 장시간 사무", issueType: "예산·준공", signal: "약",
        issue: "임직원 대상 2026년 참여형 근골격계질환 예방 프로그램 운영 (11/6 실시, 11/10 보도 — 바른 자세 교육·체형 불균형 검사·스트레칭)",
        source: "http://www.newspeak.kr/news/articleView.html?idxno=927904",
        contact: { dept: "안전보건 담당 부서 / 홍보 담당", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "올해 시작한 근골격계 예방 프로그램을 내년에 한의 진료·상담까지 넓히는 연간 관리"
      },
      {
        id: "simmtech", hub: "청주", name: "심텍 (청주 본사·공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "반도체 기판(PCB) 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "충북도·청주시와 4천억 원 규모 생산시설 증설 투자협약 (9/3 보도) — 청주 옥산면에 AI 메모리 모듈 기판 라인 확충, 1단계 2,742억 원. 공시상 투자기간 2026.8~2027.12",
        source: "https://www.ytn.co.kr/_ln/0115_202609031147358881",
        contact: { dept: "안전보건(EHS) 부서 → 홍보·IR", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "증설 라인 가동에 맞춘 교대근무 생산직의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "daeduck", hub: "안산", name: "대덕전자 (안산 본사·공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "반도체 기판(PCB) 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "올해 반도체 기판 시설에 총 7,100억 원 투자 (5월 2,130억 원 + 7월 4,970억 원 공시, 투자기간 2026.7~2027.12)",
        source: "https://en.sedaily.com/finance/2026/07/21/daeduck-electronics-to-invest-710-billion-won-in-chip",
        contact: { dept: "안전보건(EHS) 부서 → 홍보", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "생산 확대로 늘어나는 기판 공정 작업자의 손목·어깨 반복 부담 관리"
      },
      {
        id: "slcorp", hub: "대구", name: "에스엘 (대구 성서공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "자동차 램프 생산 · 조립 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "성서 전자공장 PCB 가공 공정에 이동형 양팔로봇 첫 투입 (4/24) — 대동과 187억 원 규모 대구 미래형 공장 구축 추진, 하반기 대구공장 채용 진행",
        source: "https://www.imaeil.com/page/view/2026042414061156542",
        contact: { dept: "대구공장 안전보건 부서 → 홍보", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "자동화 전환기에 남는 조립·검사 공정 작업자의 목·어깨·허리 부담 관리"
      },
      {
        id: "osungsa", hub: "창원", name: "오성사 (창원공장)", type: "기업", employees: "확인 필요 (1,000명 미만일 수 있음)",
        jobs: "가전·전기기기 생산 · 조립", issueType: "채용", signal: "중",
        issue: "창원공장 보건관리자(인사총무팀 안전보건파트, 신입 또는 경력 2~5년) 채용 — 2027년 1/31 마감",
        source: "https://freehire.me/jobs/bogeongwanrija-ju-oseongsacangweongongjang-vod5bjc6",
        contact: { dept: "인사총무팀 안전보건파트", phone: "", email: "", note: "채용 공고 문의처 경유. 본사 부산 동래구", verified: false },
        hook: "새 보건관리자 부임에 맞춘 조립 라인 작업자의 반복 동작·어깨 부담 관리"
      },
      {
        id: "kosep", hub: "창원", name: "한국남동발전 (진주 본사)", type: "공공기관", employees: "약 2,500명 (추정)",
        jobs: "발전소 운전·정비 교대근무 · 장시간 사무", issueType: "인증", signal: "약",
        issue: "발전사 최초 보건복지부 건강친화기업 인증 및 장관 표창 (2/26 보도)",
        source: "https://www.startuptoday.co.kr/news/articleView.html?idxno=591040",
        contact: { dept: "안전보건(건강관리) 부서 → 홍보실", phone: "", email: "", note: "공식 홈페이지 문의 경유. 진주 본사는 창원자생한방병원이 가장 가까움", verified: false },
        hook: "건강친화기업 인증 이후 교대근무 정비 인력까지 넓히는 근골격계 관리"
      },
      {
        id: "ictr", hub: "인천", name: "인천교통공사", type: "공공기관", employees: "3,145명 (2024년 12월 기준, 보도)",
        jobs: "도시철도 운전·차량정비·시설 유지보수 · 교대근무", issueType: "용역", signal: "약",
        issue: "2026년 근골격계부담작업 유해요인조사 및 직무스트레스 요인 측정 용역 발주 (추정가격 약 3,444만 원, 9/17 마감) — 2024·2025년에도 같은 용역 발주",
        source: "https://www.sankun.com/bid-list/보건진단기관/인천광역시",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "매년 실시하는 유해요인조사 결과를 실제 관리로 잇는 정비·시설 인력 근골격계 관리"
      },
      {
        id: "humetro", hub: "부산", name: "부산교통공사", type: "공공기관", employees: "4,701명 (2024년 12월 기준, 보도)",
        jobs: "도시철도 운전·차량정비·역무 · 교대근무", issueType: "인증", signal: "약",
        issue: "지역 도시철도 운영기관(부산·대구·인천·광주·대전)에서 매년 30건 안팎 산재 승인 반복 보도. 국토부 철도안전관리 수준평가 최우수",
        source: "https://www.sedaily.com/article/20044879",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청. 보도 시점 원문 확인 필요", verified: false },
        hook: "안전관리 최우수 평가에 이어 정비·역무 인력의 산재 예방까지 챙기는 근골격계 관리"
      },
      {
        id: "djet", hub: "대전", name: "대전교통공사", type: "공공기관", employees: "확인 필요 (지방공기업)",
        jobs: "도시철도 운전·차량정비·역무 · 교대근무", issueType: "인증", signal: "약",
        issue: "지역 도시철도 운영기관 산재 승인 반복 보도에 대전 포함. 국토부 철도안전관리 수준평가 A등급",
        source: "https://www.sedaily.com/article/20044879",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청. 보도 시점 원문 확인 필요", verified: false },
        hook: "도시철도 정비·역무 인력의 교대근무로 쌓이는 허리·어깨 부담 관리"
      }
    ]
  },
  {
    week: "2026-12-07",
    label: "2026년 12월 2주차 (12/7 월)",
    collectedAt: "2026-12-04",
    emptyHubs: ["노원", "목동", "보라매", "부천", "안산", "평촌"],
    note: "노원·목동·보라매·부천·안산자생한방병원과 평촌자생한의원은 이번 주 조건에 맞는 신규 이슈가 없어 비워 두고, 남는 6곳은 신호가 많은 강남·분당·천안·대구자생한방병원에 1곳씩, 광주자생한방병원에 2곳 더했습니다.",
    companies: [
      {
        id: "hdc", hub: "강남", name: "HDC현대산업개발", type: "기업", employees: "약 1,700명 (추정)",
        jobs: "건설 현장 · 장시간 사무", issueType: "채용", signal: "중",
        issue: "서울 본사 근무 보건관리자(계약직) 채용 공고 — 11/29 마감",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmtnZ2pmbQ",
        contact: { dept: "안전보건 부서(보건관리자) → 홍보팀", phone: "", email: "", note: "채용 공고 문의처로 보건관리 부서 연결 요청", verified: false },
        hook: "건설 현장 근로자의 중량물·반복 작업 부담과 본사 사무직 거북목·허리 통증을 함께 관리"
      },
      {
        id: "hansol", hub: "천안", name: "한솔제지", type: "기업", employees: "약 1,000명 내외 (추정, 확인 필요)",
        jobs: "제지 생산 · 교대 현장", issueType: "채용", signal: "강",
        issue: "천안공장 보건관리자(정규직·신입) 채용 — 12/16 마감 (본사 서울)",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWxuaWpuaw",
        contact: { dept: "천안공장 보건관리 담당 / 본사 홍보팀", phone: "", email: "", note: "채용 공고 문의처 경유", verified: false },
        hook: "신규 보건관리자 부임 시점에 맞춰 연간 근골격계 예방 프로그램을 함께 설계"
      },
      {
        id: "lginnotek", hub: "광주", name: "LG이노텍", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "전자부품 생산 · 연구 · 사무", issueType: "예산·준공", signal: "강",
        issue: "광주사업장 약 1,000억 원 증축, 12월 완공 예정(차량 AP모듈 라인)",
        source: "https://www.ddaily.co.kr/page/view/2026011309135701568",
        contact: { dept: "본사 안전환경(보건) 부서 → 홍보팀", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "신규 라인 가동으로 늘어나는 생산 인력의 반복 동작 부담 예방"
      },
      {
        id: "unies", hub: "강남", name: "유니에스", type: "기업", employees: "수천 명 (파견 인력 포함, 추정)",
        jobs: "시설관리 · 콜센터 · 서비스직", issueType: "채용", signal: "약", extraShare: true,
        issue: "서울 강남 근무 보건관리자(정규직·신입) 채용 공고 — 게시 시점 확인 필요",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1tbGhvbG1vampnag",
        contact: { dept: "보건관리 담당 → 경영지원(홍보)", phone: "", email: "", note: "공고 게시 시점부터 확인 후 연락", verified: false },
        hook: "장시간 서서·앉아서 일하는 서비스·콜센터 인력 대상 직업군 맞춤 스트레칭"
      },
      {
        id: "coupang", hub: "잠실", name: "쿠팡풀필먼트서비스", type: "기업", employees: "수만 명 (추정)",
        jobs: "물류센터 현장(중량물·반복)", issueType: "채용", signal: "강",
        issue: "FC 현장관리자 정규직 600명 채용(~12/10), 김포·안성 FC 보건관리자 채용. 본사(송파) 협약 후 각 센터는 인근 자생한방병원 연계",
        source: "https://www.ddaily.co.kr/page/view/2026031909165781116",
        contact: { dept: "안전보건(산업보건) 부서 → 커뮤니케이션팀", phone: "", email: "", note: "보건관리자 공고 문의처 경유", verified: false },
        hook: "물류센터 상하차·피킹 작업자의 허리·어깨 부담 관리, 센터별 자생한방병원 출강"
      },
      {
        id: "hdsite", hub: "분당", name: "HD현대사이트솔루션", type: "기업", employees: "확인 필요",
        jobs: "건설기계 생산 · 사무", issueType: "채용", signal: "중",
        issue: "분당 근무 보건관리자(계약직) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbGxuZmZqag",
        contact: { dept: "보건관리 담당 → 홍보팀", phone: "", email: "", note: "1,000명 미달 시 기준 완화 대상으로 재분류", verified: false },
        hook: "본사 사무직 거북목·허리 통증 예방 강좌부터 시작"
      },
      {
        id: "skhynix", hub: "분당", name: "SK하이닉스 (용인 클러스터)", type: "기업", employees: "3만 명 이상 (추정)",
        jobs: "반도체 생산 · 교대근무", issueType: "채용", signal: "중", extraShare: true,
        issue: "용인 사업장 보건관리자(협력사 소속, 정규직) 채용 — 12/31 마감. 용인 사업장 보건 인력 확충 신호",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWZtbGZvZw",
        contact: { dept: "용인 사업장 안전보건 부서 / 홍보", phone: "", email: "", note: "협력사 공고이므로 원청 보건 부서 확인 필요", verified: false },
        hook: "방진복 착용·장시간 서서 근무하는 클린룸 인력의 척추 부담 관리"
      },
      {
        id: "samsung-giheung", hub: "수원", name: "삼성전자 DS 기흥캠퍼스", type: "기업", employees: "10만 명 이상 (전사, 추정)",
        jobs: "반도체 생산 · 연구", issueType: "채용", signal: "약",
        issue: "기흥 사업장 보건관리자(협력사 소속, 계약직) 채용 — 12/25 마감",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmhmb2ZsZw",
        contact: { dept: "기흥 사업장 건강센터/근골격계 예방운동센터", phone: "", email: "", note: "자체 근골격계 예방운동센터 운영 중 — 외부 의료진 협력 형태로 제안", verified: false },
        hook: "사내 예방운동센터와 연계한 한의사 건강강좌·상담 보강"
      },
      {
        id: "ase", hub: "일산", name: "ASE코리아", type: "기업", employees: "약 2,000명 이상 (추정)",
        jobs: "반도체 패키징 생산 · 교대근무", issueType: "채용", signal: "강",
        issue: "파주 사업장 보건관리자(정규직·경력) 채용",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmtpbmhmbQ",
        contact: { dept: "파주 사업장 보건관리 담당 → 인사/홍보", phone: "", email: "", note: "채용 공고 문의처 경유", verified: false },
        hook: "생산직 교대근무자의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "iiac", hub: "인천", name: "인천국제공항공사", type: "공공기관", employees: "약 1,700명 (본사, 추정)",
        jobs: "공항 운영 · 현장 · 사무", issueType: "예산·준공", signal: "강",
        issue: "인천공항 중소기업 전용 공동물류센터(연면적 약 2.6만㎡) 12월 준공 예정",
        source: "https://www.khan.co.kr/article/202505271654001",
        contact: { dept: "안전보건 부서 / 홍보실", phone: "1577-2600", email: "", note: "공사 홈페이지 '관련문의' 번호(용도 확인 필요) — 홍보실 직통은 홍보센터 메뉴에서 확인", verified: false },
        hook: "공항 현장 운영 인력과 사무직 대상 분기별 건강강좌·스트레칭"
      },
      {
        id: "koreatech", hub: "천안", name: "한국기술교육대학교", type: "공공기관", employees: "1,000명 미만 (공공기관 예외 적용)",
        jobs: "교직원 · 장시간 사무", issueType: "인증", signal: "강", extraShare: true,
        issue: "보건복지부 '2026년 건강친화기업' 재인증 (12/1~2 보도, 유효기간 2026.12~2029.11)",
        source: "https://www.kyosu.net/news/articleView.html?idxno=213042",
        contact: { dept: "홍보팀", phone: "041-560-1681", email: "", note: "고용노동부 보도자료(2026.10.28) 기재 홍보팀 번호", verified: true },
        hook: "재인증 유지 실적으로 쓸 수 있는 구성원 근골격계 건강 프로그램"
      },
      {
        id: "lh", hub: "청주", name: "LH 한국토지주택공사 (충북지역본부)", type: "공공기관", employees: "9,000명 이상 (전사, 추정)",
        jobs: "건설 현장 감독 · 사무", issueType: "채용", signal: "중",
        issue: "충북지역본부 보건관리자(기간제) 채용 공고 (알리오)",
        source: "https://www.alio.go.kr/mobile/information/informationRecruitDtl.do?seq=238097",
        contact: { dept: "충북지역본부 안전보건 담당", phone: "", email: "", note: "알리오 공고문 문의처 확인", verified: false },
        hook: "현장 감독 인력의 장시간 이동·서서 근무 부담 관리"
      },
      {
        id: "kolmarbnh", hub: "대전", name: "콜마비앤에이치", type: "기업", employees: "확인 필요 (1,000명 미만일 수 있음)",
        jobs: "건강기능식품 생산 · 교대 현장", issueType: "채용", signal: "중",
        issue: "세종 사업장 보건관리자(산업간호사, 정규직·경력) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWxtbWtpbg",
        contact: { dept: "세종 사업장 보건관리 담당 → 홍보", phone: "", email: "", note: "1,000명 미달 시 기준 완화(800/500명) 대상으로 재분류", verified: false },
        hook: "생산 라인 작업자의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "yeosu", hub: "광주", name: "여수시청", type: "지자체", employees: "현업근로자 약 1,500명",
        jobs: "도로·환경·시설 현업직", issueType: "용역", signal: "강", extraShare: true,
        issue: "현업근로자 근골격계 유해요인조사 진행 중 — 11월 추가 현장조사, 12월까지 마무리 예정",
        source: "https://www.ggnews1.co.kr/news/article.html?no=647825",
        contact: { dept: "안전총괄과 중대재해팀 / 총무과", phone: "", email: "", note: "시청 대표번호로 안전총괄과 중대재해팀 연결 요청", verified: false },
        hook: "유해요인조사 결과에 따른 개선 프로그램(교육·스트레칭)으로 바로 연결"
      },
      {
        id: "daehan", hub: "광주", name: "대한조선", type: "기업", employees: "확인 필요",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "채용", signal: "강", extraShare: true,
        issue: "보건관리자(산업간호사, 계약직) 채용 — 12/8 마감",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmhnamZpaA",
        contact: { dept: "보건관리 담당", phone: "", email: "", note: "1,000명 미달 시 기준 완화 대상으로 재분류", verified: false },
        hook: "조선 현장의 반복·중량물 작업자 대상 부상 예방 강좌"
      },
      {
        id: "daegu", hub: "대구", name: "대구광역시청", type: "지자체", employees: "수천 명 (추정)",
        jobs: "현업직 · 장시간 사무", issueType: "채용", signal: "중",
        issue: "대구광역시청 보건관리자(계약직·경력) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmZ25mZmdqag",
        contact: { dept: "총무과(보건관리) / 인사혁신과", phone: "", email: "", note: "120달구벌콜센터 또는 홈페이지 조직도에서 부서 번호 확인", verified: false },
        hook: "현업근로자 근골격계 예방관리 프로그램과 직원 건강강좌 결합"
      },
      {
        id: "isu", hub: "대구", name: "이수페타시스", type: "기업", employees: "약 1,000명 내외 (추정, 확인 필요)",
        jobs: "PCB 생산 · 교대근무", issueType: "예산·준공", signal: "강", extraShare: true,
        issue: "대구국가산단 7공장 약 5,000억 원 투자협약(11/2), 6공장 준공 후 생산 준비",
        source: "https://m.go.seoul.co.kr/news/publicnews/local_govern/news_local/2026/11/03/20261103019003",
        contact: { dept: "대구 사업장 안전보건 담당 → 경영지원", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "공장 증설로 늘어나는 생산 인력의 초기 건강관리 체계 구축"
      },
      {
        id: "hhi", hub: "울산", name: "HD현대중공업", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "예산·준공", signal: "약",
        issue: "8월 노동부 고강도 감독 이후 안전보건 개선 투자 진행, 숙련공 로봇 내년 투입 발표(11월)",
        source: "https://news.mtn.co.kr/article/2026111014475212019",
        contact: { dept: "안전보건 부서(산업보건) / 홍보", phone: "", email: "", note: "직접 이슈가 약해 연락 우선순위 낮음", verified: false },
        hook: "현장 작업자 근골격계 부담 작업 개선과 함께하는 예방 강좌·상담"
      },
      {
        id: "shi", hub: "창원", name: "삼성중공업 (거제조선소)", type: "기업", employees: "약 1만 명 (추정)",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "채용", signal: "강",
        issue: "보건관리 경력사원 채용 — 12/7(월) 17시 마감",
        source: "https://freehire.me/jobs/gyeongryeogsaweon-caeyong-bogeongwanri-samseongjunggongeob-ju-cau2gg33",
        contact: { dept: "거제조선소 보건관리 담당 → 홍보", phone: "", email: "", note: "공식 홈페이지 연락처 안내 확인", verified: false },
        hook: "조선소 현장 근로자의 허리·어깨 부담 관리, 창원자생한방병원 출강"
      },
      {
        id: "cls", hub: "해운대", name: "쿠팡로지스틱스서비스(CLS)", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "배송·물류 현장", issueType: "예산·준공", signal: "중",
        issue: "부산광역시와 물류 투자 양해각서(MOU) 체결(10/29)",
        source: "https://byline.network/2026/10/30_coupang/",
        contact: { dept: "안전보건 부서 → 커뮤니케이션팀", phone: "", email: "", note: "쿠팡풀필먼트서비스와 별도 법인 — 따로 접촉", verified: false },
        hook: "배송 기사·물류 인력의 반복 승하차 동작 부상 예방"
      },
      {
        id: "pantos", hub: "부산", name: "LX판토스 (부산신항 물류센터)", type: "기업", employees: "약 1,500명 (국내, 추정)",
        jobs: "물류센터 현장 · 사무", issueType: "예산·준공", signal: "강",
        issue: "부산신항 서컨배후단지 첨단 물류센터(연면적 약 7.2만㎡) 12월 준공 예정",
        source: "https://www.idomin.com/news/articleView.html?idxno=939913",
        contact: { dept: "안전보건 부서 / 홍보", phone: "02-3771-2114", email: "", note: "본사 대표번호(제3자 사이트 기재, 공식 확인 필요)", verified: false },
        hook: "신규 물류센터 개소와 함께 현장 인력 근골격계 예방 프로그램 시작"
      }
    ]
  }
];
