export type Block =
  | { kind: "p"; text: string }
  | { kind: "h"; text: string }
  | { kind: "ul"; items: string[] }
  | { kind: "note"; tone: "tip" | "warn"; text: string }
  | { kind: "cmds"; items: { cmd: string; desc: string }[] }
  | { kind: "kv"; rows: { k: string; v: string }[] }
  | { kind: "pre"; text: string }
  | { kind: "ext"; label: string; href: string };

export type PageGroup = "manual" | "sistema" | "distros";

export type ManualPage = {
  id: string;
  title: string;
  name: string;
  section: string;
  group: PageGroup;
  blurb: string;
  related: string[];
  blocks: Block[];
};
