/**
 * 선물 데이터 정의
 * 각 선물별로 카테고리, 이름, 설명, 이미지, 스탯 정보를 담고 있음.
 */
const presents = {
  1: {
    category: "DRINKING",
    name: "Soju",
    description: "Strong Alcohol hello and SSa Yo Na Ra kyoto friends 笑笑",
    image: "images/soohu.jpeg", // 실제 이미지 있는지 확인
    stats: [
      { name: "Fruits", value: 65 },
      { name: "Alchol", value: 25 },
      { name: "Spicy", value: 30 },
    ],
  },
  2: {
    category: "Harrypoter",
    name: "Magician Clothes",
    description: "To celebrate Christmas, Let's take a picture with clothes",
    image: "images/mag.jpeg", // 실제 이미지 있는지 확인
    stats: [
      { name: "Charisma", value: 95 },
      { name: "Strength", value: 99 },
      { name: "Magic", value: 0 },
    ],
  },
  3: {
    category: "South Island Chocolate",
    name: "Jeju orange Chocolate",
    description: "made with Special fruits and South Korea Hot item",
    image: "images/choco.jpeg", // 실제 이미지 있는지 확인
    stats: [
      { name: "Calories", value: 89 },
      { name: "Sweet", value: 90 },
      { name: "Hidden", value: 90 },
    ],
  },
  4: {
    category: "item",
    name: "Fruit Candy",
    description: "Assorted Fruit Candy",
    image: "images/jae.jpeg",
    stats: [
      { name: "Sweet", value: 90 },
      { name: "Sour", value: 85 },
      { name: "Flavor", value: 95 },
    ],
  },
  5: {
    category: "SNACK",
    name: "Potato Chips",
    description: "Premium Potato Chips",
    image: "https://example.com/chips.jpg",
    stats: [
      { name: "Crispy", value: 97 },
      { name: "Salty", value: 88 },
      { name: "Flavor", value: 93 },
    ],
  },
  6: {
    category: "CHOCOLATE",
    name: "Dark Chocolate",
    description: "Premium Dark Chocolate",
    image: "https://example.com/chocolate.jpg",
    stats: [
      { name: "Cocoa", value: 95 },
      { name: "Sweet", value: 82 },
      { name: "Texture", value: 91 },
    ],
  },
};

// DOM 요소 참조: HTML 내 ID를 가진 요소를 자바스크립트 변수에 담음.
const mainPage = document.getElementById("mainPage");
const animationPage = document.getElementById("animationPage");
const flag = document.getElementById("flag");
const revealText = document.getElementById("revealText");
const productCard = document.getElementById("productCard");
const backButton = document.getElementById("backButton");

/**
 * 선물 카드 클릭 시 애니메이션을 시작하는 함수
 * @param {number} presentId - 클릭한 선물 카드의 ID
 */
function startAnimation(presentId) {
  // 선택된 선물 데이터 가져오기
  const present = presents[presentId];

  // 메인 페이지 숨기기, 애니메이션 페이지 보이기
  mainPage.style.display = "none";
  animationPage.style.display = "block";

  // 조금 기다린 뒤(0.5초 후) 국기 표시 시작
  setTimeout(() => {
    flag.style.display = "block";
  }, 500);

  // 국기 표시 후(2초 후) 국기 제거, 카테고리 텍스트 표시
  setTimeout(() => {
    flag.style.display = "none";
    revealText.textContent = present.category;
    revealText.style.display = "block";
  }, 2000);

  // 카테고리 텍스트 표시 후(1.5초 후) 텍스트 제거, 상품 카드 표시
  setTimeout(() => {
    revealText.style.display = "none";
    productCard.style.display = "block";
    backButton.style.display = "block";

    // 상품 카드 HTML 생성 후 삽입
    productCard.innerHTML = generateProductCardHTML(present);
  }, 3500);
}

/**
 * 선택된 선물 데이터로부터 상품 카드의 HTML을 생성하는 함수
 * @param {Object} present - 선물 데이터 객체
 * @returns {string} 완성된 HTML 문자열
 */
function generateProductCardHTML(present) {
  return `
        <div style="text-align: center; padding: 10px;">
            <!-- 카테고리 섹션 -->
            <div style="margin-bottom: 30px; position: relative;">
                <span style="font-size: 18px; font-weight: 600; color: rgba(255,255,255,0.9); 
                       letter-spacing: 2px; text-transform: uppercase;">
                    ${present.category}
                </span>
                <div style="width: 40px; height: 2px; background: rgba(255,255,255,0.3); 
                      margin: 10px auto;"></div>
            </div>
            
            <!-- 이미지 섹션: 상품 이미지 표시 -->
            <div style="width: 140px; height: 140px; margin: 0 auto 30px; position: relative;">
                <!-- 이미지 뒤 배경 레이어 -->
                <div style="position: absolute; width: 100%; height: 100%; 
                      background: rgba(255,255,255,0.1); border-radius: 20px; 
                      transform: rotate(5deg);"></div>
                <!-- 실제 이미지 컨테이너 -->
                <div style="position: relative; width: 100%; height: 100%; 
                      background: rgba(255,255,255,0.95); border-radius: 20px; 
                      overflow: hidden; box-shadow: 0 10px 20px rgba(0,0,0,0.1);">
                    <img src="${present.image}" alt="${present.name}" 
                         style="width: 100%; height: 100%; object-fit: cover;">
                </div>
            </div>

            <!-- 상품 이름, 설명 표시 -->
            <h2 style="font-size: 28px; font-weight: 700; margin-bottom: 8px; 
               color: rgba(255,255,255,0.95); letter-spacing: 0.5px;">
                ${present.name}
            </h2>
            <p style="color: rgba(255,255,255,0.8); margin-bottom: 30px; 
              font-size: 15px; letter-spacing: 1px;">
                ${present.description}
            </p>
            
            <!-- 스탯 그리드: 선물의 특성 수치 표시 -->
            <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; 
                background: rgba(255,255,255,0.1); padding: 20px; border-radius: 15px;">
                ${present.stats
                  .map(
                    (stat) => `
                    <div>
                        <div style="font-size: 13px; color: rgba(255,255,255,0.7); 
                           margin-bottom: 5px; letter-spacing: 1px;">
                            ${stat.name}
                        </div>
                        <div style="font-size: 24px; font-weight: 700; 
                           color: rgba(255,255,255,0.95);">
                            ${stat.value}
                        </div>
                    </div>
                `
                  )
                  .join("")}
            </div>
        </div>
    `;
}

/**
 * 뒤로 가기 함수
 * 애니메이션 페이지에서 메인 페이지로 돌아가고, 모든 상태를 초기화
 */
function goBack() {
  // 애니메이션 페이지 숨기기
  animationPage.style.display = "none";
  backButton.style.display = "none";

  // 메인 페이지 다시 보이기
  mainPage.style.display = "block";

  // 국기, 텍스트, 상품 카드 모두 숨김 처리
  flag.style.display = "none";
  revealText.style.display = "none";
  productCard.style.display = "none";
}
