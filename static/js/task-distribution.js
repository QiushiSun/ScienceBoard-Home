(() => {
  const chartFont = '"Helvetica Neue", Arial, sans-serif';
  const outerLabels = [
    "Metamath",
    "Algebra",
    "Geometry",
    "Analysis",
    "Open Prob.",
    "Direct Inst.",
    "Basic Ops.",
    "Adv. Knowledge",
    "Comp. Reasoning",
    "Software Config.",
    "Struct. Anly.",
    "Data Interp.",
    "Struct. Pred.",
    "Basic Settings",
    "Spatial Reasoning",
    "Data Queries",
    "Simulation",
    "Basic Manip.",
    "Map Display",
    "Image Anly.",
    "Data Editing",
    "Basic Usage",
    "Layout",
    "Fig. Editing"
  ];

  const innerLabels = [
    "Lean4",
    "Kalgebra",
    "ChimeraX",
    "Celestia",
    "GrassGIS",
    "TeX"
  ]

  const domainNames = ["Automated theorem proving", "Algebra", "Biochemistry", "Astronomy", "Geographic information systems", "Typesetting"];
  const softwareNames = ["Lean 4", "KAlgebra", "ChimeraX", "Celestia", "GRASS GIS", "TeXstudio"];
  const categoryNames = [
    "Metamath", "Algebra", "Geometry", "Analysis", "Open problems",
    "Direct instructions", "Basic operations", "Advanced knowledge", "Comp. reasoning",
    "Software configuration", "Structural analysis", "Data interpretation", "Structure prediction",
    "Basic settings", "Spatial reasoning", "Data queries", "Simulation",
    "Basic manipulation", "Map display", "Image analysis", "Data editing",
    "Basic usage", "Layout", "Figure editing"
  ];
  const categoryDomains = [5, 4, 4, 4, 4, 3].flatMap((size, index) => Array(size).fill(index));

  new Chart(document.querySelector("#test-dist"), {
    type: "pie",
    data: {
      datasets: [
        {
          data: [5, 7, 5, 7, 2, 4, 7, 17, 3, 11, 8, 7, 3, 8, 12, 10, 3, 10, 13, 7, 4, 5, 5, 5],
          backgroundColor: [
            "#DCE7F2",
            "#DCE7F2",
            "#DCE7F2",
            "#DCE7F2",
            "#DCE7F2",
            "#9AAED3",
            "#9AAED3",
            "#9AAED3",
            "#9AAED3",
            "#F6D4DA",
            "#F6D4DA",
            "#F6D4DA",
            "#F6D4DA",
            "#F9F0C8",
            "#F9F0C8",
            "#F9F0C8",
            "#F9F0C8",
            "#F2F2FB",
            "#F2F2FB",
            "#F2F2FB",
            "#F2F2FB",
            "#C1EBE3",
            "#C1EBE3",
            "#C1EBE3"
          ],
          datalabels: {
            color: "#405462",
            font: (context) => ({
              family: chartFont,
              weight: "500",
              size: context.chart.width < 400 ? 9.5 : 11.5,
              lineHeight: 1.15
            }),
            formatter: (value, context) => {
              const label = outerLabels[context.dataIndex].split(" ").map((item) => item[0]).join("");
              return context.chart.width < 400 ? [label, `(${value})`] : label + ` (${value})`;
            }
          }
        },
        {
          data: [26, 31, 29, 33, 34, 15],
          backgroundColor: [
            "#BCD3E7",
            "#6D8ABE",
            "#EAB5BF",
            "#F6DF9B",
            "#E6E6FA",
            "#A1D9C9"
          ],
          datalabels: {
            color: "#263F52",
            font: (context) => ({
              family: chartFont,
              weight: "600",
              size: context.chart.width < 340 ? 10.5 : context.chart.width < 400 ? 11.5 : 13.5,
              lineHeight: 1.25
            }),
            formatter: (value, context) => [innerLabels[context.dataIndex], `(${value})`]
          }
        }
      ]
    },
    options: {
      maintainAspectRatio: false,
      animation: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? false : undefined,
      plugins: {
        legend: {
          display: false
        },
        datalabels: {
          formatter: (value, context) => {
            return context.chart.data.labels[context.dataIndex] || "";
          },
          textAlign: "center"
        },
        tooltip: {
          displayColors: false,
          padding: 10,
          titleFont: { family: chartFont, size: 13, weight: "600" },
          bodyFont: { family: chartFont, size: 12, weight: "400" },
          callbacks: {
            title: (items) => {
              const item = items[0];
              const domain = item.datasetIndex === 0 ? categoryDomains[item.dataIndex] : item.dataIndex;
              return domainNames[domain] + " (" + softwareNames[domain] + ")";
            },
            label: (context) => context.datasetIndex === 0
              ? categoryNames[context.dataIndex] + ": " + context.formattedValue + " tasks"
              : context.formattedValue + " tasks"
          }
        }
      }
    },
    plugins: [ChartDataLabels]
  });
})();
