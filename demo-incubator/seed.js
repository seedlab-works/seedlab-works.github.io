const stages = [...document.querySelectorAll(".stage")];
const prompt = document.querySelector("[data-prompt]");
const result = document.querySelector("[data-result]");
const button = document.querySelector("[data-grow]");
let step = 0;

try {
  const response = await fetch("seed-data.json");
  const data = await response.json();
  prompt.textContent = data.prompt;
  document.body.dataset.ready = "true";
} catch {
  prompt.textContent = "给一个小想法，安排一个今天能完成的动作。";
  document.body.dataset.ready = "fallback";
}

button.addEventListener("click", () => {
  step = Math.min(stages.length - 1, step + 1);
  stages.forEach((stage, index) => stage.classList.toggle("active", index <= step));
  result.textContent = [
    "种子已记下，今天先写一句目标。",
    "已经破土，做出第一个可点击的版本。",
    "开花了，把链接发给一个真实的人试用。"
  ][step];
  if (step === stages.length - 1) button.textContent = "已经开花";
});
