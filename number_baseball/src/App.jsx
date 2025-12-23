import { useState } from "react";

function App() {
  const [answer, setAnswer] = useState(generateAnswer());
  const [input, setInput] = useState("");
  const [result, setResult] = useState([]);
  const [tryCount, setTryCount] = useState(0);

  function handleSubmit(e) {
    e.preventDefault();

    if (input.length !== 3) {
      alert("3자리 숫자를 입력하세요");
      return;
    }

    const guess = input.split("").map(Number);
    const { strike, ball } = checkResult(answer, guess);

    const newResult = `${input} → ${strike}S ${ball}B`;
    setResult([...result, newResult]);
    setTryCount(tryCount + 1);

    if (strike === 3) {
      alert("🎉 정답입니다!");
      setAnswer(generateAnswer());
      setResult([]);
      setTryCount(0);
    }

    setInput("");
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>⚾ 숫자야구 게임</h1>
      <p>시도 횟수: {tryCount}</p>

      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          maxLength={3}
        />
        <button>입력</button>
      </form>

      <ul>
        {result.map((r, idx) => (
          <li key={idx}>{r}</li>
        ))}
      </ul>
    </div>
  );
}

function generateAnswer() {
  const numbers = [];
  while (numbers.length < 3) {
    const num = Math.floor(Math.random() * 9) + 1;
    if (!numbers.includes(num)) numbers.push(num);
  }
  return numbers;
}

function checkResult(answer, guess) {
  let strike = 0;
  let ball = 0;

  guess.forEach((num, idx) => {
    if (num === answer[idx]) strike++;
    else if (answer.includes(num)) ball++;
  });

  return { strike, ball };
}

export default App;
