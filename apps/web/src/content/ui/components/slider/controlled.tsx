"use client";

import { useState } from "react";
import { Button } from "@arshad/ui/components/button";
import { Slider } from "@arshad/ui/components/slider";

const INITIAL_VALUE = 50;

export function Controlled() {
  const [value, setValue] = useState(INITIAL_VALUE);

  return (
    <div className="flex w-64 flex-col items-start gap-4">
      <Slider.Root variant="fill" value={value} onValueChange={setValue}>
        <Slider.Label>Opacity</Slider.Label>
        <Slider.Value />
        <Slider.Control>
          <Slider.Track>
            <Slider.Indicator />
            <Slider.Thumb />
          </Slider.Track>
        </Slider.Control>
      </Slider.Root>
      <Button variant="outline" onClick={() => setValue(INITIAL_VALUE)}>
        Reset
      </Button>
    </div>
  );
}
