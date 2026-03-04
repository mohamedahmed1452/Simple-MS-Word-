import React, { useState, useRef, useEffect } from "react";
import {
  FiFile,
  FiImage,
  FiVideo,
  FiLink,
  FiDownload,
  FiSearch,
  FiMousePointer,
  FiChevronUp,
  FiChevronDown,
  FiX,
  FiRefreshCcw,
} from "react-icons/fi";
import {
  FaUndo,
  FaRedo,
  FaCut,
  FaCopy,
  FaPaste,
  FaBold,
  FaItalic,
  FaUnderline,
  FaStrikethrough,
  FaSave,
  FaPrint,
  FaTable,
  FaAlignLeft,
  FaAlignCenter,
  FaAlignRight,
  FaAlignJustify,
  FaListUl,
  FaListOl,
  FaShapes,
  FaChartPie,
  FaHeading,
  FaIndent,
  FaOutdent,
} from "react-icons/fa";
import {
  MdFullscreen,
  MdOutlineFormatColorText,
  MdFormatColorFill,
  MdSpellcheck,
  MdInsertPageBreak,
  MdFormatClear,
  MdFindReplace,
} from "react-icons/md";
import { useNavigate } from "react-router-dom";

const fontSizesList = [
  8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 36, 48, 72,
];

const RibbonButton = ({ icon, label, onClick, big = false, children }) => (
  <button
    type="button"
    onMouseDown={(e) => e.preventDefault()}
    onClick={onClick}
    className={`flex ${big ? "flex-col min-w-[50px] p-2" : "flex-row items-center gap-1 px-2 py-1"} items-center justify-center text-gray-700 hover:bg-gray-200 hover:text-[#2B579A] rounded cursor-pointer transition-all relative group`}
    title={label}
  >
    <div
      className={`pointer-events-none ${big ? "text-2xl mb-1 text-[#2B579A]" : "text-sm"}`}
    >
      {icon}
    </div>
    {big && (
      <span className="pointer-events-none text-[10px] text-center leading-tight">
        {label}
      </span>
    )}
    {children}
  </button>
);

const RibbonGroup = ({ title, children }) => (
  <div className="flex flex-col items-center justify-between border-r border-gray-300 px-3 h-full pb-1">
    <div className="flex gap-2 items-center flex-grow pt-1">{children}</div>
    <span className="text-[10px] text-gray-500">{title}</span>
  </div>
);

const FileMenuItem = ({ icon, label, onClick }) => (
  <div
    onClick={onClick}
    className="flex items-center gap-3 px-6 py-2 hover:bg-gray-100 cursor-pointer text-gray-700"
  >
    <span className="pointer-events-none text-lg">{icon}</span>
    <span className="pointer-events-none text-sm font-medium">{label}</span>
  </div>
);

const TablePicker = ({ onSelect, onClose }) => {
  const [hoveredRows, setHoveredRows] = useState(0);
  const [hoveredCols, setHoveredCols] = useState(0);
  const [hasSelected, setHasSelected] = useState(false);
  const maxRows = 8;
  const maxCols = 10;

  const handleCellClick = (e, row, col) => {
    e.preventDefault();
    e.stopPropagation();
    if (hasSelected) return;
    setHasSelected(true);
    onClose();
    setTimeout(() => onSelect(row, col), 10);
  };

  return (
    <div
      className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 rounded-md p-3 z-[1000]"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-xs text-gray-600 mb-2 text-center">
        {hoveredRows > 0 && hoveredCols > 0
          ? `${hoveredRows} × ${hoveredCols} Table`
          : "Insert Table"}
      </div>
      <div
        className="grid gap-[2px]"
        style={{ gridTemplateColumns: `repeat(${maxCols}, 1fr)` }}
        onMouseLeave={() => {
          setHoveredRows(0);
          setHoveredCols(0);
        }}
      >
        {Array.from({ length: maxRows * maxCols }).map((_, index) => {
          const row = Math.floor(index / maxCols) + 1;
          const col = (index % maxCols) + 1;
          const isHighlighted = row <= hoveredRows && col <= hoveredCols;
          return (
            <div
              key={index}
              className={`w-4 h-4 border cursor-pointer transition-colors ${
                isHighlighted
                  ? "bg-blue-100 border-blue-400"
                  : "bg-white border-gray-300 hover:border-gray-400"
              }`}
              onMouseEnter={() => {
                setHoveredRows(row);
                setHoveredCols(col);
              }}
              onClick={(e) => handleCellClick(e, row, col)}
            />
          );
        })}
      </div>
      <div className="mt-2 pt-2 border-t border-gray-200">
        <button
          type="button"
          className="w-full text-left px-2 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded flex items-center gap-2"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            if (hasSelected) return;
            const rows = prompt("Number of rows:", "3");
            const cols = prompt("Number of columns:", "3");
            if (rows && cols) {
              setHasSelected(true);
              onClose();
              setTimeout(() => onSelect(parseInt(rows), parseInt(cols)), 10);
            }
          }}
        >
          <FaTable className="text-[#2B579A]" /> Insert Table...
        </button>
      </div>
    </div>
  );
};

const ShapesPicker = ({ onSelect, onClose }) => {
  const shapes = [
    {
      id: "rectangle",
      name: "Rectangle",
      category: "Basic",
      svg: '<rect x="2" y="6" width="20" height="12" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "rounded-rect",
      name: "Rounded Rectangle",
      category: "Basic",
      svg: '<rect x="2" y="6" width="20" height="12" rx="3" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "oval",
      name: "Oval",
      category: "Basic",
      svg: '<ellipse cx="12" cy="12" rx="10" ry="6" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "circle",
      name: "Circle",
      category: "Basic",
      svg: '<circle cx="12" cy="12" r="8" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "triangle",
      name: "Triangle",
      category: "Basic",
      svg: '<polygon points="12,4 22,20 2,20" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "diamond",
      name: "Diamond",
      category: "Basic",
      svg: '<polygon points="12,2 22,12 12,22 2,12" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "pentagon",
      name: "Pentagon",
      category: "Basic",
      svg: '<polygon points="12,2 22,9 18,21 6,21 2,9" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "hexagon",
      name: "Hexagon",
      category: "Basic",
      svg: '<polygon points="6,4 18,4 23,12 18,20 6,20 1,12" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "arrow-right",
      name: "Right Arrow",
      category: "Arrows",
      svg: '<polygon points="2,9 16,9 16,5 22,12 16,19 16,15 2,15" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "arrow-left",
      name: "Left Arrow",
      category: "Arrows",
      svg: '<polygon points="22,9 8,9 8,5 2,12 8,19 8,15 22,15" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "arrow-up",
      name: "Up Arrow",
      category: "Arrows",
      svg: '<polygon points="12,2 20,10 16,10 16,22 8,22 8,10 4,10" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "arrow-down",
      name: "Down Arrow",
      category: "Arrows",
      svg: '<polygon points="12,22 20,14 16,14 16,2 8,2 8,14 4,14" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "line",
      name: "Line",
      category: "Lines",
      svg: '<line x1="2" y1="20" x2="22" y2="4" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "line-arrow",
      name: "Arrow Line",
      category: "Lines",
      svg: '<line x1="2" y1="12" x2="18" y2="12" stroke="#2B579A" stroke-width="2"/><polygon points="22,12 16,8 16,16" fill="#2B579A"/>',
    },
    {
      id: "star",
      name: "Star",
      category: "Stars",
      svg: '<polygon points="12,2 15,9 22,9 16,14 18,21 12,17 6,21 8,14 2,9 9,9" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
    {
      id: "heart",
      name: "Heart",
      category: "Stars",
      svg: '<path d="M12,21 C12,21 3,14 3,8 C3,4 6,2 9,2 C10.5,2 12,3 12,5 C12,3 13.5,2 15,2 C18,2 21,4 21,8 C21,14 12,21 12,21 Z" fill="none" stroke="#2B579A" stroke-width="2"/>',
    },
  ];

  const categories = [...new Set(shapes.map((s) => s.category))];

  return (
    <div
      className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 rounded-md p-3 z-[1000] w-72"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-xs text-gray-600 mb-2 font-semibold">
        Insert Shape
      </div>
      {categories.map((category) => (
        <div key={category} className="mb-3">
          <div className="text-[10px] text-gray-500 mb-1">{category}</div>
          <div className="grid grid-cols-6 gap-1">
            {shapes
              .filter((s) => s.category === category)
              .map((shape) => (
                <button
                  key={shape.id}
                  type="button"
                  title={shape.name}
                  className="w-9 h-9 border border-gray-200 rounded hover:bg-blue-50 hover:border-blue-400 flex items-center justify-center transition-colors"
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onSelect(shape);
                    onClose();
                  }}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    dangerouslySetInnerHTML={{ __html: shape.svg }}
                  />
                </button>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
};

const MarginsPicker = ({ onSelect, onClose, currentMargin }) => {
  const marginPresets = [
    {
      id: "normal",
      name: "Normal",
      top: 1,
      bottom: 1,
      left: 1,
      right: 1,
      description: 'Top: 1" Bottom: 1" Left: 1" Right: 1"',
    },
    {
      id: "narrow",
      name: "Narrow",
      top: 0.5,
      bottom: 0.5,
      left: 0.5,
      right: 0.5,
      description: 'Top: 0.5" Bottom: 0.5" Left: 0.5" Right: 0.5"',
    },
    {
      id: "moderate",
      name: "Moderate",
      top: 1,
      bottom: 1,
      left: 0.75,
      right: 0.75,
      description: 'Top: 1" Bottom: 1" Left: 0.75" Right: 0.75"',
    },
    {
      id: "wide",
      name: "Wide",
      top: 1,
      bottom: 1,
      left: 2,
      right: 2,
      description: 'Top: 1" Bottom: 1" Left: 2" Right: 2"',
    },
    {
      id: "mirrored",
      name: "Mirrored",
      top: 1,
      bottom: 1,
      left: 1.25,
      right: 1,
      description: 'Top: 1" Bottom: 1" Inside: 1.25" Outside: 1"',
    },
  ];

  return (
    <div
      className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 rounded-md p-2 z-[1000] w-64"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-xs text-gray-500 px-2 py-1 font-semibold">
        Page Margins
      </div>
      {marginPresets.map((margin) => (
        <button
          key={margin.id}
          type="button"
          className={`w-full text-left px-3 py-2 rounded-md flex items-start gap-3 transition-colors ${
            currentMargin === margin.id
              ? "bg-blue-50 border border-blue-400"
              : "hover:bg-gray-100 border border-transparent"
          }`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect(margin);
            onClose();
          }}
        >
          <div className="w-10 h-12 border border-gray-400 bg-white flex-shrink-0 relative">
            <div
              className="absolute bg-gray-200"
              style={{
                top: `${margin.top * 8}%`,
                bottom: `${margin.bottom * 8}%`,
                left: `${margin.left * 8}%`,
                right: `${margin.right * 8}%`,
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium text-gray-800">
              {margin.name}
            </span>
            <span className="text-[10px] text-gray-500">
              {margin.description}
            </span>
          </div>
        </button>
      ))}
      <div className="border-t border-gray-200 mt-2 pt-2">
        <button
          type="button"
          className="w-full text-left px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-md"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            const top = prompt("Top margin (inches):", "1");
            const bottom = prompt("Bottom margin (inches):", "1");
            const left = prompt("Left margin (inches):", "1");
            const right = prompt("Right margin (inches):", "1");
            if (top && bottom && left && right) {
              onSelect({
                id: "custom",
                name: "Custom",
                top: parseFloat(top),
                bottom: parseFloat(bottom),
                left: parseFloat(left),
                right: parseFloat(right),
              });
              onClose();
            }
          }}
        >
          Custom Margins...
        </button>
      </div>
    </div>
  );
};

const OrientationPicker = ({ onSelect, onClose, currentOrientation }) => {
  const orientations = [
    {
      id: "portrait",
      name: "Portrait",
      icon: (
        <div className="w-8 h-10 border-2 border-gray-400 bg-white flex items-center justify-center">
          <div className="w-5 h-1 bg-gray-300 mb-1"></div>
        </div>
      ),
    },
    {
      id: "landscape",
      name: "Landscape",
      icon: (
        <div className="w-10 h-8 border-2 border-gray-400 bg-white flex items-center justify-center">
          <div className="w-6 h-1 bg-gray-300 mb-1"></div>
        </div>
      ),
    },
  ];

  return (
    <div
      className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 rounded-md p-2 z-[1000] w-48"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-xs text-gray-500 px-2 py-1 font-semibold">
        Orientation
      </div>
      {orientations.map((orientation) => (
        <button
          key={orientation.id}
          type="button"
          className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-3 transition-colors ${
            currentOrientation === orientation.id
              ? "bg-blue-50 border border-blue-400"
              : "hover:bg-gray-100 border border-transparent"
          }`}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onSelect(orientation);
            onClose();
          }}
        >
          {orientation.icon}
          <span className="text-sm font-medium text-gray-800">
            {orientation.name}
          </span>
        </button>
      ))}
    </div>
  );
};

const ChartPicker = ({ onSelect, onClose }) => {
  const chartTypes = [
    {
      id: "bar",
      name: "Bar Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <rect x="4" y="16" width="6" height="12" fill="#2B579A" />
          <rect x="13" y="8" width="6" height="20" fill="#5B9BD5" />
          <rect x="22" y="12" width="6" height="16" fill="#ED7D31" />
        </svg>
      ),
    },
    {
      id: "column",
      name: "Column Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <rect x="4" y="20" width="6" height="8" fill="#2B579A" />
          <rect x="13" y="10" width="6" height="18" fill="#5B9BD5" />
          <rect x="22" y="14" width="6" height="14" fill="#ED7D31" />
        </svg>
      ),
    },
    {
      id: "line",
      name: "Line Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <polyline
            points="4,24 12,14 20,18 28,8"
            fill="none"
            stroke="#2B579A"
            strokeWidth="2"
          />
          <circle cx="4" cy="24" r="2" fill="#2B579A" />
          <circle cx="12" cy="14" r="2" fill="#2B579A" />
          <circle cx="20" cy="18" r="2" fill="#2B579A" />
          <circle cx="28" cy="8" r="2" fill="#2B579A" />
        </svg>
      ),
    },
    {
      id: "pie",
      name: "Pie Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <circle cx="16" cy="16" r="12" fill="#E1E1E1" />
          <path d="M16,16 L16,4 A12,12 0 0,1 26.4,22" fill="#2B579A" />
          <path d="M16,16 L26.4,22 A12,12 0 0,1 5.6,22" fill="#5B9BD5" />
          <path d="M16,16 L5.6,22 A12,12 0 0,1 16,4" fill="#ED7D31" />
        </svg>
      ),
    },
    {
      id: "doughnut",
      name: "Doughnut Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="none"
            stroke="#2B579A"
            strokeWidth="6"
            strokeDasharray="25 75"
            strokeDashoffset="0"
          />
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="none"
            stroke="#5B9BD5"
            strokeWidth="6"
            strokeDasharray="35 65"
            strokeDashoffset="-25"
          />
          <circle
            cx="16"
            cy="16"
            r="12"
            fill="none"
            stroke="#ED7D31"
            strokeWidth="6"
            strokeDasharray="40 60"
            strokeDashoffset="-60"
          />
        </svg>
      ),
    },
    {
      id: "area",
      name: "Area Chart",
      icon: (
        <svg width="32" height="32" viewBox="0 0 32 32">
          <polygon
            points="4,28 4,20 12,14 20,18 28,10 28,28"
            fill="#2B579A"
            opacity="0.5"
          />
          <polyline
            points="4,20 12,14 20,18 28,10"
            fill="none"
            stroke="#2B579A"
            strokeWidth="2"
          />
        </svg>
      ),
    },
  ];

  return (
    <div
      className="absolute top-full left-0 mt-1 bg-white shadow-xl border border-gray-200 rounded-md p-4 z-[1000] w-80"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="text-sm text-gray-700 mb-3 font-semibold">
        Insert Chart
      </div>
      <div className="grid grid-cols-3 gap-3">
        {chartTypes.map((chart) => (
          <button
            key={chart.id}
            type="button"
            className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-colors"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onSelect(chart);
              onClose();
            }}
          >
            {chart.icon}
            <span className="text-[10px] text-gray-600 mt-1">{chart.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

const MenuBar = ({ quill }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("Home");
  const [isFileMenuOpen, setIsFileMenuOpen] = useState(false);
  const [isCaseMenuOpen, setIsCaseMenuOpen] = useState(false);
  const [isTablePickerOpen, setIsTablePickerOpen] = useState(false);
  const [isShapesPickerOpen, setIsShapesPickerOpen] = useState(false);
  const [isChartPickerOpen, setIsChartPickerOpen] = useState(false);
  const [isMarginsPickerOpen, setIsMarginsPickerOpen] = useState(false);
  const [isOrientationPickerOpen, setIsOrientationPickerOpen] = useState(false);
  const [currentMargin, setCurrentMargin] = useState("normal");
  const [currentOrientation, setCurrentOrientation] = useState("portrait");
  const [formats, setFormats] = useState({});

  const [currentRange, setCurrentRange] = useState(null);

  const fileMenuRef = useRef(null);
  const caseMenuRef = useRef(null);
  const tablePickerRef = useRef(null);
  const shapesPickerRef = useRef(null);
  const chartPickerRef = useRef(null);
  const marginsPickerRef = useRef(null);
  const orientationPickerRef = useRef(null);
  const searchInputRef = useRef(null);

  const [showSearchBox, setShowSearchBox] = useState(false);
  const [searchMode, setSearchMode] = useState("find");
  const [searchText, setSearchText] = useState("");
  const [replaceText, setReplaceText] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [currentSearchIndex, setCurrentSearchIndex] = useState(-1);

  useEffect(() => {
    if (showSearchBox && searchInputRef.current)
      setTimeout(() => searchInputRef.current.focus(), 50);
  }, [showSearchBox]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (fileMenuRef.current && !fileMenuRef.current.contains(event.target))
        setIsFileMenuOpen(false);
      if (caseMenuRef.current && !caseMenuRef.current.contains(event.target))
        setIsCaseMenuOpen(false);
      if (
        tablePickerRef.current &&
        !tablePickerRef.current.contains(event.target)
      )
        setIsTablePickerOpen(false);
      if (
        shapesPickerRef.current &&
        !shapesPickerRef.current.contains(event.target)
      )
        setIsShapesPickerOpen(false);
      if (
        chartPickerRef.current &&
        !chartPickerRef.current.contains(event.target)
      )
        setIsChartPickerOpen(false);
      if (
        marginsPickerRef.current &&
        !marginsPickerRef.current.contains(event.target)
      )
        setIsMarginsPickerOpen(false);
      if (
        orientationPickerRef.current &&
        !orientationPickerRef.current.contains(event.target)
      )
        setIsOrientationPickerOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (quill) {
      const handleSelectionChange = (range) => {
        if (range) {
          setCurrentRange(range);
          setFormats(quill.getFormat(range));
        }
      };

      const handleTextChange = () => {
        const range = quill.getSelection();
        if (range) {
          setFormats(quill.getFormat(range));
        }
      };

      quill.on("selection-change", handleSelectionChange);
      quill.on("text-change", handleTextChange);

      return () => {
        quill.off("selection-change", handleSelectionChange);
        quill.off("text-change", handleTextChange);
      };
    }
  }, [quill]);

  const applyDropdownFormat = (formatName, value) => {
    if (!quill) return;

    if (currentRange) {
      if (currentRange.length > 0) {
        quill.formatText(
          currentRange.index,
          currentRange.length,
          formatName,
          value,
        );
      } else {
        quill.setSelection(currentRange.index, currentRange.length);
        quill.format(formatName, value);
      }
      setFormats(quill.getFormat(currentRange.index, currentRange.length));
    } else {
      quill.format(formatName, value);
      setFormats(quill.getFormat());
    }

    setTimeout(() => quill.focus(), 10);
  };

  const handleChangeFont = (e) => {
    const val =
      e.target.value === "arial" || e.target.value === "Arial"
        ? false
        : e.target.value;
    applyDropdownFormat("font", val);
  };

  const handleChangeSize = (e) => {
    applyDropdownFormat("size", e.target.value);
  };

  const handleFormat = (format, value = true) => {
    if (quill) {
      const currentFormat = quill.getFormat();
      quill.format(format, currentFormat[format] === value ? false : value);
    }
  };

  const handleIndent = (value) => {
    if (quill) quill.format("indent", value);
  };

  const handleStyle = (level) => {
    if (!quill) return;

    if (level === "normal") {
      quill.format("header", false);
      quill.format("lineHeight", false);
    } else if (level === "no-spacing") {
      quill.format("header", false);
      quill.format("lineHeight", "1");
    } else {
      quill.format("lineHeight", false);
      quill.format("header", level);
    }
  };

  const handleStepFontSize = (direction) => {
    if (!quill) return;
    const format = quill.getFormat();
    let currentSize = parseInt(format.size) || 12;
    let currentIndex = fontSizesList.indexOf(currentSize);
    if (currentIndex === -1) {
      currentIndex = fontSizesList.findIndex((s) => s >= currentSize);
      if (currentIndex === -1) currentIndex = fontSizesList.length - 1;
    }
    let newIndex = direction === "up" ? currentIndex + 1 : currentIndex - 1;
    if (newIndex >= 0 && newIndex < fontSizesList.length) {
      const newSize = `${fontSizesList[newIndex]}px`;
      applyDropdownFormat("size", newSize);
    }
  };

  const handleClearFormat = () => {
    if (!quill || !currentRange) return;
    quill.removeFormat(currentRange.index, currentRange.length);
    setFormats({});
  };

  const handleChangeCase = (type) => {
    if (!quill) return;
    const range = currentRange || quill.getSelection();
    if (range && range.length > 0) {
      const text = quill.getText(range.index, range.length);
      let newText = text;
      if (type === "uppercase") newText = text.toUpperCase();
      else if (type === "lowercase") newText = text.toLowerCase();
      else if (type === "capitalize") {
        newText = text
          .replace(/\b\w/g, (c) => c.toUpperCase())
          .replace(/\B\w/g, (c) => c.toLowerCase());
      }
      const currentFormat = quill.getFormat(range.index, range.length);
      quill.deleteText(range.index, range.length);
      quill.insertText(range.index, newText);
      Object.keys(currentFormat).forEach((key) => {
        quill.formatText(range.index, range.length, key, currentFormat[key]);
      });
      quill.setSelection(range.index, range.length);
    }
    setIsCaseMenuOpen(false);
  };

  const handleColor = (e, type) => {
    applyDropdownFormat(type, e.target.value);
  };

  const handleInsertHTML = (tag, value) => {
    if (quill) {
      const range = quill.getSelection(true) || { index: quill.getLength() };
      quill.insertEmbed(range.index, tag, value);
      quill.setSelection(range.index + 1);
    }
  };

  const handleImage = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.click();
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file && quill) {
        const reader = new FileReader();
        reader.onload = (event) =>
          handleInsertHTML("image", event.target.result);
        reader.readAsDataURL(file);
      }
    };
  };

  const handleLink = () => {
    const url = prompt("Enter Link URL:");
    if (url && quill) {
      if (currentRange && currentRange.length > 0) {
        quill.formatText(currentRange.index, currentRange.length, "link", url);
      } else {
        quill.format("link", url);
      }
    }
  };

  const handleClipboard = async (action) => {
    const selection = quill?.getSelection(true);
    if (!selection) return;
    if (action === "cut" || action === "copy") {
      const text = quill?.getText(selection.index, selection.length);
      await navigator.clipboard.writeText(text);
      if (action === "cut")
        quill?.deleteText(selection.index, selection.length);
    } else if (action === "paste") {
      const text = await navigator.clipboard.readText();
      quill?.insertText(selection.index, text);
    }
  };

  const handleSelectAll = () => {
    if (quill) quill.setSelection(0, quill.getLength());
  };

  const performSearch = () => {
    if (!quill || !searchText.trim()) {
      setSearchResults([]);
      setCurrentSearchIndex(-1);
      return;
    }
    const content = quill.getText();
    const results = [];
    let index = 0;
    const lowerContent = content.toLowerCase();
    const lowerText = searchText.toLowerCase();

    while ((index = lowerContent.indexOf(lowerText, index)) !== -1) {
      results.push({ index, length: searchText.length });
      index += searchText.length;
    }
    setSearchResults(results);
    if (results.length > 0) {
      if (currentSearchIndex === -1 || currentSearchIndex >= results.length)
        setCurrentSearchIndex(0);
    } else {
      setCurrentSearchIndex(-1);
    }
  };

  useEffect(() => {
    if (showSearchBox) performSearch();
  }, [searchText, showSearchBox]);

  const jumpToMatch = (indexToJump) => {
    if (!quill || searchResults.length === 0 || indexToJump < 0) return;
    const match = searchResults[indexToJump];
    quill.setSelection(match.index, match.length);
    if (searchInputRef.current)
      setTimeout(() => searchInputRef.current.focus(), 10);
  };

  const handleNextMatch = () => {
    if (searchResults.length === 0) return;
    let nextIndex = currentSearchIndex + 1;
    if (nextIndex >= searchResults.length) nextIndex = 0;
    setCurrentSearchIndex(nextIndex);
    jumpToMatch(nextIndex);
  };

  const handlePrevMatch = () => {
    if (searchResults.length === 0) return;
    let prevIndex = currentSearchIndex - 1;
    if (prevIndex < 0) prevIndex = searchResults.length - 1;
    setCurrentSearchIndex(prevIndex);
    jumpToMatch(prevIndex);
  };

  const handleReplace = () => {
    if (!quill || currentSearchIndex === -1 || searchResults.length === 0)
      return;
    const match = searchResults[currentSearchIndex];
    const currentFormat = quill.getFormat(match.index, match.length);
    quill.deleteText(match.index, match.length);
    quill.insertText(match.index, replaceText);
    Object.keys(currentFormat).forEach((key) => {
      quill.formatText(
        match.index,
        replaceText.length,
        key,
        currentFormat[key],
      );
    });
    performSearch();
    setTimeout(() => handleNextMatch(), 50);
  };

  const handleReplaceAll = () => {
    if (!quill || searchResults.length === 0) return;
    for (let i = searchResults.length - 1; i >= 0; i--) {
      const match = searchResults[i];
      const currentFormat = quill.getFormat(match.index, match.length);
      quill.deleteText(match.index, match.length);
      quill.insertText(match.index, replaceText);
      Object.keys(currentFormat).forEach((key) => {
        quill.formatText(
          match.index,
          replaceText.length,
          key,
          currentFormat[key],
        );
      });
    }
    setSearchText("");
    alert("All matches have been successfully replaced!");
  };

  const openSearchBox = (mode) => {
    setSearchMode(mode);
    setShowSearchBox(true);
  };

  const handleBlank = () => {
    navigate("/Home");
  };

  const handleInsertTable = (rows, cols) => {
    if (!quill) {
      alert("Editor not ready. Please try again.");
      return;
    }
    if (rows < 1 || cols < 1) return;

    const range = quill.getSelection(true) || { index: quill.getLength() };

    quill.insertEmbed(range.index, "customTable", { rows, cols }, "user");
    quill.insertText(range.index + 1, "\n", "user");
    quill.setSelection(range.index + 2, 0, "user");

    setTimeout(() => quill.focus(), 50);
  };

  const handlePageBreak = () => {
    if (quill) {
      const range = quill.getSelection(true) || { index: quill.getLength() };
      quill.insertEmbed(range.index, "divider", true, "user");
      quill.setSelection(range.index + 1, "user");
      setTimeout(() => quill.focus(), 10);
    }
  };

  const handleInsertShape = (shape) => {
    if (!quill) {
      alert("Editor not ready. Please try again.");
      return;
    }

    const range = quill.getSelection(true) || { index: quill.getLength() };

    quill.insertEmbed(
      range.index,
      "customShape",
      { id: shape.id, svg: shape.svg },
      "user",
    );
    quill.insertText(range.index + 1, "\n", "user");
    quill.setSelection(range.index + 2, 0, "user");

    setTimeout(() => quill.focus(), 50);
  };

  const handleInsertChart = (chart) => {
    if (!quill) {
      alert("Editor not ready. Please try again.");
      return;
    }

    const range = quill.getSelection(true) || { index: quill.getLength() };

    let chartSvg = "";
    const width = 400;
    const height = 250;

    switch (chart.id) {
      case "bar":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Bar Chart</text>
            <line x1="50" y1="200" x2="350" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <line x1="50" y1="50" x2="50" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <rect x="70" y="100" width="50" height="100" fill="#2B579A"/>
            <rect x="140" y="70" width="50" height="130" fill="#5B9BD5"/>
            <rect x="210" y="120" width="50" height="80" fill="#ED7D31"/>
            <rect x="280" y="90" width="50" height="110" fill="#70AD47"/>
            <text x="95" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Q1</text>
            <text x="165" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Q2</text>
            <text x="235" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Q3</text>
            <text x="305" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Q4</text>
          </svg>`;
        break;
      case "column":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Column Chart</text>
            <line x1="50" y1="200" x2="350" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <line x1="50" y1="50" x2="50" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <rect x="70" y="140" width="50" height="60" fill="#2B579A"/>
            <rect x="140" y="80" width="50" height="120" fill="#5B9BD5"/>
            <rect x="210" y="110" width="50" height="90" fill="#ED7D31"/>
            <rect x="280" y="60" width="50" height="140" fill="#70AD47"/>
            <text x="95" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Jan</text>
            <text x="165" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Feb</text>
            <text x="235" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Mar</text>
            <text x="305" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Apr</text>
          </svg>`;
        break;
      case "line":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Line Chart</text>
            <line x1="50" y1="200" x2="350" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <line x1="50" y1="50" x2="50" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <polyline points="70,150 140,100 210,120 280,80 350,60" fill="none" stroke="#2B579A" stroke-width="3"/>
            <circle cx="70" cy="150" r="5" fill="#2B579A"/>
            <circle cx="140" cy="100" r="5" fill="#2B579A"/>
            <circle cx="210" cy="120" r="5" fill="#2B579A"/>
            <circle cx="280" cy="80" r="5" fill="#2B579A"/>
            <circle cx="350" cy="60" r="5" fill="#2B579A"/>
            <text x="70" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Mon</text>
            <text x="140" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Tue</text>
            <text x="210" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Wed</text>
            <text x="280" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Thu</text>
            <text x="350" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Fri</text>
          </svg>`;
        break;
      case "pie":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Pie Chart</text>
            <circle cx="150" cy="130" r="80" fill="#E1E1E1"/>
            <path d="M150,130 L150,50 A80,80 0 0,1 222,170 Z" fill="#2B579A"/>
            <path d="M150,130 L222,170 A80,80 0 0,1 78,170 Z" fill="#5B9BD5"/>
            <path d="M150,130 L78,170 A80,80 0 0,1 150,50 Z" fill="#ED7D31"/>
            <rect x="270" y="70" width="15" height="15" fill="#2B579A"/>
            <text x="290" y="82" font-size="11" fill="#374151">Category A (40%)</text>
            <rect x="270" y="95" width="15" height="15" fill="#5B9BD5"/>
            <text x="290" y="107" font-size="11" fill="#374151">Category B (35%)</text>
            <rect x="270" y="120" width="15" height="15" fill="#ED7D31"/>
            <text x="290" y="132" font-size="11" fill="#374151">Category C (25%)</text>
          </svg>`;
        break;
      case "doughnut":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Doughnut Chart</text>
            <circle cx="150" cy="130" r="70" fill="none" stroke="#2B579A" stroke-width="30" stroke-dasharray="110 330" stroke-dashoffset="0"/>
            <circle cx="150" cy="130" r="70" fill="none" stroke="#5B9BD5" stroke-width="30" stroke-dasharray="132 308" stroke-dashoffset="-110"/>
            <circle cx="150" cy="130" r="70" fill="none" stroke="#ED7D31" stroke-width="30" stroke-dasharray="88 352" stroke-dashoffset="-242"/>
            <rect x="270" y="70" width="15" height="15" fill="#2B579A"/>
            <text x="290" y="82" font-size="11" fill="#374151">Sales (25%)</text>
            <rect x="270" y="95" width="15" height="15" fill="#5B9BD5"/>
            <text x="290" y="107" font-size="11" fill="#374151">Marketing (30%)</text>
            <rect x="270" y="120" width="15" height="15" fill="#ED7D31"/>
            <text x="290" y="132" font-size="11" fill="#374151">Support (20%)</text>
          </svg>`;
        break;
      case "area":
        chartSvg = `
          <svg width="${width}" height="${height}" viewBox="0 0 400 250" style="display: block; border: 1px solid #e5e7eb; border-radius: 8px; background: white; padding: 16px;">
            <text x="200" y="25" text-anchor="middle" font-size="14" font-weight="600" fill="#374151">Area Chart</text>
            <line x1="50" y1="200" x2="350" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <line x1="50" y1="50" x2="50" y2="200" stroke="#9ca3af" stroke-width="1"/>
            <polygon points="70,200 70,150 140,100 210,120 280,80 350,60 350,200" fill="#2B579A" opacity="0.3"/>
            <polyline points="70,150 140,100 210,120 280,80 350,60" fill="none" stroke="#2B579A" stroke-width="2"/>
            <text x="70" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Week 1</text>
            <text x="140" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Week 2</text>
            <text x="210" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Week 3</text>
            <text x="280" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Week 4</text>
            <text x="350" y="220" text-anchor="middle" font-size="10" fill="#6b7280">Week 5</text>
          </svg>`;
        break;
      default:
        chartSvg = `<svg width="200" height="150"><text x="100" y="75" text-anchor="middle">${chart.name}</text></svg>`;
    }

    quill.insertEmbed(
      range.index,
      "customChart",
      { id: chart.id, svgContent: chartSvg },
      "user",
    );
    quill.insertText(range.index + 1, "\n", "user");
    quill.setSelection(range.index + 2, 0, "user");

    setTimeout(() => quill.focus(), 50);
  };

  const currentFontDisplay = (formats.font || "arial").replace(/['"]/g, "");

  return (
    <div className="w-full flex flex-col bg-[#F3F2F1] border-b border-gray-300 font-sans shadow-sm select-none sticky top-0 z-50">
      <div className="flex bg-[#2B579A] text-white text-sm">
        <div ref={fileMenuRef} className="relative">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => setIsFileMenuOpen(!isFileMenuOpen)}
            className={`px-6 py-2 cursor-pointer font-semibold transition-colors ${isFileMenuOpen ? "bg-white text-[#2B579A]" : "hover:bg-[#124078]"}`}
          >
            File
          </button>
          {isFileMenuOpen && (
            <div className="absolute top-full left-0 w-64 bg-white shadow-2xl border border-gray-200 rounded-br-lg py-2 z-[100]">
              <FileMenuItem
                icon={<FiFile />}
                label="New Blank Document"
                onClick={() => handleBlank()}
              />
              <FileMenuItem
                icon={<FiFile />}
                label="Open..."
                onClick={() => handleBlank()}
              />
              <FileMenuItem
                icon={<FaSave />}
                label="Save"
                onClick={() => alert("Saved!")}
              />
              <div className="border-b border-gray-200 my-1"></div>
              <FileMenuItem
                icon={<FiDownload />}
                label="Export as PDF"
                onClick={() => window.print()}
              />
              <FileMenuItem
                icon={<FaPrint />}
                label="Print"
                onClick={() => window.print()}
              />
            </div>
          )}
        </div>
        {["Home", "Insert", "Layout", "View"].map((tab) => (
          <button
            key={tab}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => {
              setActiveTab(tab);
              setIsFileMenuOpen(false);
            }}
            className={`px-5 py-2 cursor-pointer transition-colors ${activeTab === tab ? "bg-[#F3F2F1] text-[#2B579A] font-semibold" : "hover:bg-[#124078]"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="flex px-2 py-1 gap-2 flex-wrap min-h-[95px] items-start bg-[#F3F2F1] relative z-40">
        {activeTab === "Home" && (
          <>
            <RibbonGroup title="Clipboard">
              <RibbonButton
                big
                icon={<FaPaste />}
                label="Paste"
                onClick={() => handleClipboard("paste")}
              />
              <div className="flex flex-col gap-0.5">
                <RibbonButton
                  icon={<FaCut />}
                  label="Cut"
                  onClick={() => handleClipboard("cut")}
                />
                <RibbonButton
                  icon={<FaCopy />}
                  label="Copy"
                  onClick={() => handleClipboard("copy")}
                />
              </div>
            </RibbonGroup>

            <RibbonGroup title="Font">
              <div className="flex flex-col gap-1.5">
                <div className="flex gap-1 items-center">
                  <select
                    onChange={handleChangeFont}
                    value={currentFontDisplay}
                    className="border border-gray-300 rounded px-1 py-0.5 text-xs bg-white outline-none w-32 cursor-pointer focus:border-[#2B579A]"
                  >
                    <option value="arial">Arial (Default)</option>
                    <option value="times-new-roman">Times New Roman</option>
                    <option value="courier-new">Courier New</option>
                    <option value="georgia">Georgia</option>
                    <option value="tahoma">Tahoma</option>
                    <option value="verdana">Verdana</option>
                  </select>
                  <select
                    onChange={handleChangeSize}
                    value={formats.size || "12px"}
                    className="border border-gray-300 rounded px-1 py-0.5 text-xs bg-white outline-none cursor-pointer focus:border-[#2B579A]"
                  >
                    {fontSizesList.map((size) => (
                      <option key={size} value={`${size}px`}>
                        {size} {size === 12 && "(Default)"}
                      </option>
                    ))}
                  </select>

                  <div className="flex gap-0.5 items-center bg-white border border-gray-200 rounded-md shadow-sm p-0.5 ml-1">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleStepFontSize("up")}
                      className="p-1 hover:bg-gray-100 rounded-sm text-sm font-semibold flex items-center"
                      title="Increase Font Size"
                    >
                      <span className="pointer-events-none flex">
                        A<span className="text-[10px] ml-[1px]">▲</span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleStepFontSize("down")}
                      className="p-1 hover:bg-gray-100 rounded-sm text-sm font-semibold flex items-center"
                      title="Decrease Font Size"
                    >
                      <span className="pointer-events-none flex">
                        A<span className="text-[10px] ml-[1px]">▼</span>
                      </span>
                    </button>
                    <div className="w-px h-4 bg-gray-300 mx-1"></div>

                    <div ref={caseMenuRef} className="relative">
                      <button
                        type="button"
                        onMouseDown={(e) => e.preventDefault()}
                        onClick={() => setIsCaseMenuOpen(!isCaseMenuOpen)}
                        className="p-1 hover:bg-gray-100 rounded-sm text-sm font-semibold flex items-center"
                        title="Change Case"
                      >
                        <span className="pointer-events-none flex">
                          Aa<span className="text-[9px] ml-[2px]">▼</span>
                        </span>
                      </button>

                      {isCaseMenuOpen && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-white shadow-xl border border-gray-200 rounded py-1 z-[1000]">
                          <div
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handleChangeCase("lowercase")}
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                          >
                            lowercase
                          </div>
                          <div
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handleChangeCase("uppercase")}
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm uppercase"
                          >
                            UPPERCASE
                          </div>
                          <div
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => handleChangeCase("capitalize")}
                            className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm capitalize"
                          >
                            Capitalize Each Word
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="w-px h-4 bg-gray-300 mx-1"></div>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={handleClearFormat}
                      className="p-1 hover:bg-gray-100 rounded-sm text-base text-purple-700"
                      title="Clear All Formatting"
                    >
                      <MdFormatClear className="pointer-events-none" />
                    </button>
                  </div>
                </div>

                <div className="flex gap-1 items-center bg-white border border-gray-200 rounded-md shadow-sm p-0.5 w-fit">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("bold")}
                    className={`p-1.5 rounded-sm transition-colors ${formats.bold ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Bold"
                  >
                    <FaBold className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("italic")}
                    className={`p-1.5 rounded-sm italic transition-colors ${formats.italic ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Italic"
                  >
                    <FaItalic className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("underline")}
                    className={`p-1.5 rounded-sm underline transition-colors ${formats.underline ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Underline"
                  >
                    <FaUnderline className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("strike")}
                    className={`p-1.5 rounded-sm line-through transition-colors ${formats.strike ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Strikethrough"
                  >
                    <FaStrikethrough className="pointer-events-none" />
                  </button>

                  <div className="w-px h-4 bg-gray-300 mx-1"></div>

                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("script", "sub")}
                    className={`p-1.5 w-8 text-center rounded-sm transition-colors font-serif font-bold text-base text-gray-800 ${formats.script === "sub" ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Subscript"
                  >
                    x₂
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("script", "super")}
                    className={`p-1.5 w-8 text-center rounded-sm transition-colors font-serif font-bold text-base text-gray-800 ${formats.script === "super" ? "bg-[#e1dfdd] shadow-inner" : "hover:bg-gray-100"}`}
                    title="Superscript"
                  >
                    x²
                  </button>

                  <div className="w-px h-4 bg-gray-300 mx-1"></div>

                  <div
                    className="relative flex flex-col items-center p-1.5 hover:bg-gray-100 rounded-sm cursor-pointer"
                    title="Text Color"
                  >
                    <MdOutlineFormatColorText className="pointer-events-none text-sm text-red-600" />
                    <input
                      type="color"
                      onChange={(e) => handleColor(e, "color")}
                      className="absolute opacity-0 w-full h-full cursor-pointer"
                    />
                  </div>
                  <div
                    className="relative flex flex-col items-center p-1.5 hover:bg-gray-100 rounded-sm cursor-pointer"
                    title="Highlight Color"
                  >
                    <MdFormatColorFill className="pointer-events-none text-sm text-yellow-500" />
                    <input
                      type="color"
                      onChange={(e) => handleColor(e, "background")}
                      className="absolute opacity-0 w-full h-full cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            </RibbonGroup>

            <RibbonGroup title="Paragraph">
              <div className="flex flex-col gap-1.5">
                <div className="flex gap-1 justify-center">
                  <div className="flex gap-0.5 bg-white border border-gray-200 rounded-md shadow-sm p-0.5">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleFormat("list", "bullet")}
                      className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${formats.list === "bullet" ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                    >
                      <FaListUl className="pointer-events-none" />
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleFormat("list", "ordered")}
                      className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${formats.list === "ordered" ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                    >
                      <FaListOl className="pointer-events-none" />
                    </button>
                  </div>
                  <div className="flex gap-0.5 bg-white border border-gray-200 rounded-md shadow-sm p-0.5">
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleIndent("-1")}
                      className="p-1 hover:bg-gray-100 rounded-sm text-sm"
                      title="Decrease Indent"
                    >
                      <FaOutdent className="pointer-events-none" />
                    </button>
                    <button
                      type="button"
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => handleIndent("+1")}
                      className="p-1 hover:bg-gray-100 rounded-sm text-sm"
                      title="Increase Indent"
                    >
                      <FaIndent className="pointer-events-none" />
                    </button>
                  </div>
                </div>
                <div className="flex gap-0.5 bg-white border border-gray-200 rounded-md shadow-sm p-0.5 w-fit mx-auto">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("align", false)}
                    className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${!formats.align ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                  >
                    <FaAlignLeft className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("align", "center")}
                    className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${formats.align === "center" ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                  >
                    <FaAlignCenter className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("align", "right")}
                    className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${formats.align === "right" ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                  >
                    <FaAlignRight className="pointer-events-none" />
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => handleFormat("align", "justify")}
                    className={`p-1 hover:bg-gray-100 rounded-sm text-sm ${formats.align === "justify" ? "bg-[#e1dfdd] shadow-inner" : ""}`}
                  >
                    <FaAlignJustify className="pointer-events-none" />
                  </button>
                </div>
              </div>
            </RibbonGroup>

            <RibbonGroup title="Styles">
              <div className="flex gap-1 h-full items-center bg-white border border-gray-200 rounded-md shadow-sm p-1">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleStyle("normal")}
                  className={`flex flex-col justify-center items-center w-16 h-12 border rounded-sm transition-colors ${!formats.header && formats.lineHeight !== "1" ? "border-blue-400 bg-[#e1dfdd]" : "border-transparent hover:bg-gray-100"}`}
                >
                  <span className="pointer-events-none text-xs text-gray-800">
                    Normal
                  </span>
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleStyle("no-spacing")}
                  className={`flex flex-col justify-center items-center w-20 h-12 border rounded-sm transition-colors ${!formats.header && formats.lineHeight === "1" ? "border-blue-400 bg-[#e1dfdd]" : "border-transparent hover:bg-gray-100"}`}
                >
                  <span className="pointer-events-none text-xs text-gray-800">
                    No Spacing
                  </span>
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleStyle(1)}
                  className={`flex flex-col justify-center items-center px-3 h-12 border rounded-sm transition-colors ${formats.header === 1 ? "border-blue-400 bg-[#e1dfdd]" : "border-transparent hover:bg-gray-100"}`}
                >
                  <span className="pointer-events-none text-lg text-[#2B579A] font-semibold leading-none mb-1">
                    Heading 1
                  </span>
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => handleStyle(2)}
                  className={`flex flex-col justify-center items-center px-3 h-12 border rounded-sm transition-colors ${formats.header === 2 ? "border-blue-400 bg-[#e1dfdd]" : "border-transparent hover:bg-gray-100"}`}
                >
                  <span className="pointer-events-none text-base text-[#2B579A] font-semibold leading-none mb-1">
                    Heading 2
                  </span>
                </button>
              </div>
            </RibbonGroup>

            <RibbonGroup title="Editing">
              <div className="flex items-center gap-2 h-full">
                <div className="flex flex-col gap-0.5 justify-center h-full">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => openSearchBox("find")}
                    className={`flex items-center gap-2 px-1 py-0.5 rounded-sm text-[11px] text-gray-700 w-full text-left transition-colors ${showSearchBox && searchMode === "find" ? "bg-blue-100" : "hover:bg-gray-200"}`}
                  >
                    <FiSearch className="pointer-events-none text-sm" />{" "}
                    <span className="pointer-events-none">Find</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={() => openSearchBox("replace")}
                    className={`flex items-center gap-2 px-1 py-0.5 rounded-sm text-[11px] text-gray-700 w-full text-left transition-colors ${showSearchBox && searchMode === "replace" ? "bg-blue-100" : "hover:bg-gray-200"}`}
                  >
                    <MdFindReplace className="pointer-events-none text-sm text-[#2B579A]" />{" "}
                    <span className="pointer-events-none">Replace</span>
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={handleSelectAll}
                    className="flex items-center gap-2 px-1 py-0.5 hover:bg-gray-200 rounded-sm text-[11px] text-gray-700 w-full text-left"
                  >
                    <FiMousePointer className="pointer-events-none text-sm" />{" "}
                    <span className="pointer-events-none">Select All</span>
                  </button>
                </div>
                <div className="w-px h-10 bg-gray-300 mx-1"></div>
                <div className="flex gap-1">
                  <RibbonButton
                    big
                    icon={<FaUndo />}
                    label="Undo"
                    onClick={() => {
                      quill?.history.undo();
                      quill?.focus();
                    }}
                  />
                  <RibbonButton
                    big
                    icon={<FaRedo />}
                    label="Redo"
                    onClick={() => {
                      quill?.history.redo();
                      quill?.focus();
                    }}
                  />
                </div>
              </div>
            </RibbonGroup>
          </>
        )}

        {activeTab === "Insert" && (
          <>
            <RibbonGroup title="Pages">
              <RibbonButton
                big
                icon={<FiFile className="text-[#2B579A]" />}
                label="Blank Page"
                onClick={handleBlank}
              />
              <RibbonButton
                big
                icon={<MdInsertPageBreak className="text-[#2B579A]" />}
                label="Page Break"
                onClick={handlePageBreak}
              />
            </RibbonGroup>
            <RibbonGroup title="Tables">
              <div ref={tablePickerRef} className="relative">
                <RibbonButton
                  big
                  icon={<FaTable className="text-[#2B579A]" />}
                  label="Table"
                  onClick={() => setIsTablePickerOpen(!isTablePickerOpen)}
                />
                {isTablePickerOpen && (
                  <TablePicker
                    onSelect={handleInsertTable}
                    onClose={() => setIsTablePickerOpen(false)}
                  />
                )}
              </div>
            </RibbonGroup>
            <RibbonGroup title="Illustrations">
              <RibbonButton
                big
                icon={<FiImage className="text-[#107C41]" />}
                label="Pictures"
                onClick={handleImage}
              />
              <div ref={shapesPickerRef} className="relative">
                <RibbonButton
                  big
                  icon={<FaShapes className="text-[#2B579A]" />}
                  label="Shapes"
                  onClick={() => setIsShapesPickerOpen(!isShapesPickerOpen)}
                />
                {isShapesPickerOpen && (
                  <ShapesPicker
                    onSelect={handleInsertShape}
                    onClose={() => setIsShapesPickerOpen(false)}
                  />
                )}
              </div>
              <div ref={chartPickerRef} className="relative">
                <RibbonButton
                  big
                  icon={<FaChartPie className="text-[#2B579A]" />}
                  label="Chart"
                  onClick={() => setIsChartPickerOpen(!isChartPickerOpen)}
                />
                {isChartPickerOpen && (
                  <ChartPicker
                    onSelect={handleInsertChart}
                    onClose={() => setIsChartPickerOpen(false)}
                  />
                )}
              </div>
            </RibbonGroup>
            <RibbonGroup title="Links">
              <RibbonButton
                big
                icon={<FiLink className="text-[#2B579A]" />}
                label="Link"
                onClick={handleLink}
              />
            </RibbonGroup>
          </>
        )}

        {activeTab === "Layout" && (
          <RibbonGroup title="Page Setup">
            <div ref={marginsPickerRef} className="relative">
              <RibbonButton
                big
                icon={<FiFile className="text-[#2B579A]" />}
                label="Margins"
                onClick={() => setIsMarginsPickerOpen(!isMarginsPickerOpen)}
              />
              {isMarginsPickerOpen && (
                <MarginsPicker
                  onSelect={(margin) => {
                    setCurrentMargin(margin.id);
                    const docSection = document.querySelector(".ql-editor");
                    if (docSection) {
                      docSection.style.paddingTop = `${margin.top * 96}px`;
                      docSection.style.paddingBottom = `${margin.bottom * 96}px`;
                      docSection.style.paddingLeft = `${margin.left * 96}px`;
                      docSection.style.paddingRight = `${margin.right * 96}px`;
                    }
                  }}
                  onClose={() => setIsMarginsPickerOpen(false)}
                  currentMargin={currentMargin}
                />
              )}
            </div>
            <div ref={orientationPickerRef} className="relative">
              <RibbonButton
                big
                icon={<FaHeading className="text-[#2B579A]" />}
                label="Orientation"
                onClick={() =>
                  setIsOrientationPickerOpen(!isOrientationPickerOpen)
                }
              />
              {isOrientationPickerOpen && (
                <OrientationPicker
                  onSelect={(orientation) => {
                    setCurrentOrientation(orientation.id);
                    const docSection =
                      document.querySelector("section.max-w-6xl");
                    if (docSection) {
                      if (orientation.id === "landscape") {
                        docSection.style.maxWidth = "1200px";
                        docSection.style.minHeight = "8.5in";
                      } else {
                        docSection.style.maxWidth = "72rem";
                        docSection.style.minHeight = "100vh";
                      }
                    }
                  }}
                  onClose={() => setIsOrientationPickerOpen(false)}
                  currentOrientation={currentOrientation}
                />
              )}
            </div>
          </RibbonGroup>
        )}

        {activeTab === "View" && (
          <RibbonGroup title="Document Views">
            <RibbonButton
              big
              icon={<MdFullscreen className="text-2xl" />}
              label="Full Screen"
              onClick={() => document.documentElement.requestFullscreen()}
            />
            <RibbonButton
              big
              icon={<FaPrint className="text-2xl" />}
              label="Print Layout"
              onClick={() => window.print()}
            />
          </RibbonGroup>
        )}
      </div>

      {showSearchBox && (
        <div className="absolute right-4 top-[105px] w-72 bg-white shadow-xl border border-gray-200 rounded-md p-4 z-[1000] flex flex-col gap-3">
          <div className="flex justify-between items-center border-b border-gray-100 pb-2">
            <span className="font-semibold text-gray-800 text-sm">
              {searchMode === "find" ? "Find" : "Find & Replace"}
            </span>
            <button
              type="button"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setShowSearchBox(false)}
              className="text-gray-500 hover:bg-gray-100 p-1 rounded-sm transition-colors"
            >
              <FiX />
            </button>
          </div>
          <div className="flex flex-col gap-3">
            <div className="relative flex items-center">
              <FiSearch className="absolute left-2.5 text-gray-400 text-sm" />
              <input
                ref={searchInputRef}
                type="text"
                placeholder="Find what..."
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleNextMatch();
                }}
                className="w-full pl-8 pr-14 py-1.5 border border-gray-300 rounded-sm text-sm outline-none focus:border-[#2B579A]"
              />
              <div className="absolute right-1 flex gap-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handlePrevMatch}
                  className="p-1 text-gray-500 hover:bg-gray-200 rounded-sm"
                  title="Previous"
                >
                  <FiChevronUp className="text-xs" />
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={handleNextMatch}
                  className="p-1 text-gray-500 hover:bg-gray-200 rounded-sm"
                  title="Next"
                >
                  <FiChevronDown className="text-xs" />
                </button>
              </div>
            </div>
            {searchMode === "replace" && (
              <div className="relative flex items-center">
                <FiRefreshCcw className="absolute left-2.5 text-gray-400 text-sm" />
                <input
                  type="text"
                  placeholder="Replace with..."
                  value={replaceText}
                  onChange={(e) => setReplaceText(e.target.value)}
                  className="w-full pl-8 pr-2 py-1.5 border border-gray-300 rounded-sm text-sm outline-none focus:border-[#2B579A]"
                />
              </div>
            )}
            <div className="flex justify-between items-center mt-1">
              <span className="text-[11px] text-gray-500">
                {searchResults.length > 0
                  ? `${currentSearchIndex + 1} of ${searchResults.length} matches`
                  : searchText
                    ? "No matches"
                    : ""}
              </span>
              {searchMode === "replace" && (
                <div className="flex gap-2">
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={handleReplace}
                    disabled={searchResults.length === 0}
                    className="px-3 py-1.5 bg-white border border-gray-300 hover:bg-gray-50 rounded-sm text-xs text-gray-700 disabled:opacity-50 transition-colors"
                  >
                    Replace
                  </button>
                  <button
                    type="button"
                    onMouseDown={(e) => e.preventDefault()}
                    onClick={handleReplaceAll}
                    disabled={searchResults.length === 0}
                    className="px-3 py-1.5 bg-[#748EAC] hover:bg-[#5C7695] text-white rounded-sm text-xs disabled:opacity-50 transition-colors"
                  >
                    Replace All
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuBar;
