// サーバーからデータを取得する関数を作成してください

export async function setupFlashcards() {

  // 古いフラッシュカードを削除
  const flashcardListArea = document.getElementById("flashcards-list");
  if(flashcardListArea) flashcardListArea.innerHTML = "";

  // フラッシュカードを取得
  const wordList = await fetchFlashcards();

  // 表示用のHTMLを生成 & 表示する
  await renderFlashcards(wordList);

  // 目ボタンが押されたらカードの表示が切り替わる処理
  document.querySelector("#flashcards-list").addEventListener("click", (event) => {
    const targetButton = event.target.closest("button.flashcard-meaning");
    const targetButtonId = targetButton.dataset.toggle;
    if(!targetButtonId) return;
    toggleMeaning(targetButtonId);
  });
}


async function fetchFlashcards() {
  try {
    const response = await fetch("/api/flashcards");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json(); 
    return data;

  } catch (error) {
    console.error(error);
    return [];
  }
}



async function renderFlashcards(wordList) {
  
    wordList.forEach(item => {
      
      const flashCard = `
        <div class="flashcard">
          <div class="flashcard-content">
            <p class="flashcard-title">${item.word}</p>
            <div class="flashcard-icons">
              <button class="flashcard-meaning" data-toggle="${item.id}">
                <span class="ri-eye-line"></span>
              </button>
            </div>
          </div>
          <div class="hidden" data-meaning="${item.id}">
            <p>${item.meaning}</p>
          </div>
        </div>
      `;

      document.getElementById("flashcards-list").innerHTML += flashCard;
    });
}


function toggleMeaning(targetButtonId){
  
  const meaning = document.querySelector(`[data-meaning="${targetButtonId}"]`);
  meaning.classList.toggle("hidden");
}