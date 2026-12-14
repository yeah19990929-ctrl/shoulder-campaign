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
    week: "2026-12-14",
    label: "2026년 12월 3주차 (12/14 월)",
    collectedAt: "2026-12-15",
    emptyHubs: [],
    note: "지난 7일 안에 새로 확인된 이슈가 드물어 최근 1개월 신호(준공·인증·채용 마감 임박)를 우선했고, 10개 병원을 채울 후보가 부족해 인천자생한방병원에 2곳(CJ대한통운·롯데바이오로직스)을 넣었습니다. 지난주 비었던 평촌자생한의원은 이번 주 채웠지만, 노원·목동·보라매·부천·안산자생한방병원은 이번 주에도 조건에 맞는 신규 이슈를 찾지 못했습니다.",
    companies: [
      {
        id: "samsungsds", hub: "강남", name: "삼성SDS", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "장시간 사무(IT) · 물류센터 현장", issueType: "인증", signal: "중",
        issue: "고용노동부·안전보건공단 '근로자 건강증진활동 우수사업장' 선정 (12/1 보도). 2024년 건강친화기업 인증에 이어 정부 건강 인증 두 가지를 모두 확보, 협력사 임직원까지 건강 프로그램 확대 중",
        source: "https://zdnet.co.kr/view?no=20261201093527",
        contact: { dept: "EHS센터(보건) → 홍보팀", phone: "", email: "", note: "보도자료 문의처 또는 공식 홈페이지 경유로 EHS센터 연결 요청", verified: false },
        hook: "우수사업장 선정 이후에도 이어질 개발·사무직의 거북목·허리 통증과 물류센터 현장 인력의 근골격계 부담 관리"
      },
      {
        id: "hyundai-ulsan", hub: "울산", name: "현대자동차 울산공장 (울산EV공장)", type: "기업", employees: "수만 명 (전사, 추정)",
        jobs: "완성차 조립 · 도장 · 교대 현장", issueType: "예산·준공", signal: "중",
        issue: "2조 6천억 원을 들인 울산EV공장 준공식 (12/3). 30년 만의 국내 완성차 신공장, 연간 최대 20만 대 생산, 10월부터 GV90 양산 중",
        source: "https://ceoscoredaily.com/page/view/2026120311295823980",
        contact: { dept: "울산공장 안전보건(산업보건) 부서 → 홍보팀", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "신공장 가동 초기 조립·도장 라인 작업자의 반복 동작과 어깨·허리 부담 관리"
      },
      {
        id: "cjlogistics", hub: "인천", name: "CJ대한통운 (아암해상특송센터)", type: "기업", employees: "수천 명 이상 (추정)",
        jobs: "물류센터 현장(분류·상하차) · 사무", issueType: "예산·준공", signal: "중",
        issue: "인천항 아암물류2단지 아암해상특송센터(연면적 약 2.9만㎡, 하루 최대 18만 건 처리) 준공·본격 운영 발표 (11/29). 내년 3월 글로벌 풀필먼트 서비스 계획",
        source: "https://www.etnews.com/20261127000260",
        contact: { dept: "안전보건 부서 → 커뮤니케이션(홍보)팀", phone: "", email: "", note: "보도자료 문의처 또는 공식 홈페이지 경유", verified: false },
        hook: "신규 특송센터 분류·상하차 인력의 허리·어깨 부담 관리, 인천자생한방병원 출강"
      },
      {
        id: "lotte-bio", hub: "인천", name: "롯데바이오로직스 (송도 바이오캠퍼스)", type: "기업", employees: "약 800명 (보도 기준)", relaxed: "800",
        jobs: "바이오의약품 생산 · 클린룸 교대근무", issueType: "예산·준공", signal: "중",
        issue: "송도 제1공장(12만 L 규모) 준공식 (11/18), 준공 전날 글로벌 제약사와 위탁생산 계약 체결. 보도상 고용 인력 800여 명",
        source: "https://zdnet.co.kr/view?no=20261118154558",
        contact: { dept: "안전보건(EHS) 부서 → 홍보팀", phone: "", email: "", note: "공식 홈페이지 문의 경유. 800명 기준 완화 적용", verified: false },
        hook: "방진복 착용·장시간 서서 근무하는 클린룸 생산 인력의 척추·어깨 부담 관리"
      },
      {
        id: "nongshim", hub: "평촌", name: "농심 (안양공장)", type: "기업", employees: "약 5,000명 (전사, 추정)",
        jobs: "식품 생산 · 교대 현장", issueType: "채용", signal: "중",
        issue: "안양공장(경기 군포) 보건관리자(산업간호사, 정규직·신입 가능) 채용 — 12/22 마감 (게시 시점은 원문 확인 필요)",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1tbGlnZ2xpaWhsaw",
        contact: { dept: "안양공장 보건관리 담당 → 홍보팀", phone: "", email: "", note: "채용 공고 문의처(인사) 경유로 보건관리 부서 연결 요청", verified: false },
        hook: "신규 보건관리자 부임에 맞춘 생산직 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "hanwha-ec", hub: "대전", name: "㈜한화 건설부문 (세종~안성 고속도로 현장)", type: "기업", employees: "수천 명 (추정)",
        jobs: "건설 현장(중량물·장시간 서서 작업)", issueType: "채용", signal: "중",
        issue: "세종~안성 고속도로 현장(세종 장군면) 보건관리자(계약직 13개월) 채용 — 12/28 24시 마감",
        source: "https://freehire.me/jobs/ju-hanhwa-geonseol-sejonganseong-gosogdoro-hyeonjang-bogeon-gwanrija-caeyong-ju-hanhwa-rwestndj",
        contact: { dept: "현장 보건관리 담당 → 홍보팀", phone: "", email: "", note: "채용 공고 문의처 경유", verified: false },
        hook: "고속도로 현장 근로자의 중량물 취급·장시간 서서 작업 부담 관리"
      },
      {
        id: "amkor", hub: "광주", name: "앰코테크놀로지코리아 (광주공장)", type: "기업", employees: "수천 명 (추정)",
        jobs: "반도체 패키징 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "광주공장 증축 착공식 (10/19) — 2031년까지 3조 원 투자, 약 2,000명 고용 계획. 공장 4개동 2027년 하반기~2028년 상반기 완공 목표",
        source: "https://news.mtn.co.kr/article/2026101915433719881",
        contact: { dept: "광주공장 안전보건 부서 → 홍보", phone: "", email: "", note: "공식 홈페이지 문의 경유. 대규모 신규 채용 전 선제 제안", verified: false },
        hook: "대규모 신규 채용 인력의 입사 초기부터 시작하는 교대근무자 근골격계 예방 관리"
      },
      {
        id: "hyosung-hi", hub: "창원", name: "효성중공업 (창원공장)", type: "기업", employees: "확인 필요",
        jobs: "중전기기 생산 · 조립 · 중량물", issueType: "예산·준공", signal: "약",
        issue: "창원 수출 전용 초고압차단기 신공장(약 1.9만㎡) 준공 (10/16) — 초고압차단기·절연물 생산능력 약 2배 확대",
        source: "https://biz.sbs.co.kr/amp/article/20000340357",
        contact: { dept: "창원공장 안전보건 부서 → 홍보", phone: "", email: "", note: "공식 홈페이지 문의 경유", verified: false },
        hook: "생산 물량 확대로 늘어나는 조립·중량물 작업자의 허리·어깨 부담 관리"
      },
      {
        id: "pajucity", hub: "일산", name: "파주도시공사", type: "공공기관", employees: "1,000명 미만 (지방공기업 예외 적용)",
        jobs: "시설 운영 현업 · 장시간 사무", issueType: "예산·준공", signal: "약",
        issue: "임직원 대상 2026년 참여형 근골격계질환 예방 프로그램 운영 (11월 보도, 물리치료사 강의·체형 검사·스트레칭)",
        source: "http://www.newspeak.kr/news/articleView.html?idxno=927904",
        contact: { dept: "안전보건 담당 부서 / 홍보 담당", phone: "", email: "", note: "공사 대표번호로 안전보건 담당 연결 요청", verified: false },
        hook: "올해 시작한 근골격계 예방 프로그램을 내년에 한의 진료·상담까지 넓히는 연간 관리"
      },
      {
        id: "samsung-suwon", hub: "수원", name: "삼성전자 DX부문 (수원사업장)", type: "기업", employees: "10만 명 이상 (전사, 추정)",
        jobs: "연구개발 · 장시간 사무 · 생산 지원", issueType: "채용", signal: "약",
        issue: "수원사업장 환경안전(보건) 신입 정규직 채용 공고 — 게시 시점·마감일 원문 확인 필요",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1tbGpoa2huZ2lsZw",
        contact: { dept: "수원사업장 환경안전(보건) 부서 / 건강센터", phone: "", email: "", note: "삼성전자 DS 기흥캠퍼스(지난주)와 별도 사업장 — 사내 건강센터와 외부 의료진 협력 형태로 제안", verified: false },
        hook: "연구개발·사무직 임직원의 장시간 앉은 자세로 생기는 거북목·허리 통증 관리"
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
