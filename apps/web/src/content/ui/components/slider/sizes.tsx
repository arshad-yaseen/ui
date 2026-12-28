import { Slider } from "@arshad/ui/components/slider";

const variants = ["line", "fill"] as const;
const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="grid w-full max-w-md gap-x-10 gap-y-6 sm:grid-cols-2">
      {variants.map((variant) => (
        <div key={variant} className="flex flex-col gap-4 pointer-coarse:gap-6">
          {sizes.map((size) => (
            <Slider.Root key={size} variant={variant} size={size} defaultValue={60}>
              <Slider.Control>
                <Slider.Track>
                  <Slider.Indicator />
                  <Slider.Thumb aria-label={`${variant} ${size}`} />
                </Slider.Track>
              </Slider.Control>
            </Slider.Root>
          ))}
        </div>
      ))}
    </div>
  );
}
