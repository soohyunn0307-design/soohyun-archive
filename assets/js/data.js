/* =========================================================
   사이트에 들어가는 모든 작품 · 사진 정보
   ---------------------------------------------------------
   작품이나 사진을 추가/수정할 때는 이 파일만 고치면 됩니다.
   이미지는 assets/images/ 폴더에 넣고 경로를 적어 주세요.
   ========================================================= */

window.ARCHIVE = {


    /* ---------- Works (회화) ----------
       id      : 주소에 쓰이는 영문 이름 (work.html?id=pantheon)
       year    : 정렬(Latest / Earliest)에 사용 — 모르면 null
       details : 작품 상세 페이지 아래에 보일 디테일 컷
       pairDetails: true 면 디테일 컷을 두 장씩 나란히 (없으면 한 장씩 가운데)
       detailsLarge: [...] 디테일 컷 아래에 더 크게, 가운데 정렬로 들어가는 사진
       thumbPosY: 숫자 면 Works 목록 썸네일의 세로 위치 조절 (0 = 맨 위, 50 = 가운데)
       small   : true 면 작품 상세 페이지에서 이미지를 작게(가로 380px) 가운데 정렬, 숫자면 그 너비(px)로
       installs: 작품 상세 페이지 맨 아래 "전시 전경" 사진 (src, caption) — 없으면 생략 */
    works: [
        // 정보 출처: 「이수현 포트폴리오 _2026」 (2026.12)
        {
            id: "aftertaste",
            title: "Aftertaste",
            year: 2026,
            medium: "장지에 채색",
            size: "193.9 × 521.2 cm",
            image: "assets/images/works/aftertaste.jpg",
            details: [],
            installs: [
                { src: "assets/images/installation/aftertaste-view-1.jpg", caption: "《truehood》 홍익대학교 동양화과 졸업전시 전경, 2026, 홍익대학교 문헌관" },
                { src: "assets/images/installation/aftertaste-view-2.jpg", caption: "《truehood》 홍익대학교 동양화과 졸업전시 전경, 2026, 홍익대학교 문헌관" },
            ],
        },
        {
            id: "slash",
            title: "Slash",
            year: 2026,
            medium: "장지에 채색",
            size: "193.9 × 260.6 cm",
            image: "assets/images/works/slash.jpg",
            details: [],
        },
        {
            id: "piece",
            title: "piece",
            year: 2026,
            medium: "장지에 채색",
            size: "140 × 50 cm",
            image: "assets/images/works/piece.jpg",
            small: 310,   // 다른 작은 작품(380px)보다 조금 더 작게
            details: [],
            installs: [
                { src: "assets/images/installation/truehood-2026.jpg", caption: "《truehood》 홍익대학교 동양화과 졸업전시 전경, 2026, 홍익대학교 문헌관" },
            ],
        },
        {
            id: "grid",
            title: "Grid",
            small: true,
            year: 2026,
            medium: "장지에 채색",
            size: "15 × 15 cm",
            image: "assets/images/works/grid.jpg",
            details: [],
        },
        {
            id: "sagrada",
            title: "Sagrada Familia",
            year: 2025,
            medium: "장지에 채색",
            size: "112.1 × 193.9 cm",
            image: "assets/images/works/sagrada.jpg",
            details: ["assets/images/details/sagrada-d1.jpg", "assets/images/details/sagrada-d2.jpg"],
            pairDetails: true,
            detailsLarge: ["assets/images/details/sagrada-d3.jpg"],
        },
        {
            id: "view-prague",
            title: "View - Prague",
            year: 2024,
            medium: "장지에 채색",
            size: "130.3 × 194 cm",
            image: "assets/images/works/view-prague.jpg",
            details: [],
            installs: [
                { src: "assets/images/installation/view-prague-view.jpg", caption: "《불거지고 붉어지는》 전경, 2024, 서울생활문화센터 서교" },
            ],
        },
        {
            id: "view-switzerland",
            title: "View - Switzerland",
            year: 2024,
            medium: "장지에 채색",
            size: "130.3 × 162.2 cm",
            image: "assets/images/works/view-switzerland.jpg",
            details: [],
        },
        {
            id: "0888",
            title: "0. 8. 1. 7. 08:2222",
            year: 2024,
            medium: "장지에 채색",
            size: "162.2 × 97.0 cm",
            image: "assets/images/works/0888.jpg",
            thumbPosY: 15,   // Works 목록 썸네일에서 보이는 세로 위치 (0 = 맨 위, 50 = 가운데, 100 = 맨 아래)
            details: [],
        },
        {
            id: "pantheon",
            title: "Pantheon",
            year: 2023,
            medium: "장지에 채색",
            size: "72.7 × 116.8 cm",
            image: "assets/images/works/pantheon.jpg",
            details: ["assets/images/details/pantheon-d1.jpg", "assets/images/details/pantheon-d2.jpg"],
            pairDetails: true,
            installs: [
                { src: "assets/images/installation/pantheon-truehood.jpg", caption: "《truehood》 홍익대학교 동양화과 졸업전시 전경, 2026, 홍익대학교 문헌관" },
                { src: "assets/images/installation/hanil-2023.jpg", caption: "《제33회 한일 교류작품전》 전경, 2023, 오사카 예술대학교" },
            ],
        },
        {
            id: "20min",
            title: "20min",
            year: 2023,
            medium: "장지에 채색",
            size: "72.7 × 181.8 cm",
            image: "assets/images/works/20min.jpg",
            details: [],
        },
        // ↓ 소품 연작 (원본: 「무제 1」 폴더) — small: true → 상세 페이지에서 작게 가운데 정렬
        { id: "untitled-2023-01", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-01.jpg", details: [], },
        { id: "untitled-2023-02", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-02.jpg", details: [], },
        { id: "untitled-2023-03", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-03.jpg", details: [], },
        { id: "untitled-2023-04", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-04.jpg", details: [], },
        { id: "untitled-2023-05", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-05.jpg", details: [], },
        { id: "untitled-2023-06", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-06.jpg", details: [], },
        { id: "untitled-2023-07", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-07.jpg", details: [], },
        { id: "untitled-2023-08", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-08.jpg", details: [], },
        { id: "untitled-2023-09", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-09.jpg", details: [], },
        { id: "untitled-2023-10", title: "Untitled", year: 2023, medium: "장지에 채색", size: "15 × 15 cm", small: true, image: "assets/images/works/untitled-2023-10.jpg", details: [], },
    ],

    /* ---------- Drawings ----------
       Works와 같은 형식으로 채워 넣으면 됩니다. 비어 있으면 "준비 중" 문구가 보여요. */
    drawings: [],

    /* ---------- 메인 화면에 떠다니는 디테일 컷 ----------
       묶음 3개 중 하나가 새로고침할 때마다 무작위로 나옴 (직전에 본 묶음은 피함)
       work : 클릭했을 때 넘어갈 작품 id
       x, y, w : 처음 놓이는 위치와 너비 (화면 대비 %) — 세 묶음 모두 기획안 14쪽 배치를 따름
       묶음 2·3: 작품 일부를 잘라 낸 조각 — Aftertaste 조각 일부는 '남은 장면 I'에서 잘라 냄
       ※ 어느 작품의 디테일인지 제가 추측해서 연결한 것이 있어요. 틀리면 work 값을 바꿔 주세요. */
    fragmentSets: [
        // 묶음 1 — 기획안 14쪽 배치 그대로
        [
            { src: "assets/images/details/frag-01.jpg", work: "aftertaste", x: 57.5, y: 53.3, w: 14.9 },
            { src: "assets/images/details/frag-02.jpg", work: "aftertaste", x: 36.9, y: 35.1, w: 6.3 },
            { src: "assets/images/details/frag-03.jpg", work: "pantheon", x: 6.5, y: 20.5, w: 15.0 },
            { src: "assets/images/details/frag-04.jpg", work: "pantheon", x: 43.2, y: 24.0, w: 39.3 },
            { src: "assets/images/details/frag-05.jpg", work: "pantheon", x: 32.5, y: 58.5, w: 14.2 },
            { src: "assets/images/details/frag-06.jpg", work: "view-switzerland", x: 71.7, y: 18.5, w: 13.2 },
            { src: "assets/images/details/frag-07.jpg", work: "view-switzerland", x: 50.8, y: 75.1, w: 7.9 },
            { src: "assets/images/details/frag-08.jpg", work: "untitled-2023-08", x: 92.5, y: 14.0, w: 6.0 },
            { src: "assets/images/details/frag-09.jpg", work: "0888", x: 87.8, y: 38.8, w: 8.9 },
            { src: "assets/images/details/frag-10.jpg", work: "0888", x: 24.3, y: 24.0, w: 9.0 },
            { src: "assets/images/details/frag-11.jpg", work: "0888", x: 65.6, y: 53.3, w: 32.6 },
            { src: "assets/images/details/frag-12.jpg", work: "sagrada", x: 21.9, y: 72.3, w: 15.0 },
            { src: "assets/images/details/frag-13.jpg", work: "sagrada", x: 15.3, y: 45.4, w: 14.2 },
            { src: "assets/images/details/frag-14.jpg", work: "sagrada", x: 3.5, y: 55.1, w: 9.9 },
        ],
        // 묶음 2
        [
            { src: "assets/images/details/fragb-01.jpg", work: "aftertaste", x: 57.5, y: 53.3, w: 14.9 },
            { src: "assets/images/details/fragb-02.jpg", work: "slash", x: 36.9, y: 35.1, w: 6.3 },
            { src: "assets/images/details/fragb-03.jpg", work: "view-switzerland", x: 6.5, y: 20.5, w: 15.0 },
            { src: "assets/images/details/fragb-04.jpg", work: "sagrada", x: 43.2, y: 24.0, w: 39.3 },
            { src: "assets/images/details/fragb-05.jpg", work: "grid", x: 32.5, y: 58.5, w: 14.2 },
            { src: "assets/images/details/fragb-06.jpg", work: "pantheon", x: 71.7, y: 18.5, w: 13.2 },
            { src: "assets/images/details/fragb-07.jpg", work: "view-prague", x: 50.8, y: 75.1, w: 7.9 },
            { src: "assets/images/details/fragb-08.jpg", work: "untitled-2023-03", x: 92.5, y: 14.0, w: 6.0 },
            { src: "assets/images/details/fragb-09.jpg", work: "sagrada", x: 87.8, y: 38.8, w: 8.9 },
            { src: "assets/images/details/fragb-10.jpg", work: "pantheon", x: 24.3, y: 24.0, w: 9.0 },
            { src: "assets/images/details/fragb-11.jpg", work: "aftertaste", x: 65.6, y: 53.3, w: 32.6 },
            { src: "assets/images/details/fragb-12.jpg", work: "view-switzerland", x: 21.9, y: 72.3, w: 15.0 },
            { src: "assets/images/details/fragb-13.jpg", work: "slash", x: 15.3, y: 45.4, w: 14.2 },
            { src: "assets/images/details/fragb-14.jpg", work: "0888", x: 3.5, y: 55.1, w: 9.9 },
        ],
        // 묶음 3
        [
            { src: "assets/images/details/fragc-01.jpg", work: "sagrada", x: 57.5, y: 53.3, w: 14.9 },
            { src: "assets/images/details/fragc-02.jpg", work: "sagrada", x: 36.9, y: 35.1, w: 6.3 },
            { src: "assets/images/details/fragc-03.jpg", work: "aftertaste", x: 6.5, y: 20.5, w: 15.0 },
            { src: "assets/images/details/fragc-04.jpg", work: "view-prague", x: 43.2, y: 24.0, w: 39.3 },
            { src: "assets/images/details/fragc-05.jpg", work: "untitled-2023-05", x: 32.5, y: 58.5, w: 14.2 },
            { src: "assets/images/details/fragc-06.jpg", work: "pantheon", x: 71.7, y: 18.5, w: 13.2 },
            { src: "assets/images/details/fragc-07.jpg", work: "0888", x: 50.8, y: 75.1, w: 7.9 },
            { src: "assets/images/details/fragc-08.jpg", work: "grid", x: 92.5, y: 14.0, w: 6.0 },
            { src: "assets/images/details/fragc-09.jpg", work: "slash", x: 87.8, y: 38.8, w: 8.9 },
            { src: "assets/images/details/fragc-10.jpg", work: "view-switzerland", x: 24.3, y: 24.0, w: 9.0 },
            { src: "assets/images/details/fragc-11.jpg", work: "aftertaste", x: 65.6, y: 53.3, w: 32.6 },
            { src: "assets/images/details/fragc-12.jpg", work: "pantheon", x: 21.9, y: 72.3, w: 15.0 },
            { src: "assets/images/details/fragc-13.jpg", work: "aftertaste", x: 15.3, y: 45.4, w: 14.2 },
            { src: "assets/images/details/fragc-14.jpg", work: "sagrada", x: 3.5, y: 55.1, w: 9.9 },
        ],
    ],

    /* ---------- Journal (잔상 사진 기록) ----------
       stars   : 1 = C컷, 2 = B컷, 3 = A컷
       date    : 촬영 날짜·시간 (현지 시간. 카메라가 한국 시간이던 사진은 -7시간 해서 적음)
       place   : 촬영 장소 (원본에 위치 정보가 없어서 사진을 보고 확실한 곳만 적음)
       info    : 카메라 · 렌즈 · 조리개 · 셔터 속도 · ISO (원본에서 꺼낸 값, 줄바꿈은 \n)
       comment : 가벼운 일기 / 코멘트
       ※ 최신 사진이 위로. j03~j06, j12 는 원본이 없어 정보가 비어 있음. */
    journal: [
        { id: "p3585", src: "assets/images/journal/dscf3585.jpg", stars: 2, date: "2025.08.25 21:48", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 1/6s · ISO 400", comment: "" },
        { id: "p3584", src: "assets/images/journal/dscf3584.jpg", stars: 3, date: "2025.08.25 21:47", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 1/7s · ISO 400", comment: "" },
        { id: "p3583", src: "assets/images/journal/dscf3583.jpg", stars: 3, date: "2025.08.25 21:47", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 0.3s · ISO 400", comment: "" },
        { id: "p3579", src: "assets/images/journal/dscf3579.jpg", stars: 2, date: "2025.08.25 21:41", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 1/5s · ISO 400", comment: "" },
        { id: "p3570", src: "assets/images/journal/dscf3570.jpg", stars: 1, date: "2025.08.25 21:29", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 0.3s · ISO 400", comment: "" },
        { id: "p3569", src: "assets/images/journal/dscf3569.jpg", stars: 2, date: "2025.08.25 21:26", place: "Barcelona", info: "FUJIFILM X100V\n23mm · f/4 · 0.6s · ISO 400", comment: "" },
        { id: "p3392", src: "assets/images/journal/dscf3392.jpg", stars: 2, date: "2025.08.19 12:12", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/14s · ISO 400", comment: "" },
        { id: "p3380", src: "assets/images/journal/dscf3380.jpg", stars: 2, date: "2025.08.19 01:14", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/9s · ISO 640", comment: "" },
        { id: "p3363", src: "assets/images/journal/dscf3363.jpg", stars: 1, date: "2025.08.17 19:49", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/30s · ISO 400", comment: "" },
        { id: "p3289", src: "assets/images/journal/dscf3289.jpg", stars: 2, date: "2025.08.16 18:27", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 0.5s · ISO 400", comment: "" },
        { id: "p3285", src: "assets/images/journal/dscf3285.jpg", stars: 3, date: "2025.08.16 17:58", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 2s · ISO 400", comment: "" },
        { id: "p3283", src: "assets/images/journal/dscf3283.jpg", stars: 1, date: "2025.08.16 17:12", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/1100s · ISO 400", comment: "" },
        { id: "p3281", src: "assets/images/journal/dscf3281.jpg", stars: 1, date: "2025.08.16 17:03", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/340s · ISO 400", comment: "" },
        { id: "p3157", src: "assets/images/journal/dscf3157.jpg", stars: 1, date: "2025.08.16 14:55", place: "", info: "FUJIFILM X100V\n23mm · f/4.5 · 1/600s · ISO 400", comment: "" },
        { id: "p3036", src: "assets/images/journal/dscf3036.jpg", stars: 2, date: "2025.07.10 23:08", place: "", info: "FUJIFILM X100V\n23mm · f/4 · 0.4s · ISO 400", comment: "" },
        { id: "p2973", src: "assets/images/journal/dscf2973.jpg", stars: 1, date: "2025.04.11 17:50", place: "", info: "FUJIFILM X100V\n23mm · f/7.1 · 0.5s · ISO 400", comment: "" },
        { id: "p2947", src: "assets/images/journal/dscf2947.jpg", stars: 2, date: "2025.04.10 18:34", place: "", info: "FUJIFILM X100V\n23mm · f/7.1 · 1/100s · ISO 400", comment: "" },
        { id: "p2870", src: "assets/images/journal/dscf2870.jpg", stars: 3, date: "2025.01.31 10:34", place: "", info: "FUJIFILM X100V\n23mm · f/6.4 · 1.6s · ISO 400", comment: "" },
        { id: "p2866", src: "assets/images/journal/dscf2866.jpg", stars: 2, date: "2025.01.31 10:31", place: "", info: "FUJIFILM X100V\n23mm · f/6.4 · 0.3s · ISO 400", comment: "" },
        { id: "p2831", src: "assets/images/journal/dscf2831.jpg", stars: 1, date: "2025.01.31 08:24", place: "", info: "FUJIFILM X100V\n23mm · f/6.4 · 0.5s · ISO 400", comment: "" },
        { id: "p1740", src: "assets/images/journal/dscf1740.jpg", stars: 1, date: "2023.08.19 20:08", place: "", info: "FUJIFILM X100V\n23mm · f/11 · 2s · ISO 3200", comment: "" },
        { id: "p1641", src: "assets/images/journal/dscf1641.jpg", stars: 3, date: "2023.08.17 20:54", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1s · ISO 3200", comment: "" },
        { id: "j10", src: "assets/images/journal/dscf1640.jpg", stars: 3, date: "2023.08.17 20:27", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 0.9s · ISO 3200", comment: "" },
        { id: "j11", src: "assets/images/journal/dscf1630.jpg", stars: 3, date: "2023.08.17 20:22", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 0.8s · ISO 3200", comment: "" },
        { id: "p1628", src: "assets/images/journal/dscf1628.jpg", stars: 3, date: "2023.08.17 20:21", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 0.3s · ISO 3200", comment: "" },
        { id: "j12", src: "assets/images/journal/j12.jpg", stars: 2, date: "", place: "", info: "", comment: "" },
        { id: "j09", src: "assets/images/journal/dscf1625.jpg", stars: 1, date: "2023.08.17 20:17", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1/6s · ISO 3200", comment: "" },
        { id: "p1623", src: "assets/images/journal/dscf1623.jpg", stars: 2, date: "2023.08.17 20:16", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1/13s · ISO 3200", comment: "" },
        { id: "j07", src: "assets/images/journal/dscf1622.jpg", stars: 2, date: "2023.08.17 20:16", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1/9s · ISO 3200", comment: "" },
        { id: "j13", src: "assets/images/journal/dscf1621.jpg", stars: 1, date: "0803 11:06", place: "Prague", info: "FUJIFILM X100V\n23mm · f/14 · 1/4s · ISO 3200", comment: "도이가 마쥬 원피스를 입고 체코를 활보한다..\n내 최애 착장이며 한 번도 도이를 선명하게 찍어본 적이 없다.." },
        { id: "j08", src: "assets/images/journal/dscf1620.jpg", stars: 2, date: "2023.08.17 20:16", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1/8s · ISO 3200", comment: "" },
        { id: "p1619", src: "assets/images/journal/dscf1619.jpg", stars: 2, date: "2023.08.17 20:16", place: "Rome", info: "FUJIFILM X100V\n23mm · f/14 · 1/8s · ISO 3200", comment: "" },
        { id: "p1573", src: "assets/images/journal/dscf1573.jpg", stars: 3, date: "2023.08.17 15:49", place: "", info: "FUJIFILM X100V\n23mm · f/13 · 0.4s · ISO 3200", comment: "" },
        { id: "j06", src: "assets/images/journal/j06.jpg", stars: 2, date: "", place: "", info: "", comment: "" },
        { id: "p1478", src: "assets/images/journal/dscf1478.jpg", stars: 2, date: "2023.08.16 18:28", place: "", info: "FUJIFILM X100V\n23mm · f/13 · 1/18s · ISO 3200", comment: "" },
        { id: "j05", src: "assets/images/journal/j05.jpg", stars: 1, date: "", place: "", info: "", comment: "" },
        { id: "p1123", src: "assets/images/journal/dscf1123.jpg", stars: 3, date: "2023.08.09 23:31", place: "Budapest", info: "FUJIFILM X100V\n23mm · f/13 · 0.4s · ISO 3200", comment: "" },
        { id: "j03", src: "assets/images/journal/j03.jpg", stars: 3, date: "", place: "", info: "", comment: "" },
        { id: "j04", src: "assets/images/journal/j04.jpg", stars: 1, date: "", place: "", info: "", comment: "" },
        { id: "p1118", src: "assets/images/journal/dscf1118.jpg", stars: 2, date: "2023.08.09 23:11", place: "Budapest", info: "FUJIFILM X100V\n23mm · f/13 · 0.9s · ISO 3200", comment: "" },
        { id: "p1085", src: "assets/images/journal/dscf1085.jpg", stars: 1, date: "2023.08.03 22:29", place: "", info: "FUJIFILM X100V\n23mm · f/8 · 1.4s · ISO 3200", comment: "" },
        { id: "j02", src: "assets/images/journal/dscf1039.jpg", stars: 1, date: "2023.08.03 17:11", place: "Prague", info: "FUJIFILM X100V\n23mm · f/8 · 1/60s · ISO 200", comment: "" },
        { id: "j01", src: "assets/images/journal/dscf1038.jpg", stars: 1, date: "2023.08.03 17:11", place: "Prague", info: "FUJIFILM X100V\n23mm · f/8 · 1/140s · ISO 160", comment: "" },
        { id: "p1031", src: "assets/images/journal/dscf1031.jpg", stars: 2, date: "2023.08.03 17:08", place: "Prague", info: "FUJIFILM X100V\n23mm · f/8 · 1/300s · ISO 160", comment: "" },
        { id: "p1030", src: "assets/images/journal/dscf1030.jpg", stars: 2, date: "2023.08.03 17:08", place: "Prague", info: "FUJIFILM X100V\n23mm · f/8 · 1/180s · ISO 160", comment: "" },
        { id: "p1028", src: "assets/images/journal/dscf1028.jpg", stars: 1, date: "2023.08.03 17:07", place: "Prague", info: "FUJIFILM X100V\n23mm · f/8 · 1/60s · ISO 200", comment: "" },
    ],
};
