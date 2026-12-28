import type { IconName } from "@arshad/ui/components/icon";

export type Option = { name: string } & (
  | { icon: IconName; className?: string }
  | { image: string }
);

export const FIELD_NAMES = ["status", "priority", "assignee", "project"] as const;

export type FieldName = (typeof FIELD_NAMES)[number];

type Field = {
  label: string;
  icon: IconName;
  options: Option[];
};

export type Draft = Record<FieldName, Option> & {
  id?: string;
  title: string;
  due?: string;
};

export type Issue = Draft & { id: string };

export type View = {
  name: string;
  icon: IconName;
  options: Option[];
};

const inProgress: Option = {
  name: "In progress",
  icon: "CircleHalf",
  className: "text-warning-600 dark:text-warning-400",
};
const toDo: Option = { name: "To do", icon: "Circle" };
export const done: Option = {
  name: "Done",
  icon: "CircleCheck",
  className: "text-success-600 dark:text-success-400",
};

const high: Option = { name: "High", icon: "SignalHigh" };
const medium: Option = { name: "Medium", icon: "SignalMedium" };
const low: Option = { name: "Low", icon: "SignalLow" };

export const lara: Option = { name: "Lara Tucci", image: "/avatars/lara.webp" };
const devon: Option = { name: "Devon Lane", image: "/avatars/devon.webp" };
const noah: Option = { name: "Noah Pierre", image: "/avatars/noah.webp" };

const website: Option = { name: "Website", icon: "Folder" };
const mobileApp: Option = { name: "Mobile app", icon: "Folder" };
const billing: Option = { name: "Billing", icon: "Folder" };

export const FIELDS: Record<FieldName, Field> = {
  status: { label: "Status", icon: "CircleHalf", options: [inProgress, toDo, done] },
  priority: { label: "Priority", icon: "SignalHigh", options: [high, medium, low] },
  assignee: { label: "Assignee", icon: "User", options: [lara, devon, noah] },
  project: { label: "Project", icon: "Folder", options: [website, mobileApp, billing] },
};

export const allIssues: View = { name: "All issues", icon: "Copy", options: [] };

export const views: View[] = [allIssues, { name: "My issues", icon: "User", options: [lara] }];

export const projectViews: View[] = FIELDS.project.options.map((option) => ({
  name: option.name,
  icon: "Folder",
  options: [option],
}));

export const initialIssues: Issue[] = [
  {
    id: "onboarding",
    title: "Rework onboarding",
    status: inProgress,
    priority: high,
    assignee: lara,
    project: website,
    due: "Jan 8",
  },
  {
    id: "drafts",
    title: "Sync drafts between devices",
    status: inProgress,
    priority: high,
    assignee: noah,
    project: mobileApp,
    due: "Jan 9",
  },
  {
    id: "tax",
    title: "Show tax on every invoice",
    status: inProgress,
    priority: medium,
    assignee: devon,
    project: billing,
    due: "Jan 12",
  },
  {
    id: "passkeys",
    title: "Add passkeys to sign in",
    status: toDo,
    priority: high,
    assignee: devon,
    project: website,
    due: "Jan 14",
  },
  {
    id: "pause",
    title: "Pause a subscription",
    status: toDo,
    priority: medium,
    assignee: lara,
    project: billing,
    due: "Jan 16",
  },
  {
    id: "offline",
    title: "Open saved pages offline",
    status: toDo,
    priority: medium,
    assignee: noah,
    project: mobileApp,
    due: "Jan 21",
  },
  {
    id: "pricing",
    title: "Shorten the pricing page",
    status: toDo,
    priority: low,
    assignee: lara,
    project: website,
    due: "Jan 23",
  },
  {
    id: "invites",
    title: "Invite people with a link",
    status: toDo,
    priority: medium,
    assignee: devon,
    project: mobileApp,
    due: "Jan 26",
  },
  {
    id: "undo",
    title: "Undo sending an invoice",
    status: toDo,
    priority: low,
    assignee: noah,
    project: billing,
    due: "Jan 28",
  },
  {
    id: "search",
    title: "Speed up search results",
    status: done,
    priority: high,
    assignee: noah,
    project: website,
    due: "Dec 19",
  },
  {
    id: "receipts",
    title: "Send receipts by email",
    status: done,
    priority: low,
    assignee: devon,
    project: billing,
    due: "Dec 17",
  },
  {
    id: "emails",
    title: "Dark mode for emails",
    status: done,
    priority: medium,
    assignee: lara,
    project: website,
    due: "Dec 16",
  },
];

export function matchesOptions(issue: Draft, options: Option[]) {
  return FIELD_NAMES.every((field) => {
    const chosen = options.filter((option) => FIELDS[field].options.includes(option));
    return chosen.length === 0 || chosen.includes(issue[field]);
  });
}

export function createDraft({ options }: View): Draft {
  return {
    title: "",
    status: toDo,
    priority: medium,
    assignee: lara,
    project: options.find((option) => FIELDS.project.options.includes(option)) ?? website,
  };
}
