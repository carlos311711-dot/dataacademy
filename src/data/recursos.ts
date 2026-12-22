export interface ChuletaResource {
  id: string;
  tool: string;
  title: string;
  pages: string;
  microSummary: string;
  color: string;
  bgSoft: string;
  logo: string;
  previews: [string, string];
  previewAlts: [string, string];
  fileId: string;
  driveUrl: string;
  downloadUrl: string;
}

export interface ExtraResource {
  id: string;
  tool: string;
  title: string;
  badge: string;
  driveUrl: string;
  downloadUrl?: string;
}

export interface VisualizerCard {
  id: string;
  tutorialId: string;
  tool: "SQL" | "Python" | "Power BI";
  category: "sql" | "python" | "powerbi";
  title: string;
  microSummary: string;
  stepsCount: number;
  logo: string;
  badge: string;
  externalLabel?: string;
  externalUrl?: string;
}

export interface TutorialCol {
  name: string;
  state?: "active" | "dim" | "new";
}

export interface TutorialRow {
  cells: string[];
  state?: "ok" | "match" | "out" | "dim" | "new";
  badge?: string;
}

export interface TutorialStep {
  pill: string;
  pipelineIdx: number;
  activeLines: number[];
  transformLabel: string;
  explain: string;
  sourceCols: TutorialCol[];
  sourceRows: TutorialRow[];
  sourceNote: string;
  resultCols: TutorialCol[];
  resultRows: TutorialRow[];
  resultNote: string;
}

export interface TutorialData {
  id: string;
  tool: "SQL" | "Python" | "Power BI";
  topicTag: string;
  title: string;
  subtitle: string;
  pipeline: string[];
  codeLines: string[];
  sourceTitle: string;
  resultTitle: string;
  externalLabel?: string;
  externalUrl?: string;
  courseHref: string;
  courseLabel: string;
  steps: TutorialStep[];
}

export const DRIVE_FOLDER_URL =
  "https://drive.google.com/drive/folders/1spmjvN9M0HOt30jAN3PXkKeB5IF29cTc";

export const GOOGLE_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbxs8yj05UtNKgcpLJ2rqPCNKFnCXMN7umvYLepQm-UrRteDTyO00D7fE71E9v9ZecAI/exec";

export const SITUATION_OPTIONS = [
  "Tengo experiencia en datos",
  "Estoy trabajando actualmente",
  "Empiezo desde cero",
] as const;

export const CHULETAS: ChuletaResource[] = [
  {
    id: "sql",
    tool: "SQL",
    title: "Chuleta SQL",
    pages: "17 págs · PDF",
    microSummary: "SELECT, JOINs, GROUP BY, CTEs y Window Functions listos para consultas y entrevistas.",
    color: "#0078D4",
    bgSoft: "#EBF5FF",
    logo: "/img/formation/2sqlserver.png",
    previews: ["/img/recursos/sql-1.webp", "/img/recursos/sql-2.webp"],
    previewAlts: [
      "Portada de Chuleta SQL - Apuntes completos",
      "Página de Sentencia SELECT de Chuleta SQL",
    ],
    fileId: "1HkH4GNBEhzQI0zbmVgRTj6svSZC3ye-W",
    driveUrl: "https://drive.google.com/file/d/1HkH4GNBEhzQI0zbmVgRTj6svSZC3ye-W/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1HkH4GNBEhzQI0zbmVgRTj6svSZC3ye-W",
  },
  {
    id: "powerbi",
    tool: "Power BI",
    title: "Chuleta Power BI",
    pages: "20 págs · PDF",
    microSummary: "Power Query ETL, Modelo Estrella 1→* y medidas DAX clave con inteligencia de tiempo.",
    color: "#B47B00",
    bgSoft: "#FFF9E6",
    logo: "/img/formation/4Powerbi.png",
    previews: ["/img/recursos/powerbi-1.webp", "/img/recursos/powerbi-2.webp"],
    previewAlts: [
      "Portada de Chuleta Power BI - Apuntes completos",
      "Página de Introducción a Power BI de Chuleta Power BI",
    ],
    fileId: "1sc1mEzDMJqWF2lNZ2I9pvSL1jyhNY4q3",
    driveUrl: "https://drive.google.com/file/d/1sc1mEzDMJqWF2lNZ2I9pvSL1jyhNY4q3/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1sc1mEzDMJqWF2lNZ2I9pvSL1jyhNY4q3",
  },
  {
    id: "excel",
    tool: "Excel",
    title: "Chuleta Excel",
    pages: "14 págs · PDF",
    microSummary: "BUSCARX, SI.CONJUNTO, Power Query y tablas dinámicas para reportes diarios.",
    color: "#1D6F42",
    bgSoft: "#EAF7F0",
    logo: "/img/formation/3Excel.png",
    previews: ["/img/recursos/excel-1.webp", "/img/recursos/excel-2.webp"],
    previewAlts: [
      "Portada de Chuleta Excel - Apuntes completos",
      "Página de Fundamentos de Excel de Chuleta Excel",
    ],
    fileId: "1UUtF-Mzwa5hNQsvL8mHxxGdRVmzdOugp",
    driveUrl: "https://drive.google.com/file/d/1UUtF-Mzwa5hNQsvL8mHxxGdRVmzdOugp/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1UUtF-Mzwa5hNQsvL8mHxxGdRVmzdOugp",
  },
  {
    id: "python",
    tool: "Python",
    title: "Chuleta Python",
    pages: "19 págs · PDF",
    microSummary: "Sintaxis esencial, limpieza de datos con Pandas, GroupBy y visualización rápida.",
    color: "#1E52C0",
    bgSoft: "#EEF3FF",
    logo: "/img/formation/5Python.png",
    previews: ["/img/recursos/python-1.webp", "/img/recursos/python-2.webp"],
    previewAlts: [
      "Portada de Chuleta Python - Apuntes completos",
      "Página de Introducción a Python de Chuleta Python",
    ],
    fileId: "1qGh1-s_WuSnybG0Ytkbe4KVZIRR-nxNB",
    driveUrl: "https://drive.google.com/file/d/1qGh1-s_WuSnybG0Ytkbe4KVZIRR-nxNB/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1qGh1-s_WuSnybG0Ytkbe4KVZIRR-nxNB",
  },
];

export const EXTRA_RESOURCES: ExtraResource[] = [
  {
    id: "sql-atajos",
    tool: "SQL",
    title: "Apuntes SQL - Atajos para Data Analyst",
    badge: "PDF Extra",
    driveUrl: "https://drive.google.com/file/d/1rMvoR8UOuV3GUvO3WyemuDp-Bj6A_9a8/view",
    downloadUrl: "https://drive.google.com/uc?export=download&id=1rMvoR8UOuV3GUvO3WyemuDp-Bj6A_9a8",
  },
  {
    id: "sql-proyectos",
    tool: "SQL",
    title: "5 proyectos de SQL - Guía",
    badge: "Guía Docx",
    driveUrl: "https://docs.google.com/document/d/1pkA0hVWwlR24wSKBhmymuSooKxlq0Tl5/edit?usp=sharing",
  },
];

export const VISUALIZER_CARDS: VisualizerCard[] = [
  {
    id: "sql-window-sum",
    tutorialId: "sql-window-sum",
    tool: "SQL",
    category: "sql",
    title: "Suma Acumulada con OVER()",
    microSummary: "Recorre OVER → PARTITION BY → ORDER BY → FRAME fila a fila en VentasMensuales.",
    stepsCount: 7,
    logo: "/img/formation/2sqlserver.png",
    badge: "SQL · Funciones de Ventana",
    externalLabel: "Probar en DSA Animator",
    externalUrl: "https://dsaanimator.com/sql",
  },
  {
    id: "sql-window-moving-avg",
    tutorialId: "sql-window-moving-avg",
    tool: "SQL",
    category: "sql",
    title: "Media Móvil 3M (Ventana Deslizante)",
    microSummary: "Observa qué mes entra y cuál sale con ROWS BETWEEN 2 PRECEDING AND CURRENT ROW.",
    stepsCount: 5,
    logo: "/img/formation/sql.png",
    badge: "SQL · Ventana Deslizante",
    externalLabel: "Well-Structured Queries",
    externalUrl: "https://well-structured-queries.vercel.app/select/1?utm_source=sp_auto_dm",
  },
  {
    id: "pbi-filter-context",
    tutorialId: "pbi-filter-context",
    tool: "Power BI",
    category: "powerbi",
    title: "Contexto de Filtro en Modelo Estrella",
    microSummary: "Cómo dimCliente y dimProducto filtran fctVentas (1→*) antes de calcular SUM.",
    stepsCount: 4,
    logo: "/img/formation/4Powerbi.png",
    badge: "Power BI · DAX Base",
  },
  {
    id: "pbi-values-countrows",
    tutorialId: "pbi-values-countrows",
    tool: "Power BI",
    category: "powerbi",
    title: "VALUES + COUNTROWS (Conteo Distinto)",
    microSummary: "Cómo VALUES crea una tabla virtual sin duplicados y COUNTROWS la cuenta.",
    stepsCount: 4,
    logo: "/img/formation/4Powerbi.png",
    badge: "Power BI · Tablas Virtuales",
  },
  {
    id: "pbi-calculate",
    tutorialId: "pbi-calculate",
    tool: "Power BI",
    category: "powerbi",
    title: "CALCULATE Nivel 1: Modificar Filtro",
    microSummary: "Inyecta dimCliente[Continente] = \"Asia\" sobre el contexto actual de la matriz.",
    stepsCount: 4,
    logo: "/img/formation/4Powerbi.png",
    badge: "Power BI · CALCULATE",
  },
  {
    id: "python-excel-ventas",
    tutorialId: "python-excel-ventas",
    tool: "Python",
    category: "python",
    title: "Pandas con datos de Sesión 1 (V001–V006)",
    microSummary: "Filtra pedidos >= S/ 5,000, agrupa por Región (SUMAR.SI) y ordena el ranking.",
    stepsCount: 4,
    logo: "/img/formation/5Python.png",
    badge: "Python · Excel Sesión 1",
    externalLabel: "Abrir Python Tutor",
    externalUrl: "https://pythontutor.com/visualize.html#mode=display",
  },
];

export const TUTORIALS: TutorialData[] = [
  {
    id: "sql-window-sum",
    tool: "SQL",
    topicTag: "LOGICA_FUNCION_DE_VENTANA · SUM ACUMULADA",
    title: "Suma Acumulada con Función de Ventana",
    subtitle: "A diferencia de GROUP BY, OVER() acumula el monto fila a fila sin colapsar VentasMensuales.",
    pipeline: [
      "OVER()",
      "PARTITION BY",
      "ORDER BY",
      "Fila 1 (Ene)",
      "Fila 2 (Feb)",
      "Fila 3 (Mar)",
      "Fila 4 (Abr)",
    ],
    codeLines: [
      "SELECT Mes, Monto,",
      "  SUM(Monto) OVER (",
      "    ORDER BY Mes",
      "    ROWS UNBOUNDED PRECEDING AND CURRENT ROW",
      "  ) AS Acumulado",
      "FROM VentasMensuales;",
    ],
    sourceTitle: "Tabla origen: VentasMensuales",
    resultTitle: "Salida en memoria",
    externalLabel: "Probar en DSA Animator SQL",
    externalUrl: "https://dsaanimator.com/sql",
    courseHref: "/cursos/sql",
    courseLabel: "Ver curso SQL en vivo",
    steps: [
      {
        pill: "1. OVER()",
        pipelineIdx: 0,
        activeLines: [1, 5],
        transformLabel: "Alcance global (4 filas)",
        explain: "OVER() define el alcance de la ventana sobre todas las filas de VentasMensuales (Ene: 250, Feb: 200, Mar: 300, Abr: 250) sin reducir registros.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "Leída" },
          { cells: ["Feb", "200"], state: "ok", badge: "Leída" },
          { cells: ["Mar", "300"], state: "ok", badge: "Leída" },
          { cells: ["Abr", "250"], state: "ok", badge: "Leída" },
        ],
        sourceNote: "4 filas cargadas",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        resultRows: [
          { cells: ["Ene", "250"], state: "ok" },
          { cells: ["Feb", "200"], state: "ok" },
          { cells: ["Mar", "300"], state: "ok" },
          { cells: ["Abr", "250"], state: "ok" },
        ],
        resultNote: "Ventana global lista",
      },
      {
        pill: "2. PARTITION BY",
        pipelineIdx: 1,
        activeLines: [1],
        transformLabel: "1 partición única global",
        explain: "Al omitir PARTITION BY, todo el dataset actúa como un solo bloque lógico. Las 4 filas pertenecen a la misma partición.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "match", badge: "Bloque 1" },
          { cells: ["Feb", "200"], state: "match", badge: "Bloque 1" },
          { cells: ["Mar", "300"], state: "match", badge: "Bloque 1" },
          { cells: ["Abr", "250"], state: "match", badge: "Bloque 1" },
        ],
        sourceNote: "Sin subdivisión de grupos",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Partición", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "Única"], state: "match" },
          { cells: ["Feb", "200", "Única"], state: "match" },
          { cells: ["Mar", "300", "Única"], state: "match" },
          { cells: ["Abr", "250", "Única"], state: "match" },
        ],
        resultNote: "1 partición global",
      },
      {
        pill: "3. ORDER BY Mes",
        pipelineIdx: 2,
        activeLines: [2],
        transformLabel: "Orden cronológico Ene → Abr",
        explain: "ORDER BY Mes ordena las filas cronológicamente (Ene → Feb → Mar → Abr) para definir qué filas preceden a cada fila actual.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "dim" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "1°" },
          { cells: ["Feb", "200"], state: "ok", badge: "2°" },
          { cells: ["Mar", "300"], state: "ok", badge: "3°" },
          { cells: ["Abr", "250"], state: "ok", badge: "4°" },
        ],
        sourceNote: "Secuencia temporal ordenada",
        resultCols: [
          { name: "Pos", state: "new" },
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        resultRows: [
          { cells: ["1", "Ene", "250"], state: "ok" },
          { cells: ["2", "Feb", "200"], state: "ok" },
          { cells: ["3", "Mar", "300"], state: "ok" },
          { cells: ["4", "Abr", "250"], state: "ok" },
        ],
        resultNote: "Listo para evaluar el frame",
      },
      {
        pill: "4. Fila 1 (Ene)",
        pipelineIdx: 3,
        activeLines: [1, 3, 4],
        transformLabel: "[Ene] = 250",
        explain: "El frame UNBOUNDED PRECEDING AND CURRENT ROW evalúa la Fila 1 (Ene): suma solo [Ene] = 250. En Excel equivale a =SUM($C$8:C8).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "match", badge: "Actual" },
          { cells: ["Feb", "200"], state: "dim", badge: "Pendiente" },
          { cells: ["Mar", "300"], state: "dim", badge: "Pendiente" },
          { cells: ["Abr", "250"], state: "dim", badge: "Pendiente" },
        ],
        sourceNote: "Frame: Ene → Ene (1 fila)",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Frame", state: "new" },
          { name: "Acumulado", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "[Ene]", "250"], state: "new" },
          { cells: ["Feb", "200", "—", "—"], state: "dim" },
          { cells: ["Mar", "300", "—", "—"], state: "dim" },
          { cells: ["Abr", "250", "—", "—"], state: "dim" },
        ],
        resultNote: "Acumulado = 250",
      },
      {
        pill: "5. Fila 2 (Feb)",
        pipelineIdx: 4,
        activeLines: [1, 3, 4],
        transformLabel: "250 + 200 = 450",
        explain: "El cursor avanza a la Fila 2 (Feb): el frame se expande a [Ene + Feb] y suma 250 + 200 = 450. En Excel equivale a =SUM($C$8:C9).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "En frame" },
          { cells: ["Feb", "200"], state: "match", badge: "Actual" },
          { cells: ["Mar", "300"], state: "dim", badge: "Pendiente" },
          { cells: ["Abr", "250"], state: "dim", badge: "Pendiente" },
        ],
        sourceNote: "Frame: Ene → Feb (2 filas)",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Frame", state: "new" },
          { name: "Acumulado", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "[Ene]", "250"], state: "ok" },
          { cells: ["Feb", "200", "[Ene + Feb]", "450"], state: "new" },
          { cells: ["Mar", "300", "—", "—"], state: "dim" },
          { cells: ["Abr", "250", "—", "—"], state: "dim" },
        ],
        resultNote: "Acumulado = 450",
      },
      {
        pill: "6. Fila 3 (Mar)",
        pipelineIdx: 5,
        activeLines: [1, 3, 4],
        transformLabel: "250 + 200 + 300 = 750",
        explain: "Fila 3 (Mar, 300): el frame abarca 3 filas [Ene..Mar]. Suma 250 + 200 + 300 = 750 (=SUM($C$8:C10)).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "En frame" },
          { cells: ["Feb", "200"], state: "ok", badge: "En frame" },
          { cells: ["Mar", "300"], state: "match", badge: "Actual" },
          { cells: ["Abr", "250"], state: "dim", badge: "Pendiente" },
        ],
        sourceNote: "Frame: Ene → Mar (3 filas)",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Frame", state: "new" },
          { name: "Acumulado", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "[Ene]", "250"], state: "ok" },
          { cells: ["Feb", "200", "[Ene + Feb]", "450"], state: "ok" },
          { cells: ["Mar", "300", "[Ene..Mar]", "750"], state: "new" },
          { cells: ["Abr", "250", "—", "—"], state: "dim" },
        ],
        resultNote: "Acumulado = 750",
      },
      {
        pill: "7. Fila 4 (Abr)",
        pipelineIdx: 6,
        activeLines: [1, 3, 4],
        transformLabel: "250+200+300+250 = 1,000",
        explain: "Fila 4 (Abr, 250): el frame cubre las 4 filas [Ene..Abr] y cierra en 1,000 (=SUM($C$8:C11)). Las 4 filas mantienen su detalle original.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "En frame" },
          { cells: ["Feb", "200"], state: "ok", badge: "En frame" },
          { cells: ["Mar", "300"], state: "ok", badge: "En frame" },
          { cells: ["Abr", "250"], state: "match", badge: "Actual" },
        ],
        sourceNote: "Frame: Ene → Abr (4 filas)",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Frame", state: "new" },
          { name: "Acumulado", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "[Ene]", "250"], state: "ok" },
          { cells: ["Feb", "200", "[Ene + Feb]", "450"], state: "ok" },
          { cells: ["Mar", "300", "[Ene..Mar]", "750"], state: "ok" },
          { cells: ["Abr", "250", "[Ene..Abr]", "1,000"], state: "new" },
        ],
        resultNote: "Total acumulado: 1,000",
      },
    ],
  },
  {
    id: "sql-window-moving-avg",
    tool: "SQL",
    topicTag: "LOGICA_FUNCION_DE_VENTANA · MEDIA MOVIL",
    title: "Media Móvil 3M (Ventana Deslizante)",
    subtitle: "ROWS BETWEEN 2 PRECEDING AND CURRENT ROW toma la fila actual y máximo 2 anteriores.",
    pipeline: ["ORDER BY", "Fila 1 (Ene)", "Fila 2 (Feb)", "Fila 3 (Mar)", "Fila 4 (Abr)"],
    codeLines: [
      "SELECT Mes, Monto,",
      "  AVG(Monto) OVER (",
      "    ORDER BY Mes",
      "    ROWS BETWEEN 2 PRECEDING AND CURRENT ROW",
      "  ) AS Movil3M",
      "FROM VentasMensuales;",
    ],
    sourceTitle: "Tabla origen: VentasMensuales",
    resultTitle: "Ventana deslizante (Máx 3 filas)",
    externalLabel: "Ver Well-Structured Queries",
    externalUrl: "https://well-structured-queries.vercel.app/select/1?utm_source=sp_auto_dm",
    courseHref: "/cursos/sql",
    courseLabel: "Dominar Window Functions",
    steps: [
      {
        pill: "1. ORDER BY Mes",
        pipelineIdx: 0,
        activeLines: [2, 5],
        transformLabel: "Orden Ene → Abr · Máx 3 filas",
        explain: "El motor ordena VentasMensuales por Mes (Ene 250, Feb 200, Mar 300, Abr 250). A diferencia de UNBOUNDED, 2 PRECEDING limita la ventana a 3 períodos.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "1°" },
          { cells: ["Feb", "200"], state: "ok", badge: "2°" },
          { cells: ["Mar", "300"], state: "ok", badge: "3°" },
          { cells: ["Abr", "250"], state: "ok", badge: "4°" },
        ],
        sourceNote: "Partición única ordenada",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
          { name: "Movil3M", state: "dim" },
        ],
        resultRows: [
          { cells: ["Ene", "250", "pendiente"], state: "dim" },
          { cells: ["Feb", "200", "pendiente"], state: "dim" },
          { cells: ["Mar", "300", "pendiente"], state: "dim" },
          { cells: ["Abr", "250", "pendiente"], state: "dim" },
        ],
        resultNote: "Lista para deslizar",
      },
      {
        pill: "2. Fila 1 (Ene)",
        pipelineIdx: 1,
        activeLines: [1, 3, 4],
        transformLabel: "Entra Ene · 250 / 1 = 250",
        explain: "Fila 1 (Ene, 250): entra Ene. Al no existir filas previas, la ventana solo contiene [Ene: 250] → 250 / 1 = 250 (=AVERAGE(B8)).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "match", badge: "Entra Ene" },
          { cells: ["Feb", "200"], state: "dim", badge: "—" },
          { cells: ["Mar", "300"], state: "dim", badge: "—" },
          { cells: ["Abr", "250"], state: "dim", badge: "—" },
        ],
        sourceNote: "1 período en ventana",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Ventana activa", state: "new" },
          { name: "Movil3M", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "[Ene: 250]", "250"], state: "new" },
          { cells: ["Feb", "—", "—"], state: "dim" },
          { cells: ["Mar", "—", "—"], state: "dim" },
          { cells: ["Abr", "—", "—"], state: "dim" },
        ],
        resultNote: "Promedio: 250 / 1 = 250",
      },
      {
        pill: "3. Fila 2 (Feb)",
        pipelineIdx: 2,
        activeLines: [1, 3, 4],
        transformLabel: "Entra Feb · (250+200)/2 = 225",
        explain: "Fila 2 (Feb, 200): entra Feb y la ventana crece a 2 períodos [Ene: 250, Feb: 200] → (250 + 200) / 2 = 225 (=AVERAGE(B8:B9)).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "En ventana" },
          { cells: ["Feb", "200"], state: "match", badge: "Entra Feb" },
          { cells: ["Mar", "300"], state: "dim", badge: "—" },
          { cells: ["Abr", "250"], state: "dim", badge: "—" },
        ],
        sourceNote: "2 períodos en ventana",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Ventana activa", state: "new" },
          { name: "Movil3M", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "[Ene: 250]", "250"], state: "ok" },
          { cells: ["Feb", "[Ene: 250, Feb: 200]", "225"], state: "new" },
          { cells: ["Mar", "—", "—"], state: "dim" },
          { cells: ["Abr", "—", "—"], state: "dim" },
        ],
        resultNote: "Promedio: 450 / 2 = 225",
      },
      {
        pill: "4. Fila 3 (Mar)",
        pipelineIdx: 3,
        activeLines: [1, 3, 4],
        transformLabel: "Ventana llena · 750/3 = 250",
        explain: "Fila 3 (Mar, 300): entra Mar y la ventana alcanza su tope de 3 períodos [Ene: 250, Feb: 200, Mar: 300] → 750 / 3 = 250 (=AVERAGE(B8:B10)).",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "ok", badge: "En ventana" },
          { cells: ["Feb", "200"], state: "ok", badge: "En ventana" },
          { cells: ["Mar", "300"], state: "match", badge: "Entra Mar" },
          { cells: ["Abr", "250"], state: "dim", badge: "—" },
        ],
        sourceNote: "Ventana llena (3 períodos)",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Ventana activa", state: "new" },
          { name: "Movil3M", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "[Ene: 250]", "250"], state: "ok" },
          { cells: ["Feb", "[Ene: 250, Feb: 200]", "225"], state: "ok" },
          { cells: ["Mar", "[Ene: 250, Feb: 200, Mar: 300]", "250"], state: "new" },
          { cells: ["Abr", "—", "—"], state: "dim" },
        ],
        resultNote: "Promedio: 750 / 3 = 250",
      },
      {
        pill: "5. Fila 4 (Abr)",
        pipelineIdx: 4,
        activeLines: [1, 3, 4],
        transformLabel: "SALE Ene → ENTRA Abr",
        explain: "Fila 4 (Abr, 250): Ene supera las 2 precedentes y SALE de la ventana mientras ENTRA Abr. Quedan [Feb: 200, Mar: 300, Abr: 250] → 750 / 3 = 250.",
        sourceCols: [
          { name: "Mes", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["Ene", "250"], state: "out", badge: "SALE Ene" },
          { cells: ["Feb", "200"], state: "ok", badge: "En ventana" },
          { cells: ["Mar", "300"], state: "ok", badge: "En ventana" },
          { cells: ["Abr", "250"], state: "match", badge: "ENTRA Abr" },
        ],
        sourceNote: "Desliza: máx 3 períodos recientes",
        resultCols: [
          { name: "Mes", state: "active" },
          { name: "Ventana activa", state: "new" },
          { name: "Movil3M", state: "new" },
        ],
        resultRows: [
          { cells: ["Ene", "[Ene: 250]", "250"], state: "ok" },
          { cells: ["Feb", "[Ene: 250, Feb: 200]", "225"], state: "ok" },
          { cells: ["Mar", "[Ene: 250, Feb: 200, Mar: 300]", "250"], state: "ok" },
          { cells: ["Abr", "[Feb: 200, Mar: 300, Abr: 250]", "250"], state: "new" },
        ],
        resultNote: "Promedio: 750 / 3 = 250",
      },
    ],
  },
  {
    id: "pbi-filter-context",
    tool: "Power BI",
    topicTag: "1_EXPLICACION_CONTEXTO_DE_FILTRO · C1..C21",
    title: "Contexto de Filtro en Modelo Estrella (1→*)",
    subtitle: "Cómo dimCliente y dimProducto propagan filtros hacia fctVentas antes de sumar.",
    pipeline: ["Contexto Matriz", "Filtra ID_Cliente", "Filtra ID_Producto", "Medida SUM ($440)"],
    codeLines: [
      "-- Celda en Matriz: dimCliente[Genero] = \"M\" & dimProducto[Categoria] = \"Games and Toys\"",
      "Monto de Ventas =",
      "SUM(fctVentas[Monto de Venta])",
    ],
    sourceTitle: "Dimensiones (1) y Hechos (*)",
    resultTitle: "Estado filtrado en VertiPaq",
    courseHref: "/cursos/powerbi",
    courseLabel: "Ver curso Power BI en vivo",
    steps: [
      {
        pill: "1. Contexto en Matriz",
        pipelineIdx: 0,
        activeLines: [0],
        transformLabel: "Genero=\"M\" · Games & Toys",
        explain: "La celda de la Matriz fija 2 filtros: dimCliente[Genero] = \"M\" (quedan 5 clientes: 6, 8, 10, 12, 17) y dimProducto[Categoria] = \"Games and Toys\" (4 productos: 1727, 1743, 1753, 1790).",
        sourceCols: [
          { name: "Tabla", state: "active" },
          { name: "ID", state: "active" },
          { name: "Registro", state: "active" },
          { name: "Filtro", state: "active" },
        ],
        sourceRows: [
          { cells: ["dimCliente", "6, 8, 10, 12, 17", "Ruiz, Mehta, Carlson, Lu, Hill", "Genero = M"], state: "match", badge: "✓ Pasan 5" },
          { cells: ["dimCliente", "7, 9, 11, 16", "Alvarez, Verhoff, Suarez, Young", "Genero = F"], state: "out", badge: "× Salen 4" },
          { cells: ["dimProducto", "1727, 1743, 1753, 1790", "MGS Games (4 productos)", "Games and Toys"], state: "match", badge: "✓ Pasan 4" },
          { cells: ["dimProducto", "864..1870", "Computers / Cameras / Home", "Otras cat."], state: "out", badge: "× Salen 6" },
        ],
        sourceNote: "Hojas C7–C12 · Filtro en dimensiones",
        resultCols: [
          { name: "Dimensión", state: "active" },
          { name: "Columna filtrada", state: "active" },
          { name: "Llaves activas", state: "new" },
        ],
        resultRows: [
          { cells: ["dimCliente (1)", "Genero = \"M\"", "6, 8, 10, 12, 17"], state: "match" },
          { cells: ["dimProducto (1)", "Categoria = \"Games and Toys\"", "1727, 1743, 1753, 1790"], state: "match" },
        ],
        resultNote: "Contexto listo para propagar",
      },
      {
        pill: "2. Filtra ID_Cliente",
        pipelineIdx: 1,
        activeLines: [0],
        transformLabel: "Relación 1→* por ID_Cliente",
        explain: "El filtro viaja por dimCliente[ID_Cliente] (1) → fctVentas[ID_Cliente] (*). De las 21 ventas totales salen las de clientes F (7, 9, 11, 16) y quedan 12 filas.",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "dim" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "6 (Ruiz)", "1297", "$75"], state: "match", badge: "✓ Cli M" },
          { cells: ["307", "7 (Alvarez)", "1870", "$1,599"], state: "out", badge: "× Cli F" },
          { cells: ["307", "10 (Carlson)", "1753", "$89"], state: "match", badge: "✓ Cli M" },
          { cells: ["307", "12 (Lu)", "1753", "$267"], state: "match", badge: "✓ Cli M" },
          { cells: ["199", "16 (Young)", "1727", "$112"], state: "out", badge: "× Cli F" },
          { cells: ["199", "17 (Hill)", "1743", "$28"], state: "match", badge: "✓ Cli M" },
          { cells: ["199", "17 (Hill)", "1727", "$56"], state: "match", badge: "✓ Cli M" },
        ],
        sourceNote: "Hoja C14 · Muestra de fctVentas (21)",
        resultCols: [
          { name: "ID_Cliente", state: "active" },
          { name: "Filas en fctVentas", state: "new" },
        ],
        resultRows: [
          { cells: ["6 (Ruiz, Julio)", "3 filas (P1297, P904, P1870)"], state: "match" },
          { cells: ["8 (Mehta, Marco)", "1 fila (P1870)"], state: "match" },
          { cells: ["10 (Carlson, Shannon)", "4 filas (P1753, P1870, P864, P896)"], state: "match" },
          { cells: ["12 (Lu, Curtis)", "2 filas (P1753, P1870)"], state: "match" },
          { cells: ["17 (Hill, Wyatt)", "2 filas (P1743, P1727)"], state: "match" },
        ],
        resultNote: "12 filas activas tras cliente",
      },
      {
        pill: "3. Filtra ID_Producto",
        pipelineIdx: 2,
        activeLines: [0],
        transformLabel: "Relación 1→* por ID_Producto",
        explain: "Luego dimProducto[Categoria] = \"Games and Toys\" filtra las 12 filas: salen Cameras (1297), Computers (864..904) y Home Appliances (1870). Quedan 4 ventas.",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "6", "1297 (Cameras)", "$75"], state: "out", badge: "× Fuera" },
          { cells: ["307", "6", "1870 (Home Appl.)", "$3,198"], state: "out", badge: "× Fuera" },
          { cells: ["307", "10", "1753 (Games)", "$89"], state: "match", badge: "✓ Queda" },
          { cells: ["307", "12", "1753 (Games)", "$267"], state: "match", badge: "✓ Queda" },
          { cells: ["199", "17", "1743 (Games)", "$28"], state: "match", badge: "✓ Queda" },
          { cells: ["199", "17", "1727 (Games)", "$56"], state: "match", badge: "✓ Queda" },
        ],
        sourceNote: "Hoja C16 · Intersección de filtros",
        resultCols: [
          { name: "Tienda", state: "active" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "new" },
        ],
        resultRows: [
          { cells: ["307", "10", "1753", "$89"], state: "match" },
          { cells: ["307", "12", "1753", "$267"], state: "match" },
          { cells: ["199", "17", "1743", "$28"], state: "match" },
          { cells: ["199", "17", "1727", "$56"], state: "match" },
        ],
        resultNote: "4 transacciones visibles",
      },
      {
        pill: "4. Medida SUM",
        pipelineIdx: 3,
        activeLines: [1, 2],
        transformLabel: "SUM = 89+267+28+56 = $440",
        explain: "Con las 4 filas activas en fctVentas, DAX ejecuta SUM(fctVentas[Monto de Venta]) = $440 (hojas C19–C21: MAX $267, MIN $28, AVG $110, COUNTROWS 4).",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "dim" },
          { name: "ID_Prod", state: "dim" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "10", "1753", "$89"], state: "match", badge: "+89" },
          { cells: ["307", "12", "1753", "$267"], state: "match", badge: "+267" },
          { cells: ["199", "17", "1743", "$28"], state: "match", badge: "+28" },
          { cells: ["199", "17", "1727", "$56"], state: "match", badge: "+56" },
        ],
        sourceNote: "Hojas C19–C21 · Agregación DAX",
        resultCols: [
          { name: "Agregación", state: "active" },
          { name: "Resultado", state: "new" },
        ],
        resultRows: [
          { cells: ["SUM (Medida)", "$440"], state: "new" },
          { cells: ["MAX", "$267"], state: "ok" },
          { cells: ["MIN", "$28"], state: "ok" },
          { cells: ["AVERAGE", "$110"], state: "ok" },
          { cells: ["COUNTROWS", "4"], state: "ok" },
        ],
        resultNote: "Resultado exacto en Matriz",
      },
    ],
  },
  {
    id: "pbi-values-countrows",
    tool: "Power BI",
    topicTag: "EXPLICACION_VALUES_COUNTROWS · C1..C20",
    title: "VALUES + COUNTROWS (Conteo Distinto)",
    subtitle: "Cómo COUNTROWS(VALUES(fctVentas[ID_Producto])) cuenta productos únicos igual que DISTINCTCOUNT.",
    pipeline: ["Contexto (M, Computers)", "Filtra fctVentas", "VALUES (Virtual)", "COUNTROWS = 3"],
    codeLines: [
      "-- Contexto de filtro: Genero = \"M\" y Categoria = \"Computers\"",
      "Productos Distintos =",
      "COUNTROWS(",
      "  VALUES(fctVentas[ID_Producto])",
      ")",
    ],
    sourceTitle: "Contexto y tabla fctVentas",
    resultTitle: "Tabla virtual y conteo",
    courseHref: "/cursos/powerbi",
    courseLabel: "Aprender DAX en vivo",
    steps: [
      {
        pill: "1. Contexto (M, Computers)",
        pipelineIdx: 0,
        activeLines: [0],
        transformLabel: "Genero=\"M\" · Computers",
        explain: "Hojas C6–C7: la celda aplica dimCliente[Genero] = \"M\" (IDs 6, 8, 10, 12, 17) y dimProducto[Categoria] = \"Computers\" (IDs 864 Mouse, 896 Keyboard, 904 Hard Disk).",
        sourceCols: [
          { name: "ID_Prod", state: "active" },
          { name: "Producto", state: "active" },
          { name: "Categoria", state: "active" },
        ],
        sourceRows: [
          { cells: ["864", "Contoso Optical USB Mouse M45", "Computers"], state: "match", badge: "✓ Pasa" },
          { cells: ["896", "SV Keyboard E90 White", "Computers"], state: "match", badge: "✓ Pasa" },
          { cells: ["904", "SV 40GB Portable Hard Disk", "Computers"], state: "match", badge: "✓ Pasa" },
          { cells: ["1297", "Contoso USB Cable M250", "Cameras"], state: "out", badge: "× Fuera" },
          { cells: ["1870", "Contoso Washer & Dryer 21in", "Home Appl."], state: "out", badge: "× Fuera" },
        ],
        sourceNote: "dimProducto filtrada a Computers",
        resultCols: [
          { name: "Dimensión", state: "active" },
          { name: "IDs permitidos", state: "new" },
        ],
        resultRows: [
          { cells: ["dimCliente (Genero = M)", "6, 8, 10, 12, 17"], state: "match" },
          { cells: ["dimProducto (Computers)", "864, 896, 904"], state: "match" },
        ],
        resultNote: "3 productos posibles",
      },
      {
        pill: "2. Filtra fctVentas",
        pipelineIdx: 1,
        activeLines: [0],
        transformLabel: "Propagación 1→* hacia fctVentas",
        explain: "Hoja C8: el filtro viaja a fctVentas y deja las compras de Computers hechas por clientes M (Ruiz C6 compra 904; Carlson C10 compra 864 y 896). Chloe Young (C16, F) queda fuera.",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "6 (M)", "904", "$151.98"], state: "match", badge: "✓ Pasa" },
          { cells: ["307", "10 (M)", "864", "$101.98"], state: "match", badge: "✓ Pasa" },
          { cells: ["307", "10 (M)", "896", "$208.65"], state: "match", badge: "✓ Pasa" },
          { cells: ["199", "16 (F)", "904", "$75.99"], state: "out", badge: "× Cli F" },
        ],
        sourceNote: "Transacciones de Computers",
        resultCols: [
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "new" },
          { name: "Uds", state: "active" },
          { name: "Monto", state: "active" },
        ],
        resultRows: [
          { cells: ["6", "904", "2", "$151.98"], state: "match" },
          { cells: ["10", "864", "2", "$101.98"], state: "match" },
          { cells: ["10", "896", "5", "$208.65"], state: "match" },
        ],
        resultNote: "Filas activas en fctVentas",
      },
      {
        pill: "3. VALUES (Virtual)",
        pipelineIdx: 2,
        activeLines: [3],
        transformLabel: "3.1 VALUES crea tabla única",
        explain: "Hojas C12–C13: VALUES(fctVentas[ID_Producto]) genera una tabla virtual de 1 columna eliminando duplicados ({904, 864, 896}).",
        sourceCols: [
          { name: "Transacción", state: "dim" },
          { name: "ID_Producto", state: "active" },
        ],
        sourceRows: [
          { cells: ["T307 · Cli 6", "904"], state: "match", badge: "Único" },
          { cells: ["T307 · Cli 10", "864"], state: "match", badge: "Único" },
          { cells: ["T307 · Cli 10", "896"], state: "match", badge: "Único" },
        ],
        sourceNote: "Columna fctVentas[ID_Producto]",
        resultCols: [{ name: "ID_Producto (Tabla Virtual)", state: "new" }],
        resultRows: [
          { cells: ["904"], state: "new" },
          { cells: ["864"], state: "new" },
          { cells: ["896"], state: "new" },
        ],
        resultNote: "3 valores distintos",
      },
      {
        pill: "4. COUNTROWS = 3",
        pipelineIdx: 3,
        activeLines: [1, 2, 4],
        transformLabel: "3.2 COUNTROWS = 3 (= DISTINCTCOUNT)",
        explain: "Hojas C14–C20: COUNTROWS cuenta las filas de la tabla virtual y devuelve 3. En la fila Total (contexto vacío, C18–C19) VALUES devuelve los 10 productos únicos.",
        sourceCols: [{ name: "ID_Producto (VALUES)", state: "active" }],
        sourceRows: [
          { cells: ["904"], state: "ok", badge: "Fila 1" },
          { cells: ["864"], state: "ok", badge: "Fila 2" },
          { cells: ["896"], state: "ok", badge: "Fila 3" },
        ],
        sourceNote: "Tabla virtual en memoria",
        resultCols: [
          { name: "Celda en Matriz", state: "active" },
          { name: "Medida DAX", state: "active" },
          { name: "Resultado", state: "new" },
        ],
        resultRows: [
          { cells: ["M + Computers", "COUNTROWS(VALUES(...))", "3"], state: "new" },
          { cells: ["Total (Vacío, C18-19)", "DISTINCTCOUNT(...)", "10"], state: "ok" },
        ],
        resultNote: "Equivale a DISTINCTCOUNT",
      },
    ],
  },
  {
    id: "pbi-calculate",
    tool: "Power BI",
    topicTag: "EXPLICACION_CALCULATE_NIVEL_1 · C1..C12",
    title: "CALCULATE: Modificando el Contexto",
    subtitle: "Cómo CALCULATE inyecta dimCliente[Continente] = \"Asia\" antes de evaluar [Monto de Ventas].",
    pipeline: ["Contexto Matriz", "Filtro CALCULATE", "Filtra fctVentas", "Evalúa $356"],
    codeLines: [
      "Monto de Ventas Asia =",
      "CALCULATE(",
      "  [Monto de Ventas],",
      "  dimCliente[Continente] = \"Asia\"",
      ")",
    ],
    sourceTitle: "Contexto externo → CALCULATE",
    resultTitle: "Contexto modificado y medida",
    courseHref: "/cursos/powerbi",
    courseLabel: "Dominar CALCULATE en vivo",
    steps: [
      {
        pill: "1. Contexto Matriz",
        pipelineIdx: 0,
        activeLines: [0],
        transformLabel: "Genero=\"M\" · Games & Toys",
        explain: "Hojas C5–C8: la matriz arranca filtrando Genero = \"M\" (5 clientes: 17 en America y 8, 12, 6, 10 en Asia) y Categoria = \"Games and Toys\" (4 ventas: $89, $267, $28, $56).",
        sourceCols: [
          { name: "ID_Cli", state: "active" },
          { name: "Nombre", state: "active" },
          { name: "Continente", state: "active" },
          { name: "Pais", state: "dim" },
        ],
        sourceRows: [
          { cells: ["17", "Hill, Wyatt", "America", "United States"], state: "ok", badge: "Externo" },
          { cells: ["8", "Mehta, Marco", "Asia", "Australia"], state: "ok", badge: "Externo" },
          { cells: ["12", "Lu, Curtis", "Asia", "Australia"], state: "ok", badge: "Externo" },
          { cells: ["6", "Ruiz, Julio", "Asia", "Australia"], state: "ok", badge: "Externo" },
          { cells: ["10", "Carlson, Shannon", "Asia", "Australia"], state: "ok", badge: "Externo" },
        ],
        sourceNote: "dimCliente con Genero = M",
        resultCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "active" },
        ],
        resultRows: [
          { cells: ["307", "10", "1753", "$89"], state: "ok" },
          { cells: ["307", "12", "1753", "$267"], state: "ok" },
          { cells: ["199", "17", "1743", "$28"], state: "ok" },
          { cells: ["199", "17", "1727", "$56"], state: "ok" },
        ],
        resultNote: "4 ventas antes de CALCULATE ($440)",
      },
      {
        pill: "2. Filtro CALCULATE",
        pipelineIdx: 1,
        activeLines: [1, 3, 4],
        transformLabel: "+ Continente = \"Asia\"",
        explain: "Hoja C9: CALCULATE añade dimCliente[Continente] = \"Asia\" al contexto de filtro. El cliente 17 (Hill, Wyatt · America) queda excluido.",
        sourceCols: [
          { name: "ID_Cli", state: "active" },
          { name: "Nombre", state: "active" },
          { name: "Continente", state: "active" },
        ],
        sourceRows: [
          { cells: ["17", "Hill, Wyatt", "America"], state: "out", badge: "× America" },
          { cells: ["8", "Mehta, Marco", "Asia"], state: "match", badge: "✓ Asia" },
          { cells: ["12", "Lu, Curtis", "Asia"], state: "match", badge: "✓ Asia" },
          { cells: ["6", "Ruiz, Julio", "Asia"], state: "match", badge: "✓ Asia" },
          { cells: ["10", "Carlson, Shannon", "Asia"], state: "match", badge: "✓ Asia" },
        ],
        sourceNote: "Filtro inyectado en dimCliente",
        resultCols: [
          { name: "ID_Cli", state: "active" },
          { name: "Nombre", state: "active" },
          { name: "Continente", state: "new" },
        ],
        resultRows: [
          { cells: ["8", "Mehta, Marco", "Asia"], state: "match" },
          { cells: ["12", "Lu, Curtis", "Asia"], state: "match" },
          { cells: ["6", "Ruiz, Julio", "Asia"], state: "match" },
          { cells: ["10", "Carlson, Shannon", "Asia"], state: "match" },
        ],
        resultNote: "4 clientes Asia activos",
      },
      {
        pill: "3. Filtra fctVentas",
        pipelineIdx: 2,
        activeLines: [2],
        transformLabel: "Salen ventas de America",
        explain: "Hoja C10: el nuevo contexto se propaga a fctVentas. Salen las 2 transacciones de Wyatt ($28 y $56) y permanecen solo las 2 ventas de Asia.",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "10 (Asia)", "1753", "$89"], state: "match", badge: "✓ Queda" },
          { cells: ["307", "12 (Asia)", "1753", "$267"], state: "match", badge: "✓ Queda" },
          { cells: ["199", "17 (America)", "1743", "$28"], state: "out", badge: "× Sale" },
          { cells: ["199", "17 (America)", "1727", "$56"], state: "out", badge: "× Sale" },
        ],
        sourceNote: "Propagación 1→* actualizada",
        resultCols: [
          { name: "Tienda", state: "active" },
          { name: "ID_Cli", state: "active" },
          { name: "ID_Prod", state: "active" },
          { name: "Monto", state: "new" },
        ],
        resultRows: [
          { cells: ["307", "10", "1753", "$89"], state: "match" },
          { cells: ["307", "12", "1753", "$267"], state: "match" },
        ],
        resultNote: "2 filas finales en fctVentas",
      },
      {
        pill: "4. Evalúa $356",
        pipelineIdx: 3,
        activeLines: [0, 1, 2],
        transformLabel: "SUM(89 + 267) = $356",
        explain: "Hojas C11–C12: CALCULATE evalúa [Monto de Ventas] sobre las 2 filas activas: $89 + $267 = $356 (celda H20 en el Excel).",
        sourceCols: [
          { name: "Tienda", state: "dim" },
          { name: "ID_Cli", state: "dim" },
          { name: "ID_Prod", state: "dim" },
          { name: "Monto", state: "active" },
        ],
        sourceRows: [
          { cells: ["307", "10", "1753", "$89"], state: "match", badge: "+89" },
          { cells: ["307", "12", "1753", "$267"], state: "match", badge: "+267" },
        ],
        sourceNote: "Contexto final de evaluación",
        resultCols: [
          { name: "Medida en Matriz", state: "active" },
          { name: "Resultado", state: "new" },
        ],
        resultRows: [
          { cells: ["[Monto de Ventas] (Sin CALCULATE)", "$440"], state: "dim" },
          { cells: ["[Monto de Ventas Asia] (CALCULATE)", "$356"], state: "new" },
        ],
        resultNote: "Resultado exacto: $356",
      },
    ],
  },
  {
    id: "python-excel-ventas",
    tool: "Python",
    topicTag: "Practica_Excel_Sesion1_SOLUCION · 3_Rangos",
    title: "Pandas paso a paso con datos reales de Ventas",
    subtitle: "Mismo dataset real de Practica_Excel_Sesion1 (V001–V006) ejecutado línea por línea.",
    pipeline: ["read_excel", "Filtro >= 5000", "groupby", "sort_values"],
    codeLines: [
      'df = pd.read_excel("Practica_Excel_Sesion1.xlsx", sheet_name="3_Rangos")',
      'df_top = df[df["Total"] >= 5000]',
      'res = df_top.groupby("Region", as_index=False)["Total"].sum()',
      'res = res.sort_values("Total", ascending=False)',
    ],
    sourceTitle: "DataFrame en memoria (df)",
    resultTitle: "Salida del DataFrame",
    externalLabel: "Probar en Python Tutor",
    externalUrl: "https://pythontutor.com/visualize.html#mode=display",
    courseHref: "/cursos/python",
    courseLabel: "Ver curso Python en vivo",
    steps: [
      {
        pill: "1. read_excel",
        pipelineIdx: 0,
        activeLines: [0],
        transformLabel: "Carga pedidos V001–V006",
        explain: "Carga los registros reales V001 a V006 de Practica_Excel_Sesion1_SOLUCION.xlsx (hoja 3_Rangos) con Región, Producto, Cantidad y Total (S/).",
        sourceCols: [
          { name: "ID", state: "active" },
          { name: "Region", state: "active" },
          { name: "Producto", state: "active" },
          { name: "Cant", state: "active" },
          { name: "Total", state: "active" },
        ],
        sourceRows: [
          { cells: ["V001", "Sur", "Teclado", "7", "756.0"], state: "ok", badge: "idx 0" },
          { cells: ["V002", "Norte", "Laptop", "9", "25,200.0"], state: "ok", badge: "idx 1" },
          { cells: ["V003", "Norte", "Teclado", "9", "1,080.0"], state: "ok", badge: "idx 2" },
          { cells: ["V004", "Norte", "Tablet", "7", "9,642.5"], state: "ok", badge: "idx 3" },
          { cells: ["V005", "Sur", "Laptop", "2", "5,040.0"], state: "ok", badge: "idx 4" },
          { cells: ["V006", "Norte", "Mouse", "10", "650.0"], state: "ok", badge: "idx 5" },
        ],
        sourceNote: "6 pedidos cargados en df",
        resultCols: [
          { name: "Variable", state: "active" },
          { name: "Tipo", state: "active" },
          { name: "Shape", state: "new" },
        ],
        resultRows: [{ cells: ["df", "DataFrame", "(6, 5)"], state: "new" }],
        resultNote: "Objeto listo en RAM",
      },
      {
        pill: "2. Filtro >= 5000",
        pipelineIdx: 1,
        activeLines: [1],
        transformLabel: "df[\"Total\"] >= 5000",
        explain: "La máscara booleana conserva pedidos >= S/ 5,000: V002 (25,200), V004 (9,642.5) y V005 (5,040). Salen Teclados y Mouse.",
        sourceCols: [
          { name: "ID", state: "dim" },
          { name: "Region", state: "dim" },
          { name: "Producto", state: "dim" },
          { name: "Total", state: "active" },
        ],
        sourceRows: [
          { cells: ["V001", "Sur", "Teclado", "756.0"], state: "out", badge: "False" },
          { cells: ["V002", "Norte", "Laptop", "25,200.0"], state: "match", badge: "True" },
          { cells: ["V003", "Norte", "Teclado", "1,080.0"], state: "out", badge: "False" },
          { cells: ["V004", "Norte", "Tablet", "9,642.5"], state: "match", badge: "True" },
          { cells: ["V005", "Sur", "Laptop", "5,040.0"], state: "match", badge: "True" },
          { cells: ["V006", "Norte", "Mouse", "650.0"], state: "out", badge: "False" },
        ],
        sourceNote: "Máscara booleana aplicada",
        resultCols: [
          { name: "ID", state: "active" },
          { name: "Region", state: "active" },
          { name: "Producto", state: "active" },
          { name: "Total", state: "new" },
        ],
        resultRows: [
          { cells: ["V002", "Norte", "Laptop", "25,200.0"], state: "match" },
          { cells: ["V004", "Norte", "Tablet", "9,642.5"], state: "match" },
          { cells: ["V005", "Sur", "Laptop", "5,040.0"], state: "match" },
        ],
        resultNote: "df_top tiene (3, 4)",
      },
      {
        pill: "3. groupby",
        pipelineIdx: 2,
        activeLines: [2],
        transformLabel: "Equivale a SUMAR.SI(Region)",
        explain: "Agrupa df_top por Region y suma Total (equivalente a SUMAR.SI en la hoja 3_Rangos). Norte suma 25,200 + 9,642.5 = 34,842.5.",
        sourceCols: [
          { name: "Region", state: "active" },
          { name: "Pedidos", state: "active" },
        ],
        sourceRows: [
          { cells: ["Norte", "25,200.0 + 9,642.5"], state: "match", badge: "2 filas" },
          { cells: ["Sur", "5,040.0"], state: "ok", badge: "1 fila" },
        ],
        sourceNote: "Agrupación por Region",
        resultCols: [
          { name: "Region", state: "new" },
          { name: "Total", state: "new" },
        ],
        resultRows: [
          { cells: ["Norte", "34,842.5"], state: "match" },
          { cells: ["Sur", "5,040.0"], state: "ok" },
        ],
        resultNote: "res tiene (2, 2)",
      },
      {
        pill: "4. sort_values",
        pipelineIdx: 3,
        activeLines: [3],
        transformLabel: "Orden descendente (Total)",
        explain: "Ordena de mayor a menor Total (ascending=False), dejando a Norte arriba con S/ 34,842.50.",
        sourceCols: [
          { name: "Region", state: "active" },
          { name: "Total", state: "active" },
        ],
        sourceRows: [
          { cells: ["Norte", "34,842.5"], state: "match", badge: "1°" },
          { cells: ["Sur", "5,040.0"], state: "ok", badge: "2°" },
        ],
        sourceNote: "ascending=False",
        resultCols: [
          { name: "Region", state: "active" },
          { name: "Total (S/)", state: "new" },
        ],
        resultRows: [
          { cells: ["Norte", "S/ 34,842.50"], state: "new" },
          { cells: ["Sur", "S/ 5,040.00"], state: "ok" },
        ],
        resultNote: "Listo para reporte o Excel",
      },
    ],
  },
];
