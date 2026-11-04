// 


'use client';

import { useState } from "react";

interface WrapperProps {
  children: React.ReactNode;
}

interface ErrorSimulatorProps {
  message?: string;
}

const ErrorSimulator = ({
  message = "An error occurred",
}: ErrorSimulatorProps) => {
  const [error, setError] = useState(false);

  if (error) {
    throw new Error(message);
  }

  return (
    <button
      title="Simulate an error"
      className="bg-red-950 text-red-500 rounded p-1 leading-none"
      onClick={() => setError(true)}
    >
      Get Error
    </button>
  );
};

export const ErrorWrapper = ({ children }: WrapperProps) => {
  return (
    <div>
      <ErrorSimulator message="Simulated error in root layout" />
      {children}
    </div>
  );
};
