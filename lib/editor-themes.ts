/** Colours copied from the published theme files in dark-magic-themes 0.5.0. */
export type EditorTheme = {
  id: string;
  name: string;
  background: string;
  foreground: string;
  gutter: string;
  keyword: string;
  text: string;
  call: string;
  number: string;
  comment: string;
  variable: string;
  type: string;
};

export const EDITOR_THEMES: EditorTheme[] = [
  { id: "dark-magic", name: "Dark Magic", background: "#0f0f17", foreground: "#bbccee", gutter: "#424260", keyword: "#cfa3f5", text: "#db6797", call: "#6bc7f5", number: "#b4f09e", comment: "#bbccee77", variable: "#66eeaadd", type: "#c7c56c" },
  { id: "night", name: "Night", background: "#111111", foreground: "#cccccc", gutter: "#585858", keyword: "#cfa3f5", text: "#db6797", call: "#6bc7f5", number: "#b4f09e", comment: "#cccccc52", variable: "#66eeaadd", type: "#c7c56c" },
  { id: "midnight", name: "Midnight", background: "#08080e", foreground: "#a8b8d8", gutter: "#353548", keyword: "#b08ad8", text: "#bb5882", call: "#58aacf", number: "#96c888", comment: "#a8b8d866", variable: "#52c992dd", type: "#a8a65c" },
  { id: "oled", name: "OLED", background: "#000000", foreground: "#bbccee", gutter: "#424260", keyword: "#cfa3f5", text: "#db6797", call: "#6bc7f5", number: "#b4f09e", comment: "#bbccee77", variable: "#66eeaadd", type: "#c7c56c" },
  { id: "tokyo", name: "Tokyo", background: "#16161e", foreground: "#787c99", gutter: "#404362", keyword: "#00bad9", text: "#f7768e", call: "#bb9af7", number: "#9dcc63", comment: "#5b5f71", variable: "#00ffab", type: "#ff9e64" },
  { id: "nord", name: "Nord", background: "#2e3440", foreground: "#d8dee9", gutter: "#5d7870", keyword: "#88c0d0", text: "#5e81ac", call: "#b48ead", number: "#ebcb8b", comment: "#6c7081", variable: "#79cdb2", type: "#d08770" },
  { id: "dracula", name: "Dracula", background: "#282a36", foreground: "#cce3f5", gutter: "#585858", keyword: "#ff80b8", text: "#b083ff", call: "#81fff4", number: "#84ff83", comment: "#ffe6f16e", variable: "#00ffab", type: "#ffff81" },
  { id: "frankenstein", name: "Frankenstein", background: "#0f1715", foreground: "#b6e8cf", gutter: "#585858", keyword: "#cfa3f5", text: "#db6797", call: "#6bc7f5", number: "#b4f09e", comment: "#e5fff252", variable: "#66eeaa", type: "#c7c56c" },
  { id: "light", name: "Light", background: "#eaeaff", foreground: "#3e3f54", gutter: "#3e3f54", keyword: "#1b27db", text: "#ff00fb", call: "#9900ff", number: "#ff006c", comment: "#23262c62", variable: "#27cfa0", type: "#ea750e" },
];
