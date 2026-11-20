import { useState } from "react";
import Button from "@/components/common/Button";

export default function CounterApp() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-[70vh] px-4 py-16 bg-gradient-to-r from-blue-500 to-purple-600 flex flex-col justify-center items-center text-white text-center">
      <h1 className="text-5xl font-bold mb-6">🤖 Fun Counter App</h1>
      <p className="text-lg font-medium mb-4">
        Current count: <span className="text-3xl font-bold">{count}</span>
      </p>
      <p className="text-lg italic mb-8 min-h-7">
        {count === 0 ? "🙈 No clicks yet! Go ahead, make a move!" : count % 10 === 0 ? "🎯 Wow, you're on fire!" : "Keep clicking! 🚀"}
      </p>
      <div className="flex gap-4">
        <Button action={() => setCount(count + 1)} buttonLabel="Increment 🚀" buttonBackgroundColor="green" />
        <Button action={() => count > 0 && setCount(count - 1)} buttonLabel="Decrement 👎" buttonBackgroundColor="red" />
        <Button action={() => setCount(0)} buttonLabel="Reset" buttonBackgroundColor="orange" />
      </div>
    </div>
  );
}
