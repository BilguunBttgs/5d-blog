"use client";

import { MyCard } from "@/components/Card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const [step, setStep] = useState(1);

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  return (
    <div>
      {step === 1 && <MyCard />}
      {step === 2 && <div>2 step</div>}
      {step === 3 && <div>3 step</div>}
      <Button onClick={handleNext}>Next</Button>
    </div>
  );
}
