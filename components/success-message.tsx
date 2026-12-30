"use client";

import { CheckCircle } from "lucide-react";

interface SuccessMessageProps {
  title: string;
  message: string;
  buttonText: string;
  onContinue: () => void;
}

export default function SuccessMessage({
  title,
  message,
  buttonText,
  onContinue,
}: SuccessMessageProps) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#041128]/85 p-4">
      <div
        aria-labelledby="success-title"
        aria-modal="true"
        className="w-full max-w-lg rounded-2xl bg-white p-8 text-center shadow-2xl sm:p-10"
        role="dialog"
      >
        <div className="mb-6 flex justify-center">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-green-100">
            <CheckCircle className="h-12 w-12 text-green-600" />
          </div>
        </div>

        <h2 id="success-title" className="mb-4 text-3xl font-semibold text-[#00418d]">
          {title}
        </h2>
        <p className="mx-auto mb-8 max-w-md text-gray-600">{message}</p>

        <button
          onClick={onContinue}
          className="rounded-md bg-[#00418d] px-10 py-3 font-medium text-white transition-colors hover:bg-[#042578] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00418d]"
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
}
