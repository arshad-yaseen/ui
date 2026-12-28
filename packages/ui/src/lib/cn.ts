import { createCn } from "cn/config";

export const cn = createCn({
  extend: {
    theme: {
      shadow: ["control", "popup"],
    },
    classGroups: {
      "border-w": ["border-hairline"],
      "border-w-x": ["border-x-hairline"],
      "border-w-y": ["border-y-hairline"],
      "border-w-s": ["border-s-hairline"],
      "border-w-e": ["border-e-hairline"],
      "border-w-t": ["border-t-hairline"],
      "border-w-r": ["border-r-hairline"],
      "border-w-b": ["border-b-hairline"],
      "border-w-l": ["border-l-hairline"],
    },
  },
});
