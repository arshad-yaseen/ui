import { Select } from "@arshad/ui/components/select";

const orders = [
  { label: "Newest first", value: "newest" },
  { label: "Oldest first", value: "oldest" },
  { label: "By name", value: "name" },
];

const sizes = ["sm", "md", "lg"] as const;

export function Sizes() {
  return (
    <div className="flex flex-wrap items-center gap-3 pointer-coarse:gap-y-6">
      {sizes.map((size) => (
        <Select.Root key={size} items={orders} defaultValue="newest">
          <Select.Trigger aria-label={`Sort, ${size}`} size={size}>
            <Select.Value />
            <Select.Icon />
          </Select.Trigger>
          <Select.Portal>
            <Select.Positioner>
              <Select.Popup>
                <Select.List>
                  {orders.map((order) => (
                    <Select.Item key={order.value} value={order.value}>
                      <Select.ItemIndicator />
                      <Select.ItemText>{order.label}</Select.ItemText>
                    </Select.Item>
                  ))}
                </Select.List>
              </Select.Popup>
            </Select.Positioner>
          </Select.Portal>
        </Select.Root>
      ))}
    </div>
  );
}
