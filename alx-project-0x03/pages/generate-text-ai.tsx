import { useState } from "react";
import Button from "@/components/common/Button";

export default function GenerateTextAi() {
  const [prompt, setPrompt] = useState("");
  const [submitted, setSubmitted] = useState("");

  return (
    <div className="min-h-[70vh] px-4 py-16 bg-gray-100 flex flex-col items-center text-center">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">Generate Text</h1>
      <p className="text-lg text-gray-600 mb-8 max-w-xl">Describe what you want written, for example a product description or a short poem.</p>
      <form
        className="w-full max-w-xl flex flex-col gap-4"
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(prompt.trim());
        }}
      >
        <label htmlFor="prompt" className="sr-only">Prompt</label>
        <textarea id="prompt" rows={5} value={prompt} onChange={(e) => setPrompt(e.target.value)} className="w-full rounded-lg border border-gray-300 p-3" placeholder="Type your prompt…" required />
        <div>
          <Button buttonLabel="Generate" buttonBackgroundColor="blue" />
        </div>
      </form>
      {submitted && (
        <p className="mt-8 max-w-xl rounded-lg bg-white p-4 text-gray-700 shadow">
          Your prompt &ldquo;{submitted}&rdquo; is ready. Connecting an AI API is the next step in this project, so no output is generated yet.
        </p>
      )}
    </div>
  );
}
