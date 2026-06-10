// 코드의 가장 처음에 추가
document.addEventListener('DOMContentLoaded', () => {

    // 요소 선택
const todoInput = document.getElementById("todoInput");
const addButton = document.querySelector(".btn-add");
const todoList = document.querySelector(".todo-list");

// 할 일 추가 함수
function addTodo() {
  const text = todoInput.value.trim();
  if (text === "") return; // 빈 값일 경우 추가 안 함

  // 1. 리스트 아이템 생성
  const li = document.createElement("li");
  li.style.display = "flex";
  li.style.justifyContent = "space-between";
  li.style.marginBottom = "10px";
  li.style.color = "#f8fafc";

  // 2. 텍스트 노드와 삭제 버튼 생성
  li.innerHTML = `
        <span>${text}</span>
        <button class="btn-delete" style="background:#e11d48; margin-left:10px;">X</button>
    `;

  // 3. 삭제 버튼 클릭 이벤트
  li.querySelector(".btn-delete").addEventListener("click", function () {
    li.remove();
  });

  // 4. 목록에 추가 및 입력창 초기화
  todoList.appendChild(li);
  todoInput.value = "";
}

// '등록' 버튼 클릭 시
addButton.addEventListener("click", addTodo);

// '엔터' 키 입력 시
todoInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

// 타이머 관련 변수
let timeLeft = 1500; // 25분 (초 단위)
let timerId = null;
const timerDisplay = document.querySelector(".timer-display");
const btnStart = document.querySelector(".btn-start");
const btnStop = document.querySelector(".btn-stop");

// 시간 형식을 MM:SS로 변환하는 함수
function formatTime(seconds) {
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;
  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

// 타이머 시작 함수
function startTimer() {
  if (timerId !== null) return; // 이미 작동 중이면 중복 실행 방지

  timerId = setInterval(() => {
    timeLeft--;
    timerDisplay.innerText = formatTime(timeLeft);

    if (timeLeft <= 0) {
      clearInterval(timerId);
      timerId = null;
      alert("집중 시간이 끝났습니다! 휴식을 취하세요.");
      timeLeft = 1500; // 시간 초기화
      timerDisplay.innerText = "25:00";
    }
  }, 1000);
}

// 타이머 정지 함수
function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 버튼 이벤트 연결
btnStart.addEventListener("click", startTimer);
btnStop.addEventListener("click", stopTimer);

}); // 코드의 가장 마지막에 추가