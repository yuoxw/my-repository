// 제목, 가수, 장르, 소개, 앨범 이미지 파일 경로 순서입니다.
const songs = [
  [
    "404 (New Era)",
    "KiiiKiii",
    "케이팝",
    "제작자 선정 2026년 최고의 하우스 케이팝. 묵직한 비트와 일렉트로닉 팝을 느껴보아요🎶",
    "images/cover-03.jpg"
  ],
  [
    "Hey Hi",
    "KiiiKiii",
    "케이팝",
    "발랄하고 유쾌한 바이브로 한순간에 텐션을 끌어올리는 키키만의 여름",
    "images/cover-09.jpg"
  ],
  [
    "Delulu",
    "KiiiKiii",
    "케이팝",
    "몽환적이고 나른한데 통통 튀는 묘한 매력.",
    "images/cover-03.jpg"
  ],
  [
    "DANCING ALONE",
    "KiiiKiii",
    "케이팝",
    "노을 지는 여름 해변에서 나올 듯한 노래🏝️",
    "images/cover-05.jpg"
  ],
  [
    "Ever2Late!",
    "KiiiKiii",
    "케이팝",
    "아침에 집을 나서며 이 노래 들으면 하루종일 기분이 좋아지는 마법🪄",
    "images/cover-09.jpg"
  ],
  [
    "Fireworks",
    "IVE",
    "케이팝",
    "동화적인 멜로디와 희망찬 가사를 통해 전하는 에너지",
    "images/cover-06.jpg"
  ],
  [
    "ROYAL",
    "IVE",
    "케이팝",
    "화려하지만 솔직하고, 당당하면서 절제적인 자신감을 느끼고 싶을 때.",
    "images/cover-17.jpg"
  ],
  [
    "Glow Motion",
    "IVE",
    "케이팝",
    "몽환적이고 신비로운, 깊게 여운을 남기는 신스와 팝의 조화",
    "images/cover-08.jpg"
  ],
  [
    "Cherish",
    "IVE",
    "케이팝",
    "자신의 감정을 솔직하고 적극적으로 마주하는 노래💘",
    "images/cover-04.jpg"
  ],
  [
    "CRUMBS",
    "IVE",
    "케이팝",
    "묵직한 베이스와 드럼, 직관적인 리듬으로 표현하는 아이브만의 히어로🥁",
    "images/cover-08.jpg"
  ],
  [
    "little monster",
    "ILLIT",
    "케이팝",
    "두려움과 불안을 부드럽고 현명하게 이겨내는 소녀들의 이야기",
    "images/cover-13.jpg"
  ],
  [
    "Toki Yo Tomare",
    "ILLIT",
    "케이팝",
    "시간을 멈추고 싶은 청춘의 반짝거림을 한껏 담은 노래⭐",
    "images/cover-18.jpg"
  ],
  [
    "paw, paw!",
    "ILLIT",
    "케이팝",
    "따뜻하고 오묘한 일렉트로닉 팝으로 표현해낸 반려동물과의 애틋한 마음",
    "images/cover-15.jpg"
  ],
  [
    "밤소풍",
    "ILLIT",
    "케이팝",
    "잠들기 어려운 밤, 포근하고 소박한 일탈로 추억 쌓기🌃",
    "images/cover-13.jpg"
  ],
  [
    "I'll Like You",
    "ILLIT",
    "케이팝",
    "사랑스럽고 기분 좋은 에너지에 아일릿만의 매력을 더한다면.",
    "images/cover-10.jpg"
  ],
  [
    "Moonride",
    "Hearts2Hearts",
    "케이팝",
    "포근하고 비현실적인 달빛을 따라 나선 어느 밤의 드라이브",
    "images/cover-14.jpg"
  ],
  [
    "15-LOVE",
    "Hearts2Hearts",
    "케이팝",
    "좋아하는 상대와의 테니스 랠리를 노래로 만든다면? 기타와 신스 사운드가 전하는 설렘",
    "images/cover-02.jpg"
  ],
  [
    "FOCUS",
    "Hearts2Hearts",
    "케이팝",
    "빈티지한 피아노 리프를 통해 표현한 깔끔한 자신감.\n(포커스는 제 인생이고 사랑입니다 이건 정말 모두가 느껴야 해요)",
    "images/cover-07.jpg"
  ],
  [
    "너는 나의 문학",
    "박소은",
    "인디",
    "진부한 사랑 표현 말고, 문학 언어로 사랑을 나타낸다면.",
    "images/cover-21.jpg"
  ],
  [
    "우리는 같은 음악을 듣고",
    "박소은",
    "인디",
    "우리는 종종 사라질 마음을 위해 모든 걸 바칠 준비를 하곤 하지.",
    "images/cover-27.jpg"
  ],
  [
    "반복되는 모든 게 날 괴롭게 해요",
    "박소은",
    "인디",
    "못나고 창피한 순간들도 하나하나 주워 모아 재활용을 해 본다면",
    "images/cover-22.jpg"
  ],
  [
    "위로",
    "박소은",
    "발라드",
    "담백하고 잔잔하며 꾸밈없는 목소리로 전하는 위로",
    "images/cover-28.jpg"
  ],
  [
    "너의 농담",
    "박소은",
    "인디",
    "살 수 없는 것, 다시는 볼 수 없는 것을 떠올리며.",
    "images/cover-22.jpg"
  ],
  [
    "폐허가 된다 해도",
    "이승윤",
    "인디",
    "어차피 사라진다는 걸 알면서도 그것을 선택하는 우리🕯️",
    "images/cover-01.jpg"
  ],
  [
    "누구누구누구",
    "이승윤",
    "인디",
    "우리는 누구이고 누구누구이며 그 누구도 서로를 이해할 수 없지",
    "images/cover-23.jpg"
  ],
  [
    "인투로",
    "이승윤",
    "인디",
    "강렬한 일렉과 드럼으로 전하는 우리의 피투와 기투와 피투성이의 삶",
    "images/cover-29.jpg"
  ],
  [
    "들려주고 싶었던",
    "이승윤",
    "발라드",
    "여유로운데 간절하게 느껴지는 목소리와 비트로 전하는 투박한 마음🎸",
    "images/cover-24.jpg"
  ],
  [
    "무명성 지구인",
    "이승윤",
    "인디",
    "모든 이름 없는 것들에게 보내는 이름 없는 마음과 이름 모를 빛.",
    "images/cover-24.jpg"
  ],
  [
    "개화",
    "LUCY",
    "밴드",
    "겨울의 추위를 이겨내고 활짝 꽃필 모두에게 전하는 응원을 들어보세요🌿",
    "images/cover-19.jpg"
  ],
  [
    "아니근데진짜",
    "LUCY",
    "밴드",
    "청량한 바이올린 소리에 기타와 풍성한 베이스로 귀가 즐거운 독특한 사운드",
    "images/cover-26.jpg"
  ],
  [
    "knowhow",
    "LUCY",
    "밴드",
    "경쾌하고 에너제틱한 멜로디로 전하는 삶의 노하우",
    "images/cover-12.jpg"
  ],
  [
    "MP3",
    "LUCY",
    "밴드",
    "플룻과 밴드 사운드로 듣는 아련하고 부드러운 어린 시절 이야기",
    "images/cover-12.jpg"
  ],
  [
    "난로",
    "LUCY",
    "밴드",
    "혹독한 추위도 결국 따뜻한 불씨 앞에서는 사라질 테니까",
    "images/cover-20.jpg"
  ],
  [
    "궤도",
    "ONEWE",
    "밴드",
    "어쿠스틱 기타로 시작과 끝을 장식하는 우리의 궤도 이야기",
    "images/cover-11.jpg"
  ]
];
// 직접 선택한 앨범 커버를 표시합니다.
function loadCover(song, box) {
  let image = document.createElement('img');
  image.src = song[4];
  image.alt = song[0] + ' 앨범 커버';
  image.onerror = function() { box.textContent = '♫'; };
  box.replaceChildren(image);
}
// 무작위로 노래 한 곡을 선택합니다.
function recommend(mood) {
  let choices = songs;
  if (mood === '기분 전환') choices = songs.filter(s => s[2] === '케이팝' || s[2] === '밴드');
  if (mood === '조용한 밤') choices = songs.filter(s => s[2] === '인디');
  if (mood === '위로') choices = songs.filter(s => s[2] === '발라드');
  let song = choices[Math.floor(Math.random() * choices.length)];
  document.getElementById('result').textContent = song[0] + ' - ' + song[1];
  document.getElementById('description').textContent = song[3];
  loadCover(song, document.getElementById('recommendCover'));
  document.getElementById('recommendLink').href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(song[1]+' '+song[0]);
}
// 선택한 가수와 장르에 맞는 노래만 보여줍니다.
function showSongs() {
  let artist = document.getElementById('artist').value;
  let genre = document.getElementById('genre').value;
  let list = document.getElementById('songs');
  list.innerHTML = '';
  for (let song of songs) {
    if ((artist === '전체' || artist === song[1]) && (genre === '전체' || genre === song[2])) {
      let row = document.createElement('div');
      row.className = 'song';
      let cover = document.createElement('div');
      cover.className = 'cover';
      cover.textContent = '♫';
      loadCover(song, cover);
      let info = document.createElement('div');
      info.className = 'songinfo';
      let title = document.createElement('strong');
      title.textContent = song[0];
      let meta = document.createElement('small');
      meta.textContent = song[1] + ' · ' + song[2];
      let note = document.createElement('p');
      note.textContent = song[3];
      info.append(title, meta, note);
      let link = document.createElement('a');
      link.textContent = '듣기';
      link.href = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(song[1] + ' ' + song[0]);
      link.target = '_blank';
      link.rel = 'noopener';
      row.append(cover, info, link);
      list.appendChild(row);
    }
  }
  if (!list.children.length) list.textContent = '해당하는 노래가 없습니다.';
}
if (document.getElementById('songs')) showSongs();
if (document.getElementById('result')) recommend();
// 음악 취향 페이지의 앨범 사진을 표시합니다.
if (document.getElementById('tasteArt')) {
  for (let title of ['FOCUS', '404 (New Era)', '인투로', '개화']) {
    let song = songs.find(s => s[0].toLowerCase() === title.toLowerCase());
    if (song) {
      let cover = document.createElement('div');
      cover.className = 'cover';
      loadCover(song, cover);
      document.getElementById('tasteArt').appendChild(cover);
    }
  }
  let focus = songs.find(s => s[0].toLowerCase() === 'focus');
  if (focus) loadCover(focus, document.getElementById('focusArt'));
}
