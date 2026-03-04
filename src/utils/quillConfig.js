import Quill from "quill";

const Size = Quill.import("attributors/style/size");
Size.whitelist = [
  "8px",
  "9px",
  "10px",
  "11px",
  "12px",
  "14px",
  "16px",
  "18px",
  "20px",
  "22px",
  "24px",
  "26px",
  "28px",
  "36px",
  "48px",
  "72px",
];
Quill.register(Size, true);

const Font = Quill.import("formats/font");
Font.whitelist = [
  "arial",
  "times-new-roman",
  "courier-new",
  "georgia",
  "tahoma",
  "verdana",
];
Quill.register(Font, true);

const BlockEmbed = Quill.import("blots/block/embed");

class DividerBlot extends BlockEmbed {
  static create() {
    const node = super.create();
    node.setAttribute("contenteditable", "false");
    node.innerHTML = `
      <div class="page-break-line"></div>
      <span class="page-break-label">Page Break</span>
      <div class="page-break-line"></div>
    `;
    return node;
  }
  static value() {
    return true;
  }
}
DividerBlot.blotName = "divider";
DividerBlot.tagName = "div";
DividerBlot.className = "page-break";
Quill.register("formats/divider", DividerBlot, true);

class TableBlot extends BlockEmbed {
  static create(value) {
    const node = super.create();
    node.setAttribute("contenteditable", "false");
    node.className = "ql-custom-table";
    const { rows = 3, cols = 3 } = value || {};
    let html = '<table style="border-collapse: collapse; width: 100%;">';
    for (let r = 0; r < rows; r++) {
      html += "<tr>";
      for (let c = 0; c < cols; c++) {
        const cellStyle = `border: 1px solid #d1d5db; padding: 8px 12px; min-width: 60px;${r === 0 ? " background-color: #f9fafb; font-weight: 600;" : ""}`;
        html += `<td style="${cellStyle}" contenteditable="true">&nbsp;</td>`;
      }
      html += "</tr>";
    }
    html += "</table>";
    node.innerHTML = html;
    return node;
  }
  static value(node) {
    const table = node.querySelector("table");
    if (table) {
      const rows = table.querySelectorAll("tr").length;
      const cols =
        table.querySelector("tr")?.querySelectorAll("td").length || 0;
      return { rows, cols };
    }
    return { rows: 3, cols: 3 };
  }
}
TableBlot.blotName = "customTable";
TableBlot.tagName = "div";
TableBlot.className = "ql-custom-table";
Quill.register("formats/customTable", TableBlot, true);

class ShapeBlot extends BlockEmbed {
  static create(value) {
    const node = super.create();
    node.setAttribute("contenteditable", "false");
    node.className = "ql-custom-shape";
    node.style.cssText = "display: inline-block; margin: 8px; cursor: pointer;";
    const { svg = "", id = "" } = value || {};
    node.setAttribute("data-shape-id", id);
    node.innerHTML = `<svg width="120" height="80" viewBox="0 0 24 24" style="display: block;">${svg}</svg>`;
    return node;
  }
  static value(node) {
    return {
      id: node.getAttribute("data-shape-id") || "",
      svg: node.querySelector("svg")?.innerHTML || "",
    };
  }
}
ShapeBlot.blotName = "customShape";
ShapeBlot.tagName = "span";
ShapeBlot.className = "ql-custom-shape";
Quill.register("formats/customShape", ShapeBlot, true);

class ChartBlot extends BlockEmbed {
  static create(value) {
    const node = super.create();
    node.setAttribute("contenteditable", "false");
    node.className = "ql-custom-chart";
    node.style.cssText =
      "display: block; margin: 16px auto; text-align: center;";
    const { id = "", svgContent = "" } = value || {};
    node.setAttribute("data-chart-id", id);
    node.innerHTML = svgContent;
    return node;
  }
  static value(node) {
    return {
      id: node.getAttribute("data-chart-id") || "",
      svgContent: node.innerHTML || "",
    };
  }
}
ChartBlot.blotName = "customChart";
ChartBlot.tagName = "div";
ChartBlot.className = "ql-custom-chart";
Quill.register("formats/customChart", ChartBlot, true);

const Parchment = Quill.import("parchment");
const LineHeightStyle = new Parchment.StyleAttributor(
  "lineHeight",
  "line-height",
  {
    scope: Parchment.Scope.BLOCK,
    whitelist: ["1", "1.15", "1.5", "2", "2.5", "3"],
  },
);
Quill.register(LineHeightStyle, true);

export default Quill;
