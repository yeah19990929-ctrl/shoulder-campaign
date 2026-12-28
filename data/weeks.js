/*
 * 주간 기업 발굴 데이터
 * - 매주 월요일, 아래 WEEKS 배열 맨 앞에 새 주차 객체를 추가합니다.
 * - issueType: "용역" | "채용" | "예산·준공" | "인증"
 * - signal: "강" (이번 주 직접 확인) | "중" (최근 1개월 내 확인) | "약" (간접 신호)
 * - contact.verified: true = 공개 출처에서 번호 확인 / false = 대표 창구 경유, 담당자 확인 필요
 * - contact.official: true = 공식 홈페이지 등에서 확인한 번호 / false = 제3자 사이트 기재, 통화 전 확인
 * - contact.web: 공식 홈페이지 주소(모르면 빈 문자열)
 * - relaxed: 기준 완화(800명/500명)로 채운 경우 "800" 또는 "500", 아니면 생략
 */
window.WEEKS = [
  {
    week: "2026-12-28",
    label: "2026년 12월 5주차 (12/28 월)",
    collectedAt: "2026-12-29",
    emptyHubs: [],
    note: "10곳 모두 민간 기업으로, 최근 1개월 안에 확인된 보건관리자 채용 공고와 근로자 건강증진 우수사업장 선정 소식을 기준으로 골랐습니다(누구나 아는 대기업·평촌자생한의원 제외, 병원마다 1곳). 1,000명 이상만으로 10곳을 채우지 못해 선진운수·현대성우캐스팅은 800명, 리노공업·동경·에스제이지세종은 500명 기준 완화를 적용했습니다. 에스엘은 천안공장의 새 이슈로 재등장했습니다.",
    companies: [
      {
        id: "samkoo", hub: "강남", name: "삼구아이앤씨 (서울 중구 본사)", type: "기업", employees: "13,065명 (사람인, 국민연금 기준)",
        jobs: "시설관리 · 미화 · 물류 · 생산 지원(장시간 서서 근무·반복 작업)", issueType: "채용", signal: "중",
        issue: "고객사 사업장에 배치할 보건관리자를 잇달아 채용 중 — SK하이닉스 이천캠퍼스(1/7 마감), 용인캠퍼스(12/17 등록, 채용 시 마감), 현대아울렛 가든파이브점(2027년 근무, 상시채용)",
        source: "https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55785192",
        contact: { dept: "본사 안전보건 담당 부서 → 인사·홍보", phone: "1588-2239", email: "", note: "대표번호(공식 홈페이지, 02-828-3939도 가능). 이메일은 찾지 못함. 근무지가 고객사 사업장이라 본사와 먼저 협의하고, 지방 사업장은 인근 자생한방병원 연계", verified: false, official: true, web: "https://www.samkoo.com" },
        hook: "전국 고객사 현장에서 일하는 미화·시설·생산 지원 인력의 허리·어깨 반복 부담 관리"
      },
      {
        id: "tym", hub: "대전", name: "티와이엠 TYM (옥천공장)", type: "기업", employees: "약 1,100명 (전사, 기업정보 사이트 기준)",
        jobs: "트랙터 등 농기계 조립 · 중량물 취급", issueType: "채용", signal: "강",
        issue: "옥천공장 안전경영팀 보건관리자 채용 — 12/28 게시, 마감은 잡코리아 1/9·사람인 1/27로 다르게 표기됨(확인 필요)",
        source: "https://www.jobkorea.co.kr/Recruit/GI_Read/50337900",
        contact: { dept: "옥천공장 안전경영팀", phone: "1588-4533", email: "", note: "고객케어센터 번호(공식 홈페이지) — 옥천공장 안전경영팀 연결 요청. 서울 본사는 02-3014-2800(기업정보 사이트 등 기재, 확인 필요). 이메일은 찾지 못함. 옥천은 대전자생한방병원이 가까움", verified: false, official: true, web: "https://tym.world/ko" },
        hook: "새 보건관리자 부임에 맞춘 농기계 조립 작업자의 중량물 취급·허리 부담 관리"
      },
      {
        id: "leeno", hub: "부산", name: "리노공업 (강서구 미음산단)", type: "기업", employees: "715명 (사람인, 국민연금 기준)", relaxed: "500",
        jobs: "반도체 검사용 핀·소켓 정밀 생산 · 반복 조립·검사", issueType: "채용", signal: "강",
        issue: "보건관리자(산업보건) 정규직 채용 — 12/28 공고 갱신, 1/15 마감",
        source: "https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55941407",
        contact: { dept: "산업보건 담당 → 인사·총무", phone: "051-831-3232", email: "leeno@leeno.co.kr", note: "대표번호·대표 이메일(공식 홈페이지). 산업보건 담당 연결 요청", verified: false, official: true, web: "https://leeno.com/kr/" },
        hook: "미세 부품을 다루는 정밀 조립·검사 인력의 목·어깨·손목 부담 관리"
      },
      {
        id: "slcorp", hub: "천안", name: "에스엘 (천안공장)", type: "기업", employees: "5,248명 (전사, 잡코리아 2026.6.30 기준)",
        jobs: "자동차 램프 생산 · 조립 · 교대근무", issueType: "인증", signal: "강",
        issue: "재등장: 천안공장이 안전보건공단 충남지역본부 근로자 건강증진활동 우수사업장으로 선정돼 12/23 선정서를 받음 — 노사가 함께 추진체계를 만들고 사업장 특성에 맞춘 프로그램을 운영한 점이 평가됨",
        source: "https://www.safetynews.co.kr/news/articleView.html?idxno=252268",
        contact: { dept: "천안공장 안전보건 부서 → 홍보", phone: "041-555-8511", email: "", note: "천안공장 번호(공식 홈페이지) — 안전보건 부서 연결 요청. 대구 본사는 053-856-8511. 이메일은 찾지 못함", verified: false, official: true, web: "https://www.slworld.com" },
        hook: "건강증진 우수사업장 선정을 다음 단계로 잇는 램프 조립 라인의 목·어깨·허리 부담 관리"
      },
      {
        id: "dongkyung", hub: "노원", name: "동경 (송추가마골 운영, 양주 본사)", type: "기업", employees: "501~1,000명 (잡코리아 기재)", relaxed: "500",
        jobs: "외식 매장 조리·홀 서비스 · 장시간 서서 근무", issueType: "채용", signal: "강",
        issue: "안전관리자·보건관리자 경력직 채용 — 12/28 게시, 1/28 마감(채용 시 조기 마감)",
        source: "https://www.jobkorea.co.kr/Recruit/GI_Read/50605552",
        contact: { dept: "안전보건 담당 → 인사·총무", phone: "031-826-3311", email: "", note: "본사와 주소가 같은 송추가마골 본관 매장 번호(브랜드 홈페이지 매장 안내) — 본사 인사·총무 연결 요청. 본사 대표번호와 이메일은 찾지 못함", verified: false, official: true, web: "http://dong-kyung.com" },
        hook: "불판과 식기를 나르고 오래 서서 일하는 조리·홀 인력의 손목·허리 부담 관리"
      },
      {
        id: "sunjin-bus", hub: "일산", name: "선진운수 (은평구 본사)", type: "기업", employees: "825명 (잡코리아 2025.12.31 기준, 국민연금 기준은 503명)", relaxed: "800",
        jobs: "시내버스 운전(장시간 앉은 자세·진동) · 차량 정비", issueType: "채용", signal: "강",
        issue: "보건관리자 채용 — 12/22 공고 갱신, 2/20 마감",
        source: "https://www.saramin.co.kr/zf_user/jobs/view?rec_idx=55901455",
        contact: { dept: "안전보건 담당 → 총무", phone: "02-355-9480", email: "", note: "대표번호(사업자정보 사이트 기재, 확인 필요). 공식 홈페이지는 조사 시점에 접속되지 않음. 이메일은 찾지 못함", verified: false, official: false, web: "http://www.sunjinwoonsu.co.kr" },
        hook: "하루 종일 앉아 운전하는 버스 승무원의 허리·목 부담 관리"
      },
      {
        id: "thektec", hub: "인천", name: "더케이텍 (인천 영종 물류 현장)", type: "기업", employees: "약 4,900명 이상 (국민연금 기준, 잡코리아는 10,001명 이상으로 기재)",
        jobs: "물류 · 생산 지원 · 판매 · 콜센터(인력 도급·파견)", issueType: "채용", signal: "강",
        issue: "인천 영종구 글로벌 물류기업에서 일할 HSE 담당자(보건관리자, 육아휴직 대체 13개월) 채용 — 12/28 게시, 상시채용",
        source: "https://www.jobkorea.co.kr/Recruit/GI_Read/50607641",
        contact: { dept: "본사 안전보건 담당 → 인사·홍보", phone: "1577-1986", email: "inquiry@k-tec.co.kr", note: "대표번호·대표 이메일(공식 홈페이지). 본사는 서울 서초구. 공고에 고객사 이름은 나오지 않아 근무 사업장 확인 필요", verified: false, official: true, web: "https://www.k-tec.co.kr" },
        hook: "공항 물류 현장에서 화물을 들고 옮기는 인력의 허리·어깨 부담 관리"
      },
      {
        id: "joeun-system", hub: "목동", name: "조은시스템 (영등포 본사)", type: "기업", employees: "약 2,200~3,700명 (출처별 상이)",
        jobs: "보안·경비 · 시설관리 · 교대근무", issueType: "채용", signal: "중",
        issue: "본사 안전·보건 관리자(시니어·주니어) 정규직 채용 — 12/17 게시, 1/15 마감",
        source: "https://www.jobkorea.co.kr/Recruit/GI_Read/50557781",
        contact: { dept: "본사 안전보건 담당 → 인사·총무", phone: "02-2122-7500", email: "master@joeun.com", note: "대표번호·대표 이메일(공식 홈페이지). 안전보건 담당 연결 요청", verified: false, official: true, web: "http://www.joeun.com" },
        hook: "오래 서서 교대로 근무하는 보안·시설관리 인력의 허리·다리 부담 관리"
      },
      {
        id: "sjg-sejong", hub: "울산", name: "에스제이지세종 (울산 북구 본사)", type: "기업", employees: "597명 (잡코리아 2026.6.30 기준)", relaxed: "500",
        jobs: "자동차 배기 부품 생산 · 중량물 취급", issueType: "인증", signal: "중",
        issue: "안전보건공단 울산지역본부 근로자 건강증진활동 우수사업장 선정 (12/8 보도) — 외부 전문기관과 함께 근골격계 건강관리·생활습관 개선 프로그램을 운영한 점이 평가됨",
        source: "https://www.safetynews.co.kr/news/articleView.html?idxno=252002",
        contact: { dept: "안전보건 부서 → 총무·홍보", phone: "052-219-1699", email: "", note: "대표번호(기업정보 사이트 기재, 확인 필요). 공식 홈페이지에는 전화번호가 없고 이메일도 찾지 못함. 이미 외부 전문기관과 협력 중이므로 보완 프로그램으로 제안", verified: false, official: false, web: "https://sjg-sejong.com" },
        hook: "이미 운영 중인 근골격계 프로그램에 한의 진료·상담을 더하는 생산직 건강 관리"
      },
      {
        id: "hdsw-casting", hub: "청주", name: "현대성우캐스팅 (충주공장)", type: "기업", employees: "840명 (잡코리아 2026.4.8 기준)", relaxed: "800",
        jobs: "자동차 주조 부품 생산 · 고온 현장 · 중량물 취급", issueType: "채용", signal: "중",
        issue: "충주공장 환경안전팀 보건 담당(과장급) 수시채용 — 12/11 게시, 12/31 마감(채용 시 조기 마감)",
        source: "https://www.jobkorea.co.kr/Recruit/GI_Read/50524093",
        contact: { dept: "충주공장 환경안전팀 → 인사", phone: "02-2189-5300", email: "", note: "서울 본사 대표번호(공식 홈페이지) — 충주공장 환경안전팀 연결 요청. 이메일은 찾지 못함. 현대성우홀딩스 계열사. 충주는 청주자생한방병원 연계", verified: false, official: true, web: "http://www.hdswcasting.co.kr" },
        hook: "주조 현장에서 무거운 부품을 반복해 다루는 작업자의 허리·어깨 부담 관리"
      }
    ]
  },
  {
    week: "2026-12-21",
    label: "2026년 12월 4주차 (12/21 월)",
    collectedAt: "2026-12-21",
    emptyHubs: [],
    note: "민간 기업 위주로 다시 골랐습니다(누구나 아는 대기업 제외, 평촌자생한의원 제외). 덜 알려진 기업의 새 이슈가 드물어 보건관리자 채용·건강교육·인증 소식을 우선했고, 기업만으로 10곳을 채우지 못해 근골격계 예방 프로그램을 새로 시작한 강화군청(인천)과 여수시청(광주) 2곳을 남기고 강남자생한방병원에 2곳(세아상역·더존비즈온)을 넣었습니다. 코리아인은 500명 기준 완화, 태림페이퍼는 800명 기준 완화 적용.",
    companies: [
      {
        id: "lscfood", hub: "노원", name: "엘에스씨푸드 (노원구 본사)", type: "기업", employees: "약 800~1,300명 (출처별 상이, 확인 필요)",
        jobs: "단체급식 조리·배식 · 식품 생산 · 장시간 서서 근무", issueType: "채용", signal: "강",
        issue: "본사(노원구) 안전/보건관리 담당 경력 정규직 채용 — 12/27 마감",
        source: "https://freehire.me/jobs/eleseussipudeu-anjeon-bogeongwanri-caeyong-ju-eleseussipudeu-rkqrhhdj",
        contact: { dept: "안전보건 담당 부서 → 인사·총무", phone: "02-3392-0455", email: "lscfood@ecount.co.kr", note: "대표번호·대표 이메일(공식 홈페이지). 채용 공고 문의처 경유로 안전보건 담당 연결 요청", verified: false, official: true, web: "https://www.lscfood.co.kr" },
        hook: "급식 현장 조리·배식 인력의 손목·어깨·허리 반복 부담 관리"
      },
      {
        id: "taerim", hub: "안산", name: "태림페이퍼 (안산 본사·공장)", type: "기업", employees: "확인 필요 (계열사 태림포장 942명, 2026.6 기준)", relaxed: "800",
        jobs: "제지 생산 · 교대 현장 · 중량물 취급", issueType: "예산·준공", signal: "강",
        issue: "11월부터 12월까지 전국 사업장에서 전 임직원 대상 근육·관절 부담을 줄이는 '현장 자기관리' 건강교육 18회 실시 (12/17 보도, 글로벌세아그룹 계열)",
        source: "https://www.insight.co.kr/news/586429",
        contact: { dept: "안전보건 부서 → 그룹 홍보", phone: "031-491-0010", email: "", note: "본사 대표번호(공식 홈페이지). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.tailimpaper.com" },
        hook: "올해 시작한 현장 자기관리 교육을 한의 진료·상담까지 잇는 제지 현장 근골격계 관리"
      },
      {
        id: "sae-a", hub: "강남", name: "세아상역 (강남 본사)", type: "기업", employees: "확인 필요",
        jobs: "장시간 사무 · 의류 생산 관리", issueType: "예산·준공", signal: "강",
        issue: "사무직 근골격계 질환 예방을 위해 격주 목요일 점심시간 전문 강사 '스트레칭 타임' 운영 (12/17 보도, 글로벌세아그룹 임직원 건강·복지 확대)",
        source: "https://biz.heraldcorp.com/article/10971389",
        contact: { dept: "인사·총무(복지) 담당 → 그룹 홍보", phone: "02-6252-7000", email: "info@sae-a.com", note: "대표번호·회사 이메일(공식 채용 사이트). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.sae-a.com" },
        hook: "스트레칭 타임에 더해 사무직의 거북목·허리 통증을 한의 진료로 관리"
      },
      {
        id: "douzone", hub: "강남", name: "더존비즈온 (서울 을지로 사옥)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "장시간 사무(소프트웨어 개발·고객지원)", issueType: "인증", signal: "중",
        issue: "안전보건경영시스템 국제표준 ISO 45001 신규 인증, ISO 14001 재인증 (12/4 보도, 유효기간 3년)",
        source: "https://www.specialtimes.co.kr/news/articleView.html?idxno=493909",
        contact: { dept: "안전보건 담당 부서 → 홍보팀", phone: "02-6233-3000", email: "", note: "본사 대표번호(공식 홈페이지). 공식 홈페이지 문의 경유. 본사는 춘천(강촌)", verified: false, official: true, web: "https://www.douzone.com" },
        hook: "ISO 45001 인증 이후 개발·고객지원 인력의 장시간 앉은 자세 부담 관리"
      },
      {
        id: "lamresearch-kr", hub: "수원", name: "램리서치코리아 (용인·오산)", type: "기업", employees: "약 700~1,300명 (출처별 상이, 확인 필요)",
        jobs: "반도체 장비 제조·설치 · 클린룸 현장 · 사무", issueType: "인증", signal: "약",
        issue: "보건복지부 건강친화기업 인증 및 장관 표창 (반도체 장비 업계 유일) — 근골격계 질환 예방 체계·스트레칭 지원 등이 평가됨 (보도 시점 원문 확인 필요)",
        source: "https://www.digitaltoday.co.kr/en/view/10904/lam-research-korea-wins-health-friendly-company-certification-and-ministerial-commendation",
        contact: { dept: "EHS(보건) 부서 → 홍보", phone: "031-710-6600", email: "", note: "본사 번호(한국반도체산업협회 회원사 정보, 공식 홈페이지 미확인). 공식 홈페이지 문의 경유", verified: false, official: false, web: "https://www.lamresearch.com/ko/" },
        hook: "건강친화기업 인증 이후 장비 설치·클린룸 현장 인력까지 넓히는 근골격계 관리"
      },
      {
        id: "techgen", hub: "천안", name: "테크젠 (서산공장)", type: "기업", employees: "1,348명 (국민연금 기준, 서산공장 517명)",
        jobs: "제조 생산 · 교대 현장", issueType: "채용", signal: "강",
        issue: "서산공장 보건관리자(신입·계약직, 간호사 면허) 채용 — 12/21 마감. 서산 안전운영 신입도 함께 채용",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2puaG9qbm9saQ",
        contact: { dept: "서산공장 안전보건 담당", phone: "055-280-8199", email: "", note: "창원 본사 대표번호(공식 홈페이지) — 서산공장 연결 요청. 채용 공고에 현대자동차그룹 소속으로 표기됨(대기업 제외 기준 검토 필요). 채용 공고 문의처 경유. 서산은 천안자생한방병원이 가장 가까움", verified: false, official: true, web: "https://www.teczen.kr" },
        hook: "새 보건관리자 부임에 맞춘 교대 생산직의 반복 동작·허리 부담 관리"
      },
      {
        id: "lineconst", hub: "잠실", name: "라인건설 (라인그룹)", type: "기업", employees: "확인 필요",
        jobs: "건설 현장(중량물·장시간 서서 작업)", issueType: "채용", signal: "강",
        issue: "2026년 하반기 라인그룹 현장 보건관리자 정규직 채용 (근무지 경기 남양주) — 12/27 마감",
        source: "https://freehire.me/jobs/2026nyeondo-habangi-raingeurub-bogeongwanrija-hyeonjang-jeonggyujig-caeyong-ju-raingeonseol-zquypa4f",
        contact: { dept: "현장 보건관리 담당 → 인사", phone: "02-3496-6000", email: "", note: "대표번호(검색 결과 기준, 통화 전 확인 필요). 채용 공고 문의처 경유. 남양주 현장은 잠실자생한방병원 연계", verified: false, official: false, web: "https://www.linecon.co.kr" },
        hook: "건설 현장 근로자의 중량물 취급·장시간 서서 작업 부담 관리"
      },
      {
        id: "koreain", hub: "보라매", name: "코리아인 (금천구 가산동 본사)", type: "기업", employees: "약 200~800명 (출처별 상이, 확인 필요)", relaxed: "500",
        jobs: "건설 현장 · 장시간 사무", issueType: "채용", signal: "중",
        issue: "본사 안전보건관리 담당자 경력직 정규직 채용 (11/26 게시, 12/26 마감)",
        source: "https://freehire.me/jobs/geumceongu-junggyeongieob-anjeonbogeongwanri-damdangja-gyeongryeogjig-caeyong-ju-koriain-xrk5dxss",
        contact: { dept: "안전보건관리 담당 → 인사", phone: "02-6052-5507", email: "", note: "대표번호(게임잡 등 제3자 사이트 기재, 확인 필요). 채용 공고 문의처 경유", verified: false, official: false, web: "http://www.korea-in.co.kr" },
        hook: "현장·사무 인력의 허리·어깨 부담을 새 안전보건 담당자와 함께 관리"
      },
      {
        id: "ganghwa-gun", hub: "인천", name: "인천 강화군청", type: "지자체", employees: "1,000명 미만 (지자체 예외 적용, 확인 필요)",
        jobs: "도로·환경·농업 현업직 · 장시간 사무", issueType: "예산·준공", signal: "강",
        issue: "4분기 산업안전보건위원회(12/14)에서 2027년 1분기 중점 추진계획 의결 — ISO 45001 인증 추진, 근골격계질환 예방·관리 프로그램 신규 운영, 하반기 현업근로자 건강상담 실시 (12/15 보도)",
        source: "https://www.kinn.co.kr/news/article.html?no=851752",
        contact: { dept: "산업안전보건 담당 부서", phone: "032-930-3114", email: "", note: "군청 대표번호(공식 홈페이지). 군청 대표번호로 안전보건 담당 연결 요청", verified: false, official: true, web: "https://www.ganghwa.go.kr" },
        hook: "내년에 새로 여는 근골격계질환 예방·관리 프로그램을 한의 진료·상담과 함께 꾸리는 현업근로자 관리"
      },
      {
        id: "yeosu", hub: "광주", name: "여수시청", type: "지자체", employees: "현업근로자 약 1,500명",
        jobs: "도로·환경·시설 현업직", issueType: "용역", signal: "강",
        issue: "재등장: 유해요인조사 사후관리로 근골격계질환 예방교육 실시(12/10, 보건소 동의보감홀 — 폼롤러·스트레칭 실습). 참여자들이 지속적인 건강관리 프로그램을 희망 (12/17·19 보도)",
        source: "https://www.jnilbo.com/news/articleView.html?idxno=90000094699",
        contact: { dept: "안전총괄과 중대재해팀 / 보건소", phone: "061-659-2114", email: "", note: "시청 대표번호(공식 홈페이지, 1899-2012도 가능). 시청 대표번호로 안전총괄과 중대재해팀 연결 요청", verified: false, official: true, web: "https://www.yeosu.go.kr" },
        hook: "1회성 교육에서 끝내지 않고 참여자가 원한 지속형 건강관리로 잇는 현업근로자 근골격계 관리"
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
        contact: { dept: "광주공장 안전보건 부서 → 홍보", phone: "062-970-7114", email: "", note: "광주공장 대표번호(디지털광주문화대전 등 기재, 공식 홈페이지 미확인). 공식 홈페이지 문의 경유. 대규모 신규 채용 전 선제 제안", verified: false, official: false, web: "https://amkor.com/kr/" },
        hook: "대규모 신규 채용 인력의 입사 초기부터 시작하는 교대근무자 근골격계 예방 관리"
      },
      {
        id: "pajucity", hub: "일산", name: "파주도시공사", type: "공공기관", employees: "1,000명 미만 (지방공기업 예외 적용)",
        jobs: "시설 운영 현업 · 장시간 사무", issueType: "예산·준공", signal: "약",
        issue: "임직원 대상 2026년 참여형 근골격계질환 예방 프로그램 운영 (11/6 실시, 11/10 보도 — 바른 자세 교육·체형 불균형 검사·스트레칭)",
        source: "http://www.newspeak.kr/news/articleView.html?idxno=927904",
        contact: { dept: "안전보건 담당 부서 / 홍보 담당", phone: "031-950-1800", email: "", note: "대표번호(나무위키 기재, 확인 필요). 공사 대표번호로 안전보건 담당 연결 요청", verified: false, official: false, web: "https://www.pajuuc.or.kr" },
        hook: "올해 시작한 근골격계 예방 프로그램을 내년에 한의 진료·상담까지 넓히는 연간 관리"
      },
      {
        id: "simmtech", hub: "청주", name: "심텍 (청주 본사·공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "반도체 기판(PCB) 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "충북도·청주시와 4천억 원 규모 생산시설 증설 투자협약 (9/3 보도) — 청주 옥산면에 AI 메모리 모듈 기판 라인 확충, 1단계 2,742억 원. 공시상 투자기간 2026.8~2027.12",
        source: "https://www.ytn.co.kr/_ln/0115_202609031147358881",
        contact: { dept: "안전보건(EHS) 부서 → 홍보·IR", phone: "043-269-9000", email: "", note: "본사 대표번호(기업정보 사이트 기재, 확인 필요). 공식 홈페이지 문의 경유", verified: false, official: false, web: "https://www.simmtech.com" },
        hook: "증설 라인 가동에 맞춘 교대근무 생산직의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "daeduck", hub: "안산", name: "대덕전자 (안산 본사·공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "반도체 기판(PCB) 생산 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "올해 반도체 기판 시설에 총 7,100억 원 투자 (5월 2,130억 원 + 7월 4,970억 원 공시, 투자기간 2026.7~2027.12)",
        source: "https://en.sedaily.com/finance/2026/07/21/daeduck-electronics-to-invest-710-billion-won-in-chip",
        contact: { dept: "안전보건(EHS) 부서 → 홍보", phone: "031-8040-8000", email: "", note: "본사 대표번호(공식 홈페이지). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.daeduck.com" },
        hook: "생산 확대로 늘어나는 기판 공정 작업자의 손목·어깨 반복 부담 관리"
      },
      {
        id: "slcorp", hub: "대구", name: "에스엘 (대구 성서공장)", type: "기업", employees: "1,000명 이상 (추정, 확인 필요)",
        jobs: "자동차 램프 생산 · 조립 · 교대근무", issueType: "예산·준공", signal: "약",
        issue: "성서 전자공장 PCB 가공 공정에 이동형 양팔로봇 첫 투입 (4/24) — 대동과 187억 원 규모 대구 미래형 공장 구축 추진, 하반기 대구공장 채용 진행",
        source: "https://www.imaeil.com/page/view/2026042414061156542",
        contact: { dept: "대구공장 안전보건 부서 → 홍보", phone: "053-856-8511", email: "", note: "대표번호(공식 홈페이지). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.slworld.com" },
        hook: "자동화 전환기에 남는 조립·검사 공정 작업자의 목·어깨·허리 부담 관리"
      },
      {
        id: "osungsa", hub: "창원", name: "오성사 (창원공장)", type: "기업", employees: "확인 필요 (1,000명 미만일 수 있음)",
        jobs: "가전·전기기기 생산 · 조립", issueType: "채용", signal: "중",
        issue: "창원공장 보건관리자(인사총무팀 안전보건파트, 신입 또는 경력 2~5년) 채용 — 2027년 1/31 마감",
        source: "https://freehire.me/jobs/bogeongwanrija-ju-oseongsacangweongongjang-vod5bjc6",
        contact: { dept: "인사총무팀 안전보건파트", phone: "055-712-5100", email: "", note: "창원공장 번호(기업정보 사이트 기재, 회사 페이스북은 055-712-9100 — 확인 필요). 채용 공고 문의처 경유. 본사 부산 동래구", verified: false, official: false, web: "" },
        hook: "새 보건관리자 부임에 맞춘 조립 라인 작업자의 반복 동작·어깨 부담 관리"
      },
      {
        id: "kosep", hub: "창원", name: "한국남동발전 (진주 본사)", type: "공공기관", employees: "약 2,500명 (추정)",
        jobs: "발전소 운전·정비 교대근무 · 장시간 사무", issueType: "인증", signal: "약",
        issue: "발전사 최초 보건복지부 건강친화기업 인증 및 장관 표창 (2/26 보도)",
        source: "https://www.startuptoday.co.kr/news/articleView.html?idxno=591040",
        contact: { dept: "안전보건(건강관리) 부서 → 홍보실", phone: "1544-8891", email: "", note: "본사 대표번호(공식 홈페이지). 공식 홈페이지 문의 경유. 진주 본사는 창원자생한방병원이 가장 가까움", verified: false, official: true, web: "https://www.koenergy.kr" },
        hook: "건강친화기업 인증 이후 교대근무 정비 인력까지 넓히는 근골격계 관리"
      },
      {
        id: "ictr", hub: "인천", name: "인천교통공사", type: "공공기관", employees: "3,145명 (2024년 12월 기준, 보도)",
        jobs: "도시철도 운전·차량정비·시설 유지보수 · 교대근무", issueType: "용역", signal: "약",
        issue: "2026년 근골격계부담작업 유해요인조사 및 직무스트레스 요인 측정 용역 발주 (추정가격 약 3,444만 원, 9/17 마감) — 2024·2025년에도 같은 용역 발주",
        source: "https://www.sankun.com/bid-list/보건진단기관/인천광역시",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "1899-4446", email: "", note: "대표번호(공식 홈페이지). 공사 대표번호로 안전보건 담당 연결 요청", verified: false, official: true, web: "https://www.ictr.or.kr" },
        hook: "매년 실시하는 유해요인조사 결과를 실제 관리로 잇는 정비·시설 인력 근골격계 관리"
      },
      {
        id: "humetro", hub: "부산", name: "부산교통공사", type: "공공기관", employees: "4,701명 (2024년 12월 기준, 보도)",
        jobs: "도시철도 운전·차량정비·역무 · 교대근무", issueType: "인증", signal: "약",
        issue: "지역 도시철도 운영기관(부산·대구·인천·광주·대전)에서 매년 30건 안팎 산재 승인 반복 보도. 국토부 철도안전관리 수준평가 최우수",
        source: "https://www.sedaily.com/article/20044879",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "1544-5005", email: "", note: "대표번호·콜센터(공식 홈페이지). 공사 대표번호로 안전보건 담당 연결 요청. 보도 시점 원문 확인 필요", verified: false, official: true, web: "https://www.humetro.busan.kr" },
        hook: "안전관리 최우수 평가에 이어 정비·역무 인력의 산재 예방까지 챙기는 근골격계 관리"
      },
      {
        id: "djet", hub: "대전", name: "대전교통공사", type: "공공기관", employees: "확인 필요 (지방공기업)",
        jobs: "도시철도 운전·차량정비·역무 · 교대근무", issueType: "인증", signal: "약",
        issue: "지역 도시철도 운영기관 산재 승인 반복 보도에 대전 포함. 국토부 철도안전관리 수준평가 A등급",
        source: "https://www.sedaily.com/article/20044879",
        contact: { dept: "안전보건 담당 부서 / 홍보", phone: "042-539-3114", email: "", note: "대표번호(공식 홈페이지). 공사 대표번호로 안전보건 담당 연결 요청. 보도 시점 원문 확인 필요", verified: false, official: true, web: "https://www.djtc.kr" },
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
        contact: { dept: "안전보건 부서(보건관리자) → 홍보팀", phone: "02-2008-9114", email: "", note: "본사 대표번호(그룹 공식 홈페이지). 채용 공고 문의처로 보건관리 부서 연결 요청", verified: false, official: true, web: "https://ipark-dvp.com/ko" },
        hook: "건설 현장 근로자의 중량물·반복 작업 부담과 본사 사무직 거북목·허리 통증을 함께 관리"
      },
      {
        id: "hansol", hub: "천안", name: "한솔제지", type: "기업", employees: "약 1,000명 내외 (추정, 확인 필요)",
        jobs: "제지 생산 · 교대 현장", issueType: "채용", signal: "강",
        issue: "천안공장 보건관리자(정규직·신입) 채용 — 12/16 마감 (본사 서울)",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWxuaWpuaw",
        contact: { dept: "천안공장 보건관리 담당 / 본사 홍보팀", phone: "041-559-6114", email: "", note: "천안공장 대표번호(한솔그룹 공식 홈페이지), 본사 02-3287-7114. 채용 공고 문의처 경유", verified: false, official: true, web: "https://www.hansolpaper.co.kr" },
        hook: "신규 보건관리자 부임 시점에 맞춰 연간 근골격계 예방 프로그램을 함께 설계"
      },
      {
        id: "lginnotek", hub: "광주", name: "LG이노텍", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "전자부품 생산 · 연구 · 사무", issueType: "예산·준공", signal: "강",
        issue: "광주사업장 약 1,000억 원 증축, 12월 완공 예정(차량 AP모듈 라인)",
        source: "https://www.ddaily.co.kr/page/view/2026011309135701568",
        contact: { dept: "본사 안전환경(보건) 부서 → 홍보팀", phone: "02-3777-1114", email: "", note: "본사 대표번호(공식 홈페이지). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.lginnotek.com" },
        hook: "신규 라인 가동으로 늘어나는 생산 인력의 반복 동작 부담 예방"
      },
      {
        id: "unies", hub: "강남", name: "유니에스", type: "기업", employees: "수천 명 (파견 인력 포함, 추정)",
        jobs: "시설관리 · 콜센터 · 서비스직", issueType: "채용", signal: "약", extraShare: true,
        issue: "서울 강남 근무 보건관리자(정규직·신입) 채용 공고 — 게시 시점 확인 필요",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1tbGhvbG1vampnag",
        contact: { dept: "보건관리 담당 → 경영지원(홍보)", phone: "1566-9797", email: "", note: "대표번호(공식 홈페이지). 공고 게시 시점부터 확인 후 연락", verified: false, official: true, web: "https://www.unies.com" },
        hook: "장시간 서서·앉아서 일하는 서비스·콜센터 인력 대상 직업군 맞춤 스트레칭"
      },
      {
        id: "coupang", hub: "잠실", name: "쿠팡풀필먼트서비스", type: "기업", employees: "수만 명 (추정)",
        jobs: "물류센터 현장(중량물·반복)", issueType: "채용", signal: "강",
        issue: "FC 현장관리자 정규직 600명 채용(~12/10), 김포·안성 FC 보건관리자 채용. 본사(송파) 협약 후 각 센터는 인근 자생한방병원 연계",
        source: "https://www.ddaily.co.kr/page/view/2026031909165781116",
        contact: { dept: "안전보건(산업보건) 부서 → 커뮤니케이션팀", phone: "02-6150-8761", email: "", note: "본사 번호(사업자정보 사이트 기재, 확인 필요). 보건관리자 공고 문의처 경유", verified: false, official: false, web: "" },
        hook: "물류센터 상하차·피킹 작업자의 허리·어깨 부담 관리, 센터별 자생한방병원 출강"
      },
      {
        id: "hdsite", hub: "분당", name: "HD현대사이트솔루션", type: "기업", employees: "확인 필요",
        jobs: "건설기계 생산 · 사무", issueType: "채용", signal: "중",
        issue: "분당 근무 보건관리자(계약직) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbGxuZmZqag",
        contact: { dept: "보건관리 담당 → 홍보팀", phone: "1899-7282", email: "", note: "대표번호·고객문의(공식 홈페이지). 1,000명 미달 시 기준 완화 대상으로 재분류", verified: false, official: true, web: "https://www.hd-xitesolution.com" },
        hook: "본사 사무직 거북목·허리 통증 예방 강좌부터 시작"
      },
      {
        id: "skhynix", hub: "분당", name: "SK하이닉스 (용인 클러스터)", type: "기업", employees: "3만 명 이상 (추정)",
        jobs: "반도체 생산 · 교대근무", issueType: "채용", signal: "중", extraShare: true,
        issue: "용인 사업장 보건관리자(협력사 소속, 정규직) 채용 — 12/31 마감. 용인 사업장 보건 인력 확충 신호",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWZtbGZvZw",
        contact: { dept: "용인 사업장 안전보건 부서 / 홍보", phone: "031-5185-4114", email: "", note: "대표번호(공식 홈페이지). 협력사 공고이므로 원청 보건 부서 확인 필요", verified: false, official: true, web: "https://www.skhynix.com" },
        hook: "방진복 착용·장시간 서서 근무하는 클린룸 인력의 척추 부담 관리"
      },
      {
        id: "samsung-giheung", hub: "수원", name: "삼성전자 DS 기흥캠퍼스", type: "기업", employees: "10만 명 이상 (전사, 추정)",
        jobs: "반도체 생산 · 연구", issueType: "채용", signal: "약",
        issue: "기흥 사업장 보건관리자(협력사 소속, 계약직) 채용 — 12/25 마감",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmhmb2ZsZw",
        contact: { dept: "기흥 사업장 건강센터/근골격계 예방운동센터", phone: "02-2255-0114", email: "", note: "삼성전자 대표번호(공식 홈페이지) — 기흥캠퍼스 연결 요청. 자체 근골격계 예방운동센터 운영 중 — 외부 의료진 협력 형태로 제안", verified: false, official: true, web: "https://www.samsung.com/sec/" },
        hook: "사내 예방운동센터와 연계한 한의사 건강강좌·상담 보강"
      },
      {
        id: "ase", hub: "일산", name: "ASE코리아", type: "기업", employees: "약 2,000명 이상 (추정)",
        jobs: "반도체 패키징 생산 · 교대근무", issueType: "채용", signal: "강",
        issue: "파주 사업장 보건관리자(정규직·경력) 채용",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmtpbmhmbQ",
        contact: { dept: "파주 사업장 보건관리 담당 → 인사/홍보", phone: "031-940-0114", email: "", note: "대표번호(공식 홈페이지). 채용 공고 문의처 경유", verified: false, official: true, web: "https://www.asekr.com" },
        hook: "생산직 교대근무자의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "iiac", hub: "인천", name: "인천국제공항공사", type: "공공기관", employees: "약 1,700명 (본사, 추정)",
        jobs: "공항 운영 · 현장 · 사무", issueType: "예산·준공", signal: "강",
        issue: "인천공항 중소기업 전용 공동물류센터(연면적 약 2.6만㎡) 12월 준공 예정",
        source: "https://www.khan.co.kr/article/202505271654001",
        contact: { dept: "안전보건 부서 / 홍보실", phone: "1577-2600", email: "", note: "공사 홈페이지 '관련문의' 번호(용도 확인 필요) — 홍보실 직통은 홍보센터 메뉴에서 확인", verified: false, official: true, web: "https://www.airport.kr" },
        hook: "공항 현장 운영 인력과 사무직 대상 분기별 건강강좌·스트레칭"
      },
      {
        id: "koreatech", hub: "천안", name: "한국기술교육대학교", type: "공공기관", employees: "1,000명 미만 (공공기관 예외 적용)",
        jobs: "교직원 · 장시간 사무", issueType: "인증", signal: "강", extraShare: true,
        issue: "보건복지부 '2026년 건강친화기업' 재인증 (12/1~2 보도, 유효기간 2026.12~2029.11)",
        source: "https://www.kyosu.net/news/articleView.html?idxno=213042",
        contact: { dept: "홍보팀", phone: "041-560-1681", email: "", note: "고용노동부 보도자료(2026.10.28) 기재 홍보팀 번호", verified: true, official: true, web: "https://www.koreatech.ac.kr" },
        hook: "재인증 유지 실적으로 쓸 수 있는 구성원 근골격계 건강 프로그램"
      },
      {
        id: "lh", hub: "청주", name: "LH 한국토지주택공사 (충북지역본부)", type: "공공기관", employees: "9,000명 이상 (전사, 추정)",
        jobs: "건설 현장 감독 · 사무", issueType: "채용", signal: "중",
        issue: "충북지역본부 보건관리자(기간제) 채용 공고 (알리오)",
        source: "https://www.alio.go.kr/mobile/information/informationRecruitDtl.do?seq=238097",
        contact: { dept: "충북지역본부 안전보건 담당", phone: "1600-1004", email: "", note: "대표번호(공식 홈페이지). 알리오 공고문 문의처 확인", verified: false, official: true, web: "https://www.lh.or.kr" },
        hook: "현장 감독 인력의 장시간 이동·서서 근무 부담 관리"
      },
      {
        id: "kolmarbnh", hub: "대전", name: "콜마비앤에이치", type: "기업", employees: "확인 필요 (1,000명 미만일 수 있음)",
        jobs: "건강기능식품 생산 · 교대 현장", issueType: "채용", signal: "중",
        issue: "세종 사업장 보건관리자(산업간호사, 정규직·경력) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2pvbWxtbWtpbg",
        contact: { dept: "세종 사업장 보건관리 담당 → 홍보", phone: "044-860-4200", email: "", note: "세종 공장 번호(공식 홈페이지), 서울사무소 02-2286-3235. 1,000명 미달 시 기준 완화(800/500명) 대상으로 재분류", verified: false, official: true, web: "https://kolmarbnh.co.kr" },
        hook: "생산 라인 작업자의 반복 동작·장시간 서서 근무 부담 관리"
      },
      {
        id: "yeosu", hub: "광주", name: "여수시청", type: "지자체", employees: "현업근로자 약 1,500명",
        jobs: "도로·환경·시설 현업직", issueType: "용역", signal: "강", extraShare: true,
        issue: "현업근로자 근골격계 유해요인조사 진행 중 — 11월 추가 현장조사, 12월까지 마무리 예정",
        source: "https://www.ggnews1.co.kr/news/article.html?no=647825",
        contact: { dept: "안전총괄과 중대재해팀 / 총무과", phone: "061-659-2114", email: "", note: "시청 대표번호(공식 홈페이지, 1899-2012도 가능). 시청 대표번호로 안전총괄과 중대재해팀 연결 요청", verified: false, official: true, web: "https://www.yeosu.go.kr" },
        hook: "유해요인조사 결과에 따른 개선 프로그램(교육·스트레칭)으로 바로 연결"
      },
      {
        id: "daehan", hub: "광주", name: "대한조선", type: "기업", employees: "확인 필요",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "채용", signal: "강", extraShare: true,
        issue: "보건관리자(산업간호사, 계약직) 채용 — 12/8 마감",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmbmhnamZpaA",
        contact: { dept: "보건관리 담당", phone: "061-531-0114", email: "", note: "대표번호(공식 홈페이지). 1,000명 미달 시 기준 완화 대상으로 재분류", verified: false, official: true, web: "https://www.daehanship.com" },
        hook: "조선 현장의 반복·중량물 작업자 대상 부상 예방 강좌"
      },
      {
        id: "daegu", hub: "대구", name: "대구광역시청", type: "지자체", employees: "수천 명 (추정)",
        jobs: "현업직 · 장시간 사무", issueType: "채용", signal: "중",
        issue: "대구광역시청 보건관리자(계약직·경력) 채용 공고",
        source: "https://keyzard.cc/views/nb/Nz4vLyYxKi0sOmhlZW1ta2tmZ25mZmdqag",
        contact: { dept: "총무과(보건관리) / 인사혁신과", phone: "053-120", email: "", note: "120달구벌콜센터(시청 공식 홈페이지, 24시간). 120달구벌콜센터 또는 홈페이지 조직도에서 부서 번호 확인", verified: false, official: true, web: "https://www.daegu.go.kr" },
        hook: "현업근로자 근골격계 예방관리 프로그램과 직원 건강강좌 결합"
      },
      {
        id: "isu", hub: "대구", name: "이수페타시스", type: "기업", employees: "약 1,000명 내외 (추정, 확인 필요)",
        jobs: "PCB 생산 · 교대근무", issueType: "예산·준공", signal: "강", extraShare: true,
        issue: "대구국가산단 7공장 약 5,000억 원 투자협약(11/2), 6공장 준공 후 생산 준비",
        source: "https://m.go.seoul.co.kr/news/publicnews/local_govern/news_local/2026/11/03/20261103019003",
        contact: { dept: "대구 사업장 안전보건 담당 → 경영지원", phone: "053-610-0300", email: "", note: "대표번호(공식 홈페이지). 공식 홈페이지 문의 경유", verified: false, official: true, web: "https://www.petasys.com" },
        hook: "공장 증설로 늘어나는 생산 인력의 초기 건강관리 체계 구축"
      },
      {
        id: "hhi", hub: "울산", name: "HD현대중공업", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "예산·준공", signal: "약",
        issue: "8월 노동부 고강도 감독 이후 안전보건 개선 투자 진행, 숙련공 로봇 내년 투입 발표(11월)",
        source: "https://news.mtn.co.kr/article/2026111014475212019",
        contact: { dept: "안전보건 부서(산업보건) / 홍보", phone: "052-202-2114", email: "", note: "대표 문의 번호(공식 홈페이지). 직접 이슈가 약해 연락 우선순위 낮음", verified: false, official: true, web: "https://hd-hhi.com/kr/main" },
        hook: "현장 작업자 근골격계 부담 작업 개선과 함께하는 예방 강좌·상담"
      },
      {
        id: "shi", hub: "창원", name: "삼성중공업 (거제조선소)", type: "기업", employees: "약 1만 명 (추정)",
        jobs: "조선 생산(용접·도장·중량물)", issueType: "채용", signal: "강",
        issue: "보건관리 경력사원 채용 — 12/7(월) 17시 마감",
        source: "https://freehire.me/jobs/gyeongryeogsaweon-caeyong-bogeongwanri-samseongjunggongeob-ju-cau2gg33",
        contact: { dept: "거제조선소 보건관리 담당 → 홍보", phone: "031-5171-7000", email: "", note: "판교 본사 대표번호(공식 홈페이지) — 거제조선소 연결 요청. 공식 홈페이지 연락처 안내 확인", verified: false, official: true, web: "https://www.samsungshi.com" },
        hook: "조선소 현장 근로자의 허리·어깨 부담 관리, 창원자생한방병원 출강"
      },
      {
        id: "cls", hub: "해운대", name: "쿠팡로지스틱스서비스(CLS)", type: "기업", employees: "1만 명 이상 (추정)",
        jobs: "배송·물류 현장", issueType: "예산·준공", signal: "중",
        issue: "부산광역시와 물류 투자 양해각서(MOU) 체결(10/29)",
        source: "https://byline.network/2026/10/30_coupang/",
        contact: { dept: "안전보건 부서 → 커뮤니케이션팀", phone: "1544-9898", email: "help@coupangls.com", note: "고객센터 번호·이메일(제3자 블로그가 개인정보처리방침 인용, 확인 필요). 쿠팡풀필먼트서비스와 별도 법인 — 따로 접촉", verified: false, official: false, web: "https://www.coupangls.com" },
        hook: "배송 기사·물류 인력의 반복 승하차 동작 부상 예방"
      },
      {
        id: "pantos", hub: "부산", name: "LX판토스 (부산신항 물류센터)", type: "기업", employees: "약 1,500명 (국내, 추정)",
        jobs: "물류센터 현장 · 사무", issueType: "예산·준공", signal: "강",
        issue: "부산신항 서컨배후단지 첨단 물류센터(연면적 약 7.2만㎡) 12월 준공 예정",
        source: "https://www.idomin.com/news/articleView.html?idxno=939913",
        contact: { dept: "안전보건 부서 / 홍보", phone: "02-3771-2114", email: "", note: "본사 대표번호(제3자 사이트 기재, 공식 확인 필요)", verified: false, official: false, web: "https://www.lxpantos.com" },
        hook: "신규 물류센터 개소와 함께 현장 인력 근골격계 예방 프로그램 시작"
      }
    ]
  }
];
