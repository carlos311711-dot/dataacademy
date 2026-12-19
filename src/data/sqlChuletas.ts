export type SqlLevel = "basico" | "intermedio" | "avanzado";
export type CellHighlight = "ok" | "match" | "enter" | "out" | "dim" | "null";

export type PerfilUsuario =
  | "Tengo experiencia en datos"
  | "Estoy trabajando actualmente"
  | "Empiezo desde 0";

export const LEAD_ENDPOINT_URL =
  "https://script.google.com/macros/s/AKfycbxs8yj05UtNKgcpLJ2rqPCNKFnCXMN7umvYLepQm-UrRteDTyO00D7fE71E9v9ZecAI/exec";

export const SQL_LEAD_SITUATIONS: readonly PerfilUsuario[] = [
  "Tengo experiencia en datos",
  "Estoy trabajando actualmente",
  "Empiezo desde 0",
] as const;

export interface SqlCol {
  name: string;
  state?: "active" | "dim" | "new";
}

export interface SqlRow {
  cells: string[];
  state?: CellHighlight;
  badge?: string;
  inspect: string;
}

export interface SqlStep {
  pill: string;
  pipelineIdx: number;
  activeLines: number[];
  transformLabel: string;
  explain: string;
  sourceCols: SqlCol[];
  sourceRows: SqlRow[];
  sourceNote: string;
  resultCols: SqlCol[];
  resultRows: SqlRow[];
  resultNote: string;
  /** Si true, requiere desbloqueo de Lead Gate antes de entrar a este paso */
  locked?: boolean;
  /** Vista especial lado a lado para JOINs */
  joinView?: {
    leftTitle: string;
    leftCols: SqlCol[];
    leftRows: SqlRow[];
    rightTitle: string;
    rightCols: SqlCol[];
    rightRows: SqlRow[];
  };
}

export interface SqlPreset {
  id: string;
  label: string;
  codeLines: string[];
  pipeline: string[];
  sourceTitle: string;
  resultTitle: string;
  /** Si true, la variante completa requiere Lead Gate */
  locked?: boolean;
  steps: SqlStep[];
}

export interface SqlQuiz {
  question: string;
  options: string[];
  correctIdx: number;
  feedbackOk: string;
  feedbackErr: string;
}

export interface SqlChuletaClass {
  id: string;
  classNum: number;
  classTag: string;
  level: SqlLevel;
  levelLabel: "Básico" | "Intermedio" | "Avanzado";
  database: "BD_DONA_IRENE" | "BD_BANCO" | "BD_DONA_IRENE · BD_BANCO";
  datasetTag: string;
  title: string;
  shortDesc: string;
  conceptSubtitle: string;
  /** Si true, la tarjeta completa requiere Lead Gate para abrirse */
  lockedByDefault: boolean;
  /** Etiqueta de acceso visible en la tarjeta */
  accessLabel: string;
  presets: SqlPreset[];
  quiz: SqlQuiz;
}

// =========================================================================
// DATASET COMPARTIDO 1: BD_DONA_IRENE -> Ventas_Diarias (6 registros reales)
// =========================================================================
const VENTAS_COLS: SqlCol[] = [
  { name: "ID", state: "active" },
  { name: "Cliente", state: "active" },
  { name: "Ciudad", state: "active" },
  { name: "Producto", state: "active" },
  { name: "Categoría", state: "active" },
  { name: "P.Unit", state: "active" },
  { name: "Total", state: "active" },
  { name: "Stock", state: "active" },
];

const ventasBaseRows = (
  evalFn: (id: number) => { state: CellHighlight; badge: string; inspect: string },
): SqlRow[] => {
  const raw: [number, string, string, string, string, string, string, string][] = [
    [1, "Luis Ramirez", "Lima", "Coca Cola 3L", "Bebidas", "12.50", "25.00", "Normal"],
    [2, "Luis Ramirez", "Lima", "Galletas Oreo", "Snacks", "2.50", "10.00", "Normal"],
    [3, "Ana Torres", "Callao", "Arroz Costeño 5kg", "Abarrotes", "22.00", "22.00", "Bajo"],
    [5, "Pedro Castillo", "Lima", "Leche Gloria Azul", "Lácteos", "4.20", "25.20", "Normal"],
    [7, "Sofia Mendez", "Arequipa", "Yogurt Fresa 1L", "Lácteos", "6.50", "19.50", "Bajo"],
    [9, "Juan Perez", "Lima", "Panetón D'Onofrio", "Snacks", "25.00", "50.00", "Normal"],
  ];
  return raw.map(([id, cli, ciu, prod, cat, pu, tot, stk]) => {
    const ev = evalFn(id);
    return {
      cells: [String(id), cli, ciu, prod, cat, pu, tot, stk],
      state: ev.state,
      badge: ev.badge,
      inspect: ev.inspect,
    };
  });
};

// =========================================================================
// DATASET COMPARTIDO 2: BD_BANCO -> TB_CLIENTE_PERFIL (Clase 02 & Clase 03)
// =========================================================================
const BANCO_C2_COLS: SqlCol[] = [
  { name: "CODIGO", state: "active" },
  { name: "SEXO", state: "active" },
  { name: "INGRESO", state: "active" },
  { name: "COD_SEGMENTO", state: "active" },
];

const BANCO_C3_COLS: SqlCol[] = [
  { name: "CODIGO", state: "active" },
  { name: "COD_AGENCIA", state: "active" },
  { name: "COD_SEGMENTO", state: "active" },
  { name: "INGRESO", state: "active" },
];

export const SQL_CHULETA_CLASSES: SqlChuletaClass[] = [
  // =========================================================================
  // CLASE 01 (ACCESO LIBRE) — FUNDAMENTOS, SELECT Y ORDEN DE EJECUCIÓN SQL
  // =========================================================================
  {
    id: "clase-01-fundamentos",
    classNum: 1,
    classTag: "Clase 01",
    level: "basico",
    levelLabel: "Básico",
    database: "BD_DONA_IRENE",
    datasetTag: "BD_DONA_IRENE · Ventas_Diarias",
    title: "Fundamentos, SELECT y Filtros",
    shortDesc:
      "Orden lógico real (FROM → WHERE → SELECT → ORDER BY → LIMIT), operador IN y cálculos con alias.",
    conceptSubtitle:
      "Aprende el orden real en que el motor SQL procesa tu consulta en lugar del orden en que la escribes.",
    lockedByDefault: false,
    accessLabel: "Acceso libre",
    presets: [
      {
        id: "c1-lima-top2",
        label: "Lima > S/ 24 (Top 2)",
        pipeline: ["FROM", "WHERE", "SELECT", "ORDER BY", "LIMIT 2"],
        codeLines: [
          "SELECT Cliente_Nombre, Producto_Nombre, Total_Pagar",
          "FROM Ventas_Diarias",
          "WHERE Cliente_Ciudad = 'Lima' AND Total_Pagar > 24",
          "ORDER BY Total_Pagar DESC",
          "LIMIT 2;",
        ],
        sourceTitle: "Tabla origen: Ventas_Diarias",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM",
            pipelineIdx: 0,
            activeLines: [1],
            transformLabel: "Carga 6 filas base",
            explain:
              "El motor siempre empieza en FROM Ventas_Diarias: carga las 6 filas completas en memoria antes de evaluar cualquier filtro o columna.",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) => ({
              state: "ok",
              badge: "Leída",
              inspect: `Fila #${id} cargada desde Ventas_Diarias en memoria para iniciar el pipeline.`,
            })),
            sourceNote: "6 filas en BD_DONA_IRENE",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Cliente", state: "active" },
              { name: "Ciudad", state: "active" },
              { name: "Total", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Luis Ramirez", "Lima", "25.00"], state: "ok", inspect: "Fila #1 cargada." },
              { cells: ["2", "Luis Ramirez", "Lima", "10.00"], state: "ok", inspect: "Fila #2 cargada." },
              { cells: ["3", "Ana Torres", "Callao", "22.00"], state: "ok", inspect: "Fila #3 cargada." },
              { cells: ["5", "Pedro Castillo", "Lima", "25.20"], state: "ok", inspect: "Fila #5 cargada." },
              { cells: ["7", "Sofia Mendez", "Arequipa", "19.50"], state: "ok", inspect: "Fila #7 cargada." },
              { cells: ["9", "Juan Perez", "Lima", "50.00"], state: "ok", inspect: "Fila #9 cargada." },
            ],
            resultNote: "6 filas en memoria",
          },
          {
            pill: "2. WHERE",
            pipelineIdx: 1,
            activeLines: [2],
            transformLabel: "Ciudad = 'Lima' AND Total > 24",
            explain:
              "Evalúa ambas condiciones fila por fila. Superan el filtro #1 (25.00), #5 (25.20) y #9 (50.00). Salen #2 (Total 10.00), #3 (Callao) y #7 (Arequipa).",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) => {
              if (id === 1) return { state: "match", badge: "✓ Pasa", inspect: "Fila #1 pasa: Ciudad='Lima' (TRUE) AND Total=25.00 > 24 (TRUE)." };
              if (id === 5) return { state: "match", badge: "✓ Pasa", inspect: "Fila #5 pasa: Ciudad='Lima' (TRUE) AND Total=25.20 > 24 (TRUE)." };
              if (id === 9) return { state: "match", badge: "✓ Pasa", inspect: "Fila #9 pasa: Ciudad='Lima' (TRUE) AND Total=50.00 > 24 (TRUE)." };
              if (id === 2) return { state: "out", badge: "× Total<=24", inspect: "Fila #2 descartada: es de Lima, pero Total_Pagar = 10.00 no supera 24." };
              if (id === 3) return { state: "out", badge: "× Callao", inspect: "Fila #3 descartada: Cliente_Ciudad = 'Callao' (no es 'Lima')." };
              return { state: "out", badge: "× Arequipa", inspect: "Fila #7 descartada: Cliente_Ciudad = 'Arequipa' y Total = 19.50." };
            }),
            sourceNote: "3 pasan · 3 descartadas",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Cliente", state: "active" },
              { name: "Producto", state: "active" },
              { name: "Total", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Luis Ramirez", "Coca Cola 3L", "25.00"], state: "match", inspect: "Supera el WHERE." },
              { cells: ["5", "Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "match", inspect: "Supera el WHERE." },
              { cells: ["9", "Juan Perez", "Panetón D'Onofrio", "50.00"], state: "match", inspect: "Supera el WHERE." },
            ],
            resultNote: "3 filas supervivientes",
          },
          {
            pill: "3. SELECT",
            pipelineIdx: 2,
            activeLines: [0],
            transformLabel: "Proyecta 3 columnas",
            explain:
              "Recién ahora se ejecuta SELECT: proyecta únicamente Cliente_Nombre, Producto_Nombre y Total_Pagar, descartando el resto de columnas.",
            sourceCols: VENTAS_COLS.map((c) => ({
              name: c.name,
              state: ["Cliente", "Producto", "Total"].includes(c.name) ? "active" : "dim",
            })),
            sourceRows: ventasBaseRows((id) =>
              [1, 5, 9].includes(id)
                ? { state: "ok", badge: "Proyectada", inspect: `Fila #${id}: solo pasan las 3 columnas elegidas en SELECT.` }
                : { state: "dim", badge: "Excluida", inspect: `Fila #${id} ya fue descartada en WHERE.` },
            ),
            sourceNote: "Solo 3 columnas proyectadas",
            resultCols: [
              { name: "Cliente_Nombre", state: "new" },
              { name: "Producto_Nombre", state: "new" },
              { name: "Total_Pagar", state: "new" },
            ],
            resultRows: [
              { cells: ["Luis Ramirez", "Coca Cola 3L", "25.00"], state: "ok", inspect: "Proyección lista (aún sin ordenar)." },
              { cells: ["Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "ok", inspect: "Proyección lista (aún sin ordenar)." },
              { cells: ["Juan Perez", "Panetón D'Onofrio", "50.00"], state: "ok", inspect: "Proyección lista (aún sin ordenar)." },
            ],
            resultNote: "3 filas · 3 columnas",
          },
          {
            pill: "4. ORDER BY",
            pipelineIdx: 3,
            activeLines: [3],
            transformLabel: "Ordena Total DESC",
            explain:
              "Ordena las 3 filas resultantes de mayor a menor Total_Pagar: 50.00 (Juan Perez) → 25.20 (Pedro Castillo) → 25.00 (Luis Ramirez).",
            sourceCols: [
              { name: "Cliente_Nombre", state: "active" },
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "new" },
            ],
            sourceRows: [
              { cells: ["Luis Ramirez", "Coca Cola 3L", "25.00"], state: "ok", badge: "3°", inspect: "25.00 pasa al 3er lugar." },
              { cells: ["Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "ok", badge: "2°", inspect: "25.20 sube al 2do lugar." },
              { cells: ["Juan Perez", "Panetón D'Onofrio", "50.00"], state: "match", badge: "1°", inspect: "50.00 sube al 1er lugar." },
            ],
            sourceNote: "Comparación por Total_Pagar DESC",
            resultCols: [
              { name: "Cliente_Nombre", state: "active" },
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "new" },
            ],
            resultRows: [
              { cells: ["Juan Perez", "Panetón D'Onofrio", "50.00"], state: "match", inspect: "1° puesto: S/ 50.00." },
              { cells: ["Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "match", inspect: "2° puesto: S/ 25.20." },
              { cells: ["Luis Ramirez", "Coca Cola 3L", "25.00"], state: "ok", inspect: "3° puesto: S/ 25.00." },
            ],
            resultNote: "3 filas ordenadas",
          },
          {
            pill: "5. LIMIT 2",
            pipelineIdx: 4,
            activeLines: [4],
            transformLabel: "Top 2 final",
            explain:
              "Trunca la salida conservando únicamente los 2 primeros registros (Juan Perez con 50.00 y Pedro Castillo con 25.20). Luis Ramirez queda fuera del Top 2.",
            sourceCols: [
              { name: "Cliente_Nombre", state: "active" },
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "active" },
            ],
            sourceRows: [
              { cells: ["Juan Perez", "Panetón D'Onofrio", "50.00"], state: "match", badge: "✓ Top 1", inspect: "Incluido en LIMIT 2." },
              { cells: ["Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "match", badge: "✓ Top 2", inspect: "Incluido en LIMIT 2." },
              { cells: ["Luis Ramirez", "Coca Cola 3L", "25.00"], state: "out", badge: "× Cortado", inspect: "Descartado por LIMIT 2." },
            ],
            sourceNote: "Corte final en 2 registros",
            resultCols: [
              { name: "Cliente_Nombre", state: "active" },
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "new" },
            ],
            resultRows: [
              { cells: ["Juan Perez", "Panetón D'Onofrio", "50.00"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["Pedro Castillo", "Leche Gloria Azul", "25.20"], state: "enter", inspect: "Resultado final #2." },
            ],
            resultNote: "Resultado final: 2 filas",
          },
        ],
      },
      {
        id: "c1-in-operator",
        label: "IN ('Bebidas','Snacks')",
        pipeline: ["FROM", "WHERE IN", "SELECT", "ORDER BY"],
        codeLines: [
          "SELECT Producto_Nombre, Categoria, Precio_Unitario",
          "FROM Ventas_Diarias",
          "WHERE Categoria IN ('Bebidas', 'Snacks')",
          "ORDER BY Precio_Unitario DESC;",
        ],
        sourceTitle: "Tabla origen: Ventas_Diarias",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM",
            pipelineIdx: 0,
            activeLines: [1],
            transformLabel: "Carga 6 filas base",
            explain: "Carga las 6 filas completas de Ventas_Diarias antes de evaluar la lista de categorías.",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) => ({
              state: "ok",
              badge: "Leída",
              inspect: `Fila #${id} cargada en memoria.`,
            })),
            sourceNote: "6 filas base",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Producto", state: "active" },
              { name: "Categoría", state: "active" },
              { name: "P.Unit", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Coca Cola 3L", "Bebidas", "12.50"], state: "ok", inspect: "Fila #1 cargada." },
              { cells: ["2", "Galletas Oreo", "Snacks", "2.50"], state: "ok", inspect: "Fila #2 cargada." },
              { cells: ["3", "Arroz Costeño 5kg", "Abarrotes", "22.00"], state: "ok", inspect: "Fila #3 cargada." },
              { cells: ["5", "Leche Gloria Azul", "Lácteos", "4.20"], state: "ok", inspect: "Fila #5 cargada." },
              { cells: ["7", "Yogurt Fresa 1L", "Lácteos", "6.50"], state: "ok", inspect: "Fila #7 cargada." },
              { cells: ["9", "Panetón D'Onofrio", "Snacks", "25.00"], state: "ok", inspect: "Fila #9 cargada." },
            ],
            resultNote: "6 filas en memoria",
          },
          {
            pill: "2. WHERE IN",
            pipelineIdx: 1,
            activeLines: [2],
            transformLabel: "Categoria IN ('Bebidas','Snacks')",
            explain:
              "Compara Categoria contra el conjunto ('Bebidas', 'Snacks') sin repetir múltiples OR. Permanecen #1 (Coca Cola 3L), #2 (Galletas Oreo) y #9 (Panetón D'Onofrio).",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) =>
              [1, 2, 9].includes(id)
                ? { state: "match", badge: "✓ En lista", inspect: `Fila #${id} pertenece a Bebidas o Snacks.` }
                : { state: "out", badge: "× Fuera", inspect: `Fila #${id} pertenece a otra categoría (Abarrotes o Lácteos).` },
            ),
            sourceNote: "3 filas coinciden con IN",
            resultCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Precio_Unitario", state: "active" },
            ],
            resultRows: [
              { cells: ["Coca Cola 3L", "Bebidas", "12.50"], state: "match", inspect: "Bebidas ∈ lista." },
              { cells: ["Galletas Oreo", "Snacks", "2.50"], state: "match", inspect: "Snacks ∈ lista." },
              { cells: ["Panetón D'Onofrio", "Snacks", "25.00"], state: "match", inspect: "Snacks ∈ lista." },
            ],
            resultNote: "3 filas filtradas",
          },
          {
            pill: "3. SELECT",
            pipelineIdx: 2,
            activeLines: [0],
            transformLabel: "Proyecta 3 columnas",
            explain: "Proyecta únicamente Producto_Nombre, Categoria y Precio_Unitario para la salida.",
            sourceCols: [
              { name: "Producto_Nombre", state: "new" },
              { name: "Categoria", state: "new" },
              { name: "Precio_Unitario", state: "new" },
            ],
            sourceRows: [
              { cells: ["Coca Cola 3L", "Bebidas", "12.50"], state: "ok", badge: "OK", inspect: "Columnas proyectadas." },
              { cells: ["Galletas Oreo", "Snacks", "2.50"], state: "ok", badge: "OK", inspect: "Columnas proyectadas." },
              { cells: ["Panetón D'Onofrio", "Snacks", "25.00"], state: "ok", badge: "OK", inspect: "Columnas proyectadas." },
            ],
            sourceNote: "Proyección lista",
            resultCols: [
              { name: "Producto_Nombre", state: "new" },
              { name: "Categoria", state: "new" },
              { name: "Precio_Unitario", state: "new" },
            ],
            resultRows: [
              { cells: ["Coca Cola 3L", "Bebidas", "12.50"], state: "ok", inspect: "Precio unitario: 12.50." },
              { cells: ["Galletas Oreo", "Snacks", "2.50"], state: "ok", inspect: "Precio unitario: 2.50." },
              { cells: ["Panetón D'Onofrio", "Snacks", "25.00"], state: "ok", inspect: "Precio unitario: 25.00." },
            ],
            resultNote: "3 filas proyectadas",
          },
          {
            pill: "4. ORDER BY",
            pipelineIdx: 3,
            activeLines: [3],
            transformLabel: "Precio_Unitario DESC",
            explain: "Ordena de mayor a menor Precio_Unitario: 25.00 → 12.50 → 2.50.",
            sourceCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Precio_Unitario", state: "new" },
            ],
            sourceRows: [
              { cells: ["Panetón D'Onofrio", "Snacks", "25.00"], state: "match", badge: "1°", inspect: "Mayor precio unitario (25.00)." },
              { cells: ["Coca Cola 3L", "Bebidas", "12.50"], state: "ok", badge: "2°", inspect: "Segundo precio unitario (12.50)." },
              { cells: ["Galletas Oreo", "Snacks", "2.50"], state: "ok", badge: "3°", inspect: "Menor precio unitario (2.50)." },
            ],
            sourceNote: "Orden descendente aplicado",
            resultCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Precio_Unitario", state: "new" },
            ],
            resultRows: [
              { cells: ["Panetón D'Onofrio", "Snacks", "25.00"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["Coca Cola 3L", "Bebidas", "12.50"], state: "enter", inspect: "Resultado final #2." },
              { cells: ["Galletas Oreo", "Snacks", "2.50"], state: "enter", inspect: "Resultado final #3." },
            ],
            resultNote: "Resultado final: 3 filas",
          },
        ],
      },
      {
        id: "c1-stock-bajo",
        label: "Stock Bajo Urgente",
        pipeline: ["FROM", "WHERE", "SELECT + IGV", "ORDER BY"],
        codeLines: [
          "SELECT Producto_Nombre, Categoria, Total_Pagar, (Total_Pagar * 0.18) AS IGV",
          "FROM Ventas_Diarias",
          "WHERE Estado_Stock = 'Bajo'",
          "ORDER BY Total_Pagar DESC;",
        ],
        sourceTitle: "Tabla origen: Ventas_Diarias",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM",
            pipelineIdx: 0,
            activeLines: [1],
            transformLabel: "Carga 6 filas base",
            explain: "Carga los 6 registros de Ventas_Diarias para inspeccionar el estado de stock.",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) => ({
              state: "ok",
              badge: "Leída",
              inspect: `Fila #${id} cargada desde Ventas_Diarias.`,
            })),
            sourceNote: "6 filas base",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Producto", state: "active" },
              { name: "Total", state: "active" },
              { name: "Stock", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Coca Cola 3L", "25.00", "Normal"], state: "ok", inspect: "Stock Normal." },
              { cells: ["2", "Galletas Oreo", "10.00", "Normal"], state: "ok", inspect: "Stock Normal." },
              { cells: ["3", "Arroz Costeño 5kg", "22.00", "Bajo"], state: "ok", inspect: "Stock Bajo." },
              { cells: ["5", "Leche Gloria Azul", "25.20", "Normal"], state: "ok", inspect: "Stock Normal." },
              { cells: ["7", "Yogurt Fresa 1L", "19.50", "Bajo"], state: "ok", inspect: "Stock Bajo." },
              { cells: ["9", "Panetón D'Onofrio", "50.00", "Normal"], state: "ok", inspect: "Stock Normal." },
            ],
            resultNote: "6 filas en memoria",
          },
          {
            pill: "2. WHERE",
            pipelineIdx: 1,
            activeLines: [2],
            transformLabel: "Estado_Stock = 'Bajo'",
            explain:
              "Conserva únicamente los productos con alerta de stock bajo: #3 (Arroz Costeño 5kg) y #7 (Yogurt Fresa 1L).",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) =>
              [3, 7].includes(id)
                ? { state: "match", badge: "✓ Bajo", inspect: `Fila #${id} tiene Estado_Stock = 'Bajo'.` }
                : { state: "out", badge: "× Normal", inspect: `Fila #${id} descartada: Estado_Stock = 'Normal'.` },
            ),
            sourceNote: "2 productos urgentes",
            resultCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Total_Pagar", state: "active" },
            ],
            resultRows: [
              { cells: ["Arroz Costeño 5kg", "Abarrotes", "22.00"], state: "match", inspect: "Pasa el WHERE." },
              { cells: ["Yogurt Fresa 1L", "Lácteos", "19.50"], state: "match", inspect: "Pasa el WHERE." },
            ],
            resultNote: "2 filas filtradas",
          },
          {
            pill: "3. SELECT + Cálculo",
            pipelineIdx: 2,
            activeLines: [0],
            transformLabel: "Calcula IGV (18%)",
            explain:
              "Proyecta las columnas y calcula en vuelo la columna derivada IGV = Total_Pagar * 0.18 (3.96 para Arroz Costeño y 3.51 para Yogurt Fresa).",
            sourceCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "active" },
            ],
            sourceRows: [
              { cells: ["Arroz Costeño 5kg", "22.00"], state: "match", badge: "× 0.18", inspect: "22.00 × 0.18 = 3.96." },
              { cells: ["Yogurt Fresa 1L", "19.50"], state: "match", badge: "× 0.18", inspect: "19.50 × 0.18 = 3.51." },
            ],
            sourceNote: "Expresión aritmética por fila",
            resultCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Total_Pagar", state: "active" },
              { name: "IGV", state: "new" },
            ],
            resultRows: [
              { cells: ["Arroz Costeño 5kg", "Abarrotes", "22.00", "3.96"], state: "enter", inspect: "IGV calculado: 3.96." },
              { cells: ["Yogurt Fresa 1L", "Lácteos", "19.50", "3.51"], state: "enter", inspect: "IGV calculado: 3.51." },
            ],
            resultNote: "Columna IGV generada",
          },
          {
            pill: "4. ORDER BY",
            pipelineIdx: 3,
            activeLines: [3],
            transformLabel: "Total_Pagar DESC",
            explain: "Ordena de mayor a menor Total_Pagar (22.00 → 19.50) para priorizar la reposición.",
            sourceCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Total_Pagar", state: "new" },
              { name: "IGV", state: "new" },
            ],
            sourceRows: [
              { cells: ["Arroz Costeño 5kg", "22.00", "3.96"], state: "match", badge: "1°", inspect: "Prioridad #1 (22.00)." },
              { cells: ["Yogurt Fresa 1L", "19.50", "3.51"], state: "ok", badge: "2°", inspect: "Prioridad #2 (19.50)." },
            ],
            sourceNote: "Ordenado DESC",
            resultCols: [
              { name: "Producto_Nombre", state: "active" },
              { name: "Categoria", state: "active" },
              { name: "Total_Pagar", state: "new" },
              { name: "IGV", state: "new" },
            ],
            resultRows: [
              { cells: ["Arroz Costeño 5kg", "Abarrotes", "22.00", "3.96"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["Yogurt Fresa 1L", "Lácteos", "19.50", "3.51"], state: "enter", inspect: "Resultado final #2." },
            ],
            resultNote: "Resultado final: 2 filas",
          },
        ],
      },
    ],
    quiz: {
      question:
        "En la consulta con WHERE Cliente_Ciudad = 'Lima' AND Total_Pagar > 24, ¿cuál es la primera cláusula que ejecuta el motor SQL?",
      options: [
        "SELECT, para elegir las columnas primero.",
        "FROM, para cargar la tabla base antes de filtrar.",
        "ORDER BY, para ordenar los montos desde el inicio.",
      ],
      correctIdx: 1,
      feedbackOk:
        "¡Correcto! SQL siempre inicia en FROM para ubicar y cargar el origen de datos antes de evaluar WHERE o proyectar con SELECT.",
      feedbackErr:
        "No exactamente. Aunque SELECT se escribe primero, el motor siempre ejecuta primero FROM para cargar la tabla base.",
    },
  },

  // =========================================================================
  // CLASE 02 (PREVIEW HASTA PASO 2 DE VARIANTE 1) — AGREGACIONES, JOINS Y CASE
  // =========================================================================
  {
    id: "clase-02-agregaciones-joins",
    classNum: 2,
    classTag: "Clase 02",
    level: "intermedio",
    levelLabel: "Intermedio",
    database: "BD_DONA_IRENE · BD_BANCO",
    datasetTag: "BD_DONA_IRENE & BD_BANCO",
    title: "Agregaciones, JOINs y CASE WHEN",
    shortDesc:
      "GROUP BY + HAVING sobre Ventas_Diarias, cruce INNER JOIN bancario y clasificación condicional CASE WHEN.",
    conceptSubtitle:
      "Recorre los 2 primeros pasos gratis y desbloquea GROUP BY, HAVING, INNER JOIN y CASE WHEN con tu registro.",
    lockedByDefault: false,
    accessLabel: "Preview gratis (2 pasos)",
    presets: [
      {
        id: "c2-groupby-having",
        label: "Ventas por Categoría (GROUP BY)",
        pipeline: ["FROM", "WHERE", "GROUP BY", "HAVING", "SELECT", "ORDER BY"],
        codeLines: [
          "SELECT Categoria, COUNT(*) AS Cant_Ventas, SUM(Total_Pagar) AS Venta_Total",
          "FROM Ventas_Diarias",
          "WHERE Estado_Stock = 'Normal'",
          "GROUP BY Categoria",
          "HAVING SUM(Total_Pagar) > 30",
          "ORDER BY Venta_Total DESC;",
        ],
        sourceTitle: "Tabla origen: Ventas_Diarias",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM",
            pipelineIdx: 0,
            activeLines: [1],
            transformLabel: "Carga 6 filas base",
            explain:
              "Carga las 6 filas base de Ventas_Diarias en el búfer de memoria antes de cualquier filtro o agrupación.",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) => ({
              state: "ok",
              badge: "Leída",
              inspect: `Fila #${id} cargada desde Ventas_Diarias.`,
            })),
            sourceNote: "6 filas base (acceso libre)",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Categoría", state: "active" },
              { name: "Total", state: "active" },
              { name: "Stock", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Bebidas", "25.00", "Normal"], state: "ok", inspect: "Fila #1." },
              { cells: ["2", "Snacks", "10.00", "Normal"], state: "ok", inspect: "Fila #2." },
              { cells: ["3", "Abarrotes", "22.00", "Bajo"], state: "ok", inspect: "Fila #3." },
              { cells: ["5", "Lácteos", "25.20", "Normal"], state: "ok", inspect: "Fila #5." },
              { cells: ["7", "Lácteos", "19.50", "Bajo"], state: "ok", inspect: "Fila #7." },
              { cells: ["9", "Snacks", "50.00", "Normal"], state: "ok", inspect: "Fila #9." },
            ],
            resultNote: "6 filas cargadas",
          },
          {
            pill: "2. WHERE",
            pipelineIdx: 1,
            activeLines: [2],
            transformLabel: "Estado_Stock = 'Normal'",
            explain:
              "Filtra a nivel de registro eliminando los elementos con stock 'Bajo' (#3 Arroz Costeño y #7 Yogurt Fresa). Permanecen 4 filas: Bebidas (25.00), Snacks (10.00 y 50.00) y Lácteos (25.20).",
            sourceCols: VENTAS_COLS,
            sourceRows: ventasBaseRows((id) =>
              [3, 7].includes(id)
                ? { state: "out", badge: "× Bajo", inspect: `Fila #${id} descartada antes de agrupar porque Estado_Stock = 'Bajo'.` }
                : { state: "match", badge: "✓ Normal", inspect: `Fila #${id} pasa el WHERE y entra al GROUP BY.` },
            ),
            sourceNote: "4 filas pasan · 2 descartadas",
            resultCols: [
              { name: "ID", state: "active" },
              { name: "Categoría", state: "active" },
              { name: "Total_Pagar", state: "active" },
            ],
            resultRows: [
              { cells: ["1", "Bebidas", "25.00"], state: "match", inspect: "Stock Normal." },
              { cells: ["2", "Snacks", "10.00"], state: "match", inspect: "Stock Normal." },
              { cells: ["5", "Lácteos", "25.20"], state: "match", inspect: "Stock Normal." },
              { cells: ["9", "Snacks", "50.00"], state: "match", inspect: "Stock Normal." },
            ],
            resultNote: "4 filas listas para agrupar",
          },
          {
            pill: "3. GROUP BY",
            pipelineIdx: 2,
            activeLines: [3],
            locked: true,
            transformLabel: "3 grupos por Categoría",
            explain:
              "Redistribuye las 4 filas supervivientes en 3 bloques independientes por Categoria: Snacks (2 filas: 10.00 y 50.00), Lácteos (1 fila: 25.20) y Bebidas (1 fila: 25.00).",
            sourceCols: [
              { name: "ID", state: "active" },
              { name: "Categoria", state: "new" },
              { name: "Total_Pagar", state: "active" },
            ],
            sourceRows: [
              { cells: ["2", "Snacks", "10.00"], state: "match", badge: "Grupo 1", inspect: "Se agrupa en el bloque Snacks." },
              { cells: ["9", "Snacks", "50.00"], state: "match", badge: "Grupo 1", inspect: "Se agrupa en el bloque Snacks." },
              { cells: ["5", "Lácteos", "25.20"], state: "ok", badge: "Grupo 2", inspect: "Se agrupa en el bloque Lácteos." },
              { cells: ["1", "Bebidas", "25.00"], state: "ok", badge: "Grupo 3", inspect: "Se agrupa en el bloque Bebidas." },
            ],
            sourceNote: "Agrupación en 3 bloques",
            resultCols: [
              { name: "Categoria", state: "new" },
              { name: "Filas en grupo", state: "active" },
              { name: "Montos", state: "active" },
            ],
            resultRows: [
              { cells: ["Snacks", "2 filas (#2, #9)", "10.00 + 50.00"], state: "match", inspect: "Grupo Snacks con 2 registros." },
              { cells: ["Lácteos", "1 fila (#5)", "25.20"], state: "ok", inspect: "Grupo Lácteos con 1 registro." },
              { cells: ["Bebidas", "1 fila (#1)", "25.00"], state: "ok", inspect: "Grupo Bebidas con 1 registro." },
            ],
            resultNote: "3 grupos formados",
          },
          {
            pill: "4. HAVING",
            pipelineIdx: 3,
            activeLines: [4],
            locked: true,
            transformLabel: "SUM(Total_Pagar) > 30",
            explain:
              "Calcula COUNT(*) y SUM(Total_Pagar) por bloque (Snacks: 60.00, Lácteos: 25.20, Bebidas: 25.00) y descarta los grupos que no superen 30. Solo permanece Snacks.",
            sourceCols: [
              { name: "Categoria", state: "active" },
              { name: "COUNT(*)", state: "active" },
              { name: "SUM(Total)", state: "new" },
            ],
            sourceRows: [
              { cells: ["Snacks", "2", "60.00"], state: "match", badge: "✓ > 30", inspect: "Snacks pasa HAVING porque 60.00 > 30." },
              { cells: ["Lácteos", "1", "25.20"], state: "out", badge: "× <= 30", inspect: "Lácteos descartado: 25.20 no supera 30." },
              { cells: ["Bebidas", "1", "25.00"], state: "out", badge: "× <= 30", inspect: "Bebidas descartado: 25.00 no supera 30." },
            ],
            sourceNote: "Filtro sobre grupos agregados",
            resultCols: [
              { name: "Categoria", state: "active" },
              { name: "Cant_Ventas", state: "new" },
              { name: "Venta_Total", state: "new" },
            ],
            resultRows: [
              { cells: ["Snacks", "2", "60.00"], state: "match", inspect: "Único grupo que supera HAVING." },
            ],
            resultNote: "1 grupo superviviente",
          },
          {
            pill: "5. SELECT",
            pipelineIdx: 4,
            activeLines: [0],
            locked: true,
            transformLabel: "Proyecta columnas y alias",
            explain:
              "Proyecta las columnas finales con sus alias limpios: Categoria, Cant_Ventas y Venta_Total.",
            sourceCols: [
              { name: "Categoria", state: "active" },
              { name: "Cant_Ventas", state: "new" },
              { name: "Venta_Total", state: "new" },
            ],
            sourceRows: [
              { cells: ["Snacks", "2", "60.00"], state: "match", badge: "Proyectado", inspect: "Alias Cant_Ventas y Venta_Total asignados." },
            ],
            sourceNote: "Proyección agregada",
            resultCols: [
              { name: "Categoria", state: "active" },
              { name: "Cant_Ventas", state: "new" },
              { name: "Venta_Total", state: "new" },
            ],
            resultRows: [
              { cells: ["Snacks", "2", "60.00"], state: "enter", inspect: "Fila proyectada." },
            ],
            resultNote: "1 fila · 3 columnas",
          },
          {
            pill: "6. ORDER BY",
            pipelineIdx: 5,
            activeLines: [5],
            locked: true,
            transformLabel: "Venta_Total DESC",
            explain:
              "Ordena la salida agregada de forma descendente por el alias Venta_Total (permitido porque ORDER BY corre después de SELECT).",
            sourceCols: [
              { name: "Categoria", state: "active" },
              { name: "Cant_Ventas", state: "active" },
              { name: "Venta_Total", state: "new" },
            ],
            sourceRows: [
              { cells: ["Snacks", "2", "60.00"], state: "match", badge: "1°", inspect: "Única categoría calificada." },
            ],
            sourceNote: "Orden final aplicado",
            resultCols: [
              { name: "Categoria", state: "active" },
              { name: "Cant_Ventas", state: "active" },
              { name: "Venta_Total", state: "new" },
            ],
            resultRows: [
              { cells: ["Snacks", "2", "60.00"], state: "enter", inspect: "Resultado final del reporte." },
            ],
            resultNote: "Resultado final: 1 fila",
          },
        ],
      },
      {
        id: "c2-inner-join",
        label: "INNER JOIN (BD_BANCO)",
        locked: true,
        pipeline: ["FROM CP", "INNER JOIN S", "WHERE LIKE", "SELECT", "ORDER BY"],
        codeLines: [
          "SELECT CP.CODIGO, CP.INGRESO, S.TIPO_SEGMENTO",
          "FROM TB_CLIENTE_PERFIL AS CP",
          "INNER JOIN TB_SEGMENTO AS S ON CP.COD_SEGMENTO = S.COD_SEGMENTO",
          "WHERE S.TIPO_SEGMENTO LIKE '%PREMIUM%'",
          "ORDER BY CP.INGRESO DESC;",
        ],
        sourceTitle: "BD_BANCO · TB_CLIENTE_PERFIL ⋈ TB_SEGMENTO",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM CP",
            pipelineIdx: 0,
            activeLines: [1],
            transformLabel: "Carga TB_CLIENTE_PERFIL",
            explain: "Inicializa los 4 registros de TB_CLIENTE_PERFIL asignando el alias de tabla CP.",
            sourceCols: BANCO_C2_COLS,
            sourceRows: [
              { cells: ["C001", "M", "4800", "288011"], state: "ok", badge: "CP", inspect: "Cliente C001 con segmento 288011." },
              { cells: ["C002", "F", "2900", "288033"], state: "ok", badge: "CP", inspect: "Cliente C002 con segmento 288033." },
              { cells: ["C003", "M", "6200", "288022"], state: "ok", badge: "CP", inspect: "Cliente C003 con segmento 288022." },
              { cells: ["C004", "F", "1800", "288033"], state: "ok", badge: "CP", inspect: "Cliente C004 con segmento 288033." },
            ],
            sourceNote: "4 clientes en CP",
            resultCols: BANCO_C2_COLS,
            resultRows: [
              { cells: ["C001", "M", "4800", "288011"], state: "ok", inspect: "Cargado en memoria." },
              { cells: ["C002", "F", "2900", "288033"], state: "ok", inspect: "Cargado en memoria." },
              { cells: ["C003", "M", "6200", "288022"], state: "ok", inspect: "Cargado en memoria." },
              { cells: ["C004", "F", "1800", "288033"], state: "ok", inspect: "Cargado en memoria." },
            ],
            resultNote: "4 filas cargadas",
          },
          {
            pill: "2. INNER JOIN",
            pipelineIdx: 1,
            activeLines: [2],
            transformLabel: "CP.COD_SEGMENTO = S.COD_SEGMENTO",
            explain:
              "Cruza cada cliente contra TB_SEGMENTO (S) por COD_SEGMENTO para traer su nombre de segmento (PREMIUM VIP, PREMIUM PLUS, MASIVO).",
            sourceCols: BANCO_C2_COLS,
            sourceRows: [],
            sourceNote: "Cruce por COD_SEGMENTO",
            joinView: {
              leftTitle: "TB_CLIENTE_PERFIL (CP)",
              leftCols: BANCO_C2_COLS,
              leftRows: [
                { cells: ["C001", "M", "4800", "288011"], state: "match", badge: "→ 288011", inspect: "C001 cruza con PREMIUM VIP." },
                { cells: ["C002", "F", "2900", "288033"], state: "ok", badge: "→ 288033", inspect: "C002 cruza con MASIVO." },
                { cells: ["C003", "M", "6200", "288022"], state: "match", badge: "→ 288022", inspect: "C003 cruza con PREMIUM PLUS." },
                { cells: ["C004", "F", "1800", "288033"], state: "ok", badge: "→ 288033", inspect: "C004 cruza con MASIVO." },
              ],
              rightTitle: "TB_SEGMENTO (S)",
              rightCols: [
                { name: "COD_SEGMENTO", state: "active" },
                { name: "TIPO_SEGMENTO", state: "new" },
              ],
              rightRows: [
                { cells: ["288011", "PREMIUM VIP"], state: "match", badge: "1 match", inspect: "Segmento de C001." },
                { cells: ["288022", "PREMIUM PLUS"], state: "match", badge: "1 match", inspect: "Segmento de C003." },
                { cells: ["288033", "MASIVO"], state: "ok", badge: "2 matches", inspect: "Segmento de C002 y C004." },
              ],
            },
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "TIPO_SEGMENTO", state: "new" },
            ],
            resultRows: [
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "match", inspect: "C001 unido con PREMIUM VIP." },
              { cells: ["C002", "2900", "MASIVO"], state: "ok", inspect: "C002 unido con MASIVO." },
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "match", inspect: "C003 unido con PREMIUM PLUS." },
              { cells: ["C004", "1800", "MASIVO"], state: "ok", inspect: "C004 unido con MASIVO." },
            ],
            resultNote: "4 filas tras INNER JOIN",
          },
          {
            pill: "3. WHERE LIKE",
            pipelineIdx: 2,
            activeLines: [3],
            transformLabel: "LIKE '%PREMIUM%'",
            explain:
              "Evalúa el patrón '%PREMIUM%' sobre S.TIPO_SEGMENTO: conserva únicamente a C001 (PREMIUM VIP) y C003 (PREMIUM PLUS). Salen C002 y C004 (MASIVO).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "TIPO_SEGMENTO", state: "new" },
            ],
            sourceRows: [
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "match", badge: "✓ Match", inspect: "Contiene 'PREMIUM'." },
              { cells: ["C002", "2900", "MASIVO"], state: "out", badge: "× No match", inspect: "Descartado: 'MASIVO' no contiene 'PREMIUM'." },
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "match", badge: "✓ Match", inspect: "Contiene 'PREMIUM'." },
              { cells: ["C004", "1800", "MASIVO"], state: "out", badge: "× No match", inspect: "Descartado: 'MASIVO' no contiene 'PREMIUM'." },
            ],
            sourceNote: "2 clientes Premium encontrados",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "TIPO_SEGMENTO", state: "new" },
            ],
            resultRows: [
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "match", inspect: "Pasa filtro LIKE." },
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "match", inspect: "Pasa filtro LIKE." },
            ],
            resultNote: "2 filas filtradas",
          },
          {
            pill: "4. SELECT",
            pipelineIdx: 3,
            activeLines: [0],
            transformLabel: "Proyecta 3 columnas",
            explain: "Extrae únicamente CODIGO, INGRESO y TIPO_SEGMENTO del conjunto unido.",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "TIPO_SEGMENTO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "ok", badge: "OK", inspect: "Proyectado." },
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "ok", badge: "OK", inspect: "Proyectado." },
            ],
            sourceNote: "Proyección lista",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "TIPO_SEGMENTO", state: "active" },
            ],
            resultRows: [
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "ok", inspect: "Ingreso 4,800." },
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "ok", inspect: "Ingreso 6,200." },
            ],
            resultNote: "2 filas proyectadas",
          },
          {
            pill: "5. ORDER BY",
            pipelineIdx: 4,
            activeLines: [4],
            transformLabel: "INGRESO DESC",
            explain: "Ordena de mayor a menor ingreso: primero C003 (6,200), luego C001 (4,800).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "new" },
              { name: "TIPO_SEGMENTO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "match", badge: "1°", inspect: "Mayor ingreso Premium." },
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "ok", badge: "2°", inspect: "Segundo ingreso Premium." },
            ],
            sourceNote: "Ordenado DESC",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "new" },
              { name: "TIPO_SEGMENTO", state: "active" },
            ],
            resultRows: [
              { cells: ["C003", "6200", "PREMIUM PLUS"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["C001", "4800", "PREMIUM VIP"], state: "enter", inspect: "Resultado final #2." },
            ],
            resultNote: "Resultado final: 2 filas",
          },
        ],
      },
      {
        id: "c2-case-when",
        label: "CASE WHEN (Clasificación)",
        locked: true,
        pipeline: ["FROM", "SELECT + CASE", "ORDER BY"],
        codeLines: [
          "SELECT CODIGO, INGRESO,",
          "  CASE WHEN INGRESO > 3500 THEN 'SÍ - Ingreso > 3500' ELSE 'NO - Ingreso <= 3500' END AS DETALLE_INGRESO",
          "FROM TB_CLIENTE_PERFIL",
          "ORDER BY INGRESO DESC;",
        ],
        sourceTitle: "Tabla origen: TB_CLIENTE_PERFIL",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. FROM",
            pipelineIdx: 0,
            activeLines: [2],
            transformLabel: "Escanea TB_CLIENTE_PERFIL",
            explain: "Lee los 4 clientes de TB_CLIENTE_PERFIL para evaluar su nivel de ingreso.",
            sourceCols: BANCO_C2_COLS,
            sourceRows: [
              { cells: ["C001", "M", "4800", "288011"], state: "ok", badge: "Leída", inspect: "Ingreso 4,800." },
              { cells: ["C002", "F", "2900", "288033"], state: "ok", badge: "Leída", inspect: "Ingreso 2,900." },
              { cells: ["C003", "M", "6200", "288022"], state: "ok", badge: "Leída", inspect: "Ingreso 6,200." },
              { cells: ["C004", "F", "1800", "288033"], state: "ok", badge: "Leída", inspect: "Ingreso 1,800." },
            ],
            sourceNote: "4 clientes base",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            resultRows: [
              { cells: ["C001", "4800"], state: "ok", inspect: "Pendiente de CASE WHEN." },
              { cells: ["C002", "2900"], state: "ok", inspect: "Pendiente de CASE WHEN." },
              { cells: ["C003", "6200"], state: "ok", inspect: "Pendiente de CASE WHEN." },
              { cells: ["C004", "1800"], state: "ok", inspect: "Pendiente de CASE WHEN." },
            ],
            resultNote: "4 filas cargadas",
          },
          {
            pill: "2. CASE WHEN",
            pipelineIdx: 1,
            activeLines: [0, 1],
            transformLabel: "Evalúa INGRESO > 3500",
            explain:
              "Evalúa la condición booleana fila a fila y crea la columna derivada DETALLE_INGRESO: C001 y C003 reciben 'SÍ - Ingreso > 3500'; C002 y C004 reciben 'NO - Ingreso <= 3500'.",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C001", "4800"], state: "match", badge: "> 3500", inspect: "4800 > 3500 → 'SÍ - Ingreso > 3500'." },
              { cells: ["C002", "2900"], state: "ok", badge: "<= 3500", inspect: "2900 <= 3500 → 'NO - Ingreso <= 3500'." },
              { cells: ["C003", "6200"], state: "match", badge: "> 3500", inspect: "6200 > 3500 → 'SÍ - Ingreso > 3500'." },
              { cells: ["C004", "1800"], state: "ok", badge: "<= 3500", inspect: "1800 <= 3500 → 'NO - Ingreso <= 3500'." },
            ],
            sourceNote: "Clasificación condicional por fila",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "DETALLE_INGRESO", state: "new" },
            ],
            resultRows: [
              { cells: ["C001", "4800", "SÍ - Ingreso > 3500"], state: "match", inspect: "Etiqueta asignada por THEN." },
              { cells: ["C002", "2900", "NO - Ingreso <= 3500"], state: "ok", inspect: "Etiqueta asignada por ELSE." },
              { cells: ["C003", "6200", "SÍ - Ingreso > 3500"], state: "match", inspect: "Etiqueta asignada por THEN." },
              { cells: ["C004", "1800", "NO - Ingreso <= 3500"], state: "ok", inspect: "Etiqueta asignada por ELSE." },
            ],
            resultNote: "Columna DETALLE_INGRESO creada",
          },
          {
            pill: "3. ORDER BY",
            pipelineIdx: 2,
            activeLines: [3],
            transformLabel: "INGRESO DESC",
            explain: "Ordena de mayor a menor ingreso: C003 (6200) → C001 (4800) → C002 (2900) → C004 (1800).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "new" },
              { name: "DETALLE_INGRESO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C003", "6200", "SÍ - Ingreso > 3500"], state: "match", badge: "1°", inspect: "Mayor ingreso." },
              { cells: ["C001", "4800", "SÍ - Ingreso > 3500"], state: "match", badge: "2°", inspect: "Segundo ingreso." },
              { cells: ["C002", "2900", "NO - Ingreso <= 3500"], state: "ok", badge: "3°", inspect: "Tercer ingreso." },
              { cells: ["C004", "1800", "NO - Ingreso <= 3500"], state: "ok", badge: "4°", inspect: "Menor ingreso." },
            ],
            sourceNote: "Ordenado DESC",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "new" },
              { name: "DETALLE_INGRESO", state: "active" },
            ],
            resultRows: [
              { cells: ["C003", "6200", "SÍ - Ingreso > 3500"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["C001", "4800", "SÍ - Ingreso > 3500"], state: "enter", inspect: "Resultado final #2." },
              { cells: ["C002", "2900", "NO - Ingreso <= 3500"], state: "ok", inspect: "Resultado final #3." },
              { cells: ["C004", "1800", "NO - Ingreso <= 3500"], state: "ok", inspect: "Resultado final #4." },
            ],
            resultNote: "Resultado final: 4 filas",
          },
        ],
      },
    ],
    quiz: {
      question:
        "¿Cuál es la diferencia principal entre WHERE y HAVING al formular consultas con GROUP BY?",
      options: [
        "WHERE filtra después de realizar la agregación y HAVING antes.",
        "WHERE descarta filas individuales antes de crear los grupos; HAVING filtra sobre los resultados agregados una vez agrupados los datos.",
        "Ambos comandos son idénticos y pueden intercambiarse sin alterar los resultados.",
      ],
      correctIdx: 1,
      feedbackOk:
        "¡Exacto! WHERE actúa fila por fila antes de GROUP BY; HAVING evalúa condiciones sobre agregaciones como SUM() o COUNT() después de agrupar.",
      feedbackErr:
        "Recuerda el orden lógico: WHERE filtra filas individuales antes del GROUP BY, mientras que HAVING filtra grupos ya agregados.",
    },
  },

  // =========================================================================
  // CLASE 03 (BLOQUEADA POR DEFECTO) — SUBCONSULTAS Y CTEs (BD_BANCO)
  // =========================================================================
  {
    id: "clase-03-subconsultas-ctes",
    classNum: 3,
    classTag: "Clase 03",
    level: "avanzado",
    levelLabel: "Avanzado",
    database: "BD_BANCO",
    datasetTag: "BD_BANCO · TB_CLIENTE_PERFIL & TB_AGENCIA",
    title: "Subconsultas y CTEs (WITH)",
    shortDesc:
      "Subconsulta escalar sobre el promedio, CTEs encadenadas de Ingreso Neto y cruce CTE + INNER JOIN con agencias.",
    conceptSubtitle:
      "Divide consultas bancarias complejas en bloques legibles con WITH (CTEs) y subconsultas escalares.",
    lockedByDefault: true,
    accessLabel: "Desbloqueo gratis",
    presets: [
      {
        id: "c3-subconsulta-escalar",
        label: "Subconsulta Escalar (> Promedio)",
        pipeline: ["Subconsulta (4000)", "FROM + WHERE", "SELECT", "ORDER BY"],
        codeLines: [
          "SELECT CODIGO, COD_AGENCIA, INGRESO",
          "FROM TB_CLIENTE_PERFIL",
          "WHERE INGRESO > (SELECT AVG(INGRESO) FROM TB_CLIENTE_PERFIL)",
          "ORDER BY INGRESO DESC;",
        ],
        sourceTitle: "BD_BANCO · TB_CLIENTE_PERFIL",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. Subconsulta",
            pipelineIdx: 0,
            activeLines: [2],
            transformLabel: "AVG(INGRESO) = 4,000",
            explain:
              "El motor resuelve primero de forma aislada la subconsulta interna (SELECT AVG(INGRESO) FROM TB_CLIENTE_PERFIL). Con los 5 clientes (5000+2200+8000+3200+1600)/5 retorna el escalar único 4,000.",
            sourceCols: BANCO_C3_COLS,
            sourceRows: [
              { cells: ["C001", "0101", "S01", "5000"], state: "ok", badge: "Suma", inspect: "Aporta 5,000 al promedio." },
              { cells: ["C002", "0101", "S02", "2200"], state: "ok", badge: "Suma", inspect: "Aporta 2,200 al promedio." },
              { cells: ["C003", "0102", "S01", "8000"], state: "ok", badge: "Suma", inspect: "Aporta 8,000 al promedio." },
              { cells: ["C004", "0102", "S02", "3200"], state: "ok", badge: "Suma", inspect: "Aporta 3,200 al promedio." },
              { cells: ["C005", "0103", "S01", "1600"], state: "ok", badge: "Suma", inspect: "Aporta 1,600 al promedio." },
            ],
            sourceNote: "Suma = 20,000 / 5 clientes",
            resultCols: [{ name: "Escalar AVG(INGRESO)", state: "new" }],
            resultRows: [
              { cells: ["4000"], state: "enter", inspect: "Valor escalar usado por el WHERE externo." },
            ],
            resultNote: "Escalar resuelto: 4,000",
          },
          {
            pill: "2. FROM + WHERE",
            pipelineIdx: 1,
            activeLines: [1, 2],
            transformLabel: "INGRESO > 4000",
            explain:
              "Evalúa fila por fila INGRESO > 4000. Superan el filtro C001 (5,000) y C003 (8,000); quedan excluidos C002, C004 y C005.",
            sourceCols: BANCO_C3_COLS,
            sourceRows: [
              { cells: ["C001", "0101", "S01", "5000"], state: "match", badge: "✓ > 4000", inspect: "C001 pasa: 5,000 > 4,000." },
              { cells: ["C002", "0101", "S02", "2200"], state: "out", badge: "× <= 4000", inspect: "C002 descartado: 2,200 <= 4,000." },
              { cells: ["C003", "0102", "S01", "8000"], state: "match", badge: "✓ > 4000", inspect: "C003 pasa: 8,000 > 4,000." },
              { cells: ["C004", "0102", "S02", "3200"], state: "out", badge: "× <= 4000", inspect: "C004 descartado: 3,200 <= 4,000." },
              { cells: ["C005", "0103", "S01", "1600"], state: "out", badge: "× <= 4000", inspect: "C005 descartado: 1,600 <= 4,000." },
            ],
            sourceNote: "2 pasan · 3 descartados",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            resultRows: [
              { cells: ["C001", "0101", "5000"], state: "match", inspect: "Supera el promedio global." },
              { cells: ["C003", "0102", "8000"], state: "match", inspect: "Supera el promedio global." },
            ],
            resultNote: "2 clientes sobre el promedio",
          },
          {
            pill: "3. SELECT",
            pipelineIdx: 2,
            activeLines: [0],
            transformLabel: "Proyecta 3 columnas",
            explain: "Proyecta CODIGO, COD_AGENCIA e INGRESO (descartando COD_SEGMENTO).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C001", "0101", "5000"], state: "ok", badge: "OK", inspect: "Columnas proyectadas." },
              { cells: ["C003", "0102", "8000"], state: "ok", badge: "OK", inspect: "Columnas proyectadas." },
            ],
            sourceNote: "Proyección aplicada",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            resultRows: [
              { cells: ["C001", "0101", "5000"], state: "ok", inspect: "Listo para ordenar." },
              { cells: ["C003", "0102", "8000"], state: "ok", inspect: "Listo para ordenar." },
            ],
            resultNote: "2 filas · 3 columnas",
          },
          {
            pill: "4. ORDER BY",
            pipelineIdx: 3,
            activeLines: [3],
            transformLabel: "INGRESO DESC",
            explain: "Ordena descendentemente por INGRESO: primero C003 (8,000) y luego C001 (5,000).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO", state: "new" },
            ],
            sourceRows: [
              { cells: ["C003", "0102", "8000"], state: "match", badge: "1°", inspect: "Mayor ingreso: 8,000." },
              { cells: ["C001", "0101", "5000"], state: "ok", badge: "2°", inspect: "Segundo ingreso: 5,000." },
            ],
            sourceNote: "Ordenado DESC",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO", state: "new" },
            ],
            resultRows: [
              { cells: ["C003", "0102", "8000"], state: "enter", inspect: "Resultado final #1." },
              { cells: ["C001", "0101", "5000"], state: "enter", inspect: "Resultado final #2." },
            ],
            resultNote: "Resultado final: 2 filas",
          },
        ],
      },
      {
        id: "c3-ctes-encadenadas",
        label: "CTEs Encadenadas (Ingreso Neto)",
        pipeline: ["CTE 1: BASE_INGRESO", "CTE 2: BASE_DESC", "SELECT Neto", "ORDER BY"],
        codeLines: [
          "WITH BASE_INGRESO AS (",
          "  SELECT CODIGO, INGRESO FROM TB_CLIENTE_PERFIL WHERE INGRESO BETWEEN 1000 AND 10000",
          "),",
          "BASE_DESC AS (",
          "  SELECT CODIGO, INGRESO, (INGRESO * 0.11) AS DESC_AFP, (INGRESO * 0.04) AS DESC_IMP",
          "  FROM BASE_INGRESO",
          ")",
          "SELECT CODIGO, INGRESO, DESC_AFP, DESC_IMP, (INGRESO - DESC_AFP - DESC_IMP) AS INGRESO_NETO",
          "FROM BASE_DESC",
          "ORDER BY INGRESO_NETO DESC;",
        ],
        sourceTitle: "Pipeline de CTEs en memoria",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. CTE BASE_INGRESO",
            pipelineIdx: 0,
            activeLines: [0, 1, 2],
            transformLabel: "BETWEEN 1000 AND 10000",
            explain:
              "La primera CTE genera una tabla virtual filtrando ingresos entre 1,000 y 10,000. Los 5 clientes cumplen el rango.",
            sourceCols: BANCO_C3_COLS,
            sourceRows: [
              { cells: ["C001", "0101", "S01", "5000"], state: "match", badge: "✓ Rango", inspect: "5,000 está entre 1,000 y 10,000." },
              { cells: ["C002", "0101", "S02", "2200"], state: "match", badge: "✓ Rango", inspect: "2,200 está en el rango." },
              { cells: ["C003", "0102", "S01", "8000"], state: "match", badge: "✓ Rango", inspect: "8,000 está en el rango." },
              { cells: ["C004", "0102", "S02", "3200"], state: "match", badge: "✓ Rango", inspect: "3,200 está en el rango." },
              { cells: ["C005", "0103", "S01", "1600"], state: "match", badge: "✓ Rango", inspect: "1,600 está en el rango." },
            ],
            sourceNote: "5 clientes cumplen BETWEEN",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            resultRows: [
              { cells: ["C001", "5000"], state: "ok", inspect: "En CTE BASE_INGRESO." },
              { cells: ["C002", "2200"], state: "ok", inspect: "En CTE BASE_INGRESO." },
              { cells: ["C003", "8000"], state: "ok", inspect: "En CTE BASE_INGRESO." },
              { cells: ["C004", "3200"], state: "ok", inspect: "En CTE BASE_INGRESO." },
              { cells: ["C005", "1600"], state: "ok", inspect: "En CTE BASE_INGRESO." },
            ],
            resultNote: "CTE 1 lista (5 filas)",
          },
          {
            pill: "2. CTE BASE_DESC",
            pipelineIdx: 1,
            activeLines: [3, 4, 5, 6],
            transformLabel: "Calcula AFP (11%) + IMP (4%)",
            explain:
              "La segunda CTE lee la salida de BASE_INGRESO y agrega dos columnas calculadas: DESC_AFP (11%) y DESC_IMP (4%).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
            ],
            sourceRows: [
              { cells: ["C001", "5000"], state: "ok", badge: "11% / 4%", inspect: "AFP=550, IMP=200." },
              { cells: ["C002", "2200"], state: "ok", badge: "11% / 4%", inspect: "AFP=242, IMP=88." },
              { cells: ["C003", "8000"], state: "ok", badge: "11% / 4%", inspect: "AFP=880, IMP=320." },
              { cells: ["C004", "3200"], state: "ok", badge: "11% / 4%", inspect: "AFP=352, IMP=128." },
              { cells: ["C005", "1600"], state: "ok", badge: "11% / 4%", inspect: "AFP=176, IMP=64." },
            ],
            sourceNote: "Descuentos derivados sobre CTE 1",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "DESC_AFP", state: "new" },
              { name: "DESC_IMP", state: "new" },
            ],
            resultRows: [
              { cells: ["C001", "5000", "550", "200"], state: "enter", inspect: "Descuento total: 750." },
              { cells: ["C002", "2200", "242", "88"], state: "enter", inspect: "Descuento total: 330." },
              { cells: ["C003", "8000", "880", "320"], state: "enter", inspect: "Descuento total: 1,200." },
              { cells: ["C004", "3200", "352", "128"], state: "enter", inspect: "Descuento total: 480." },
              { cells: ["C005", "1600", "176", "64"], state: "enter", inspect: "Descuento total: 240." },
            ],
            resultNote: "CTE 2 lista con descuentos",
          },
          {
            pill: "3. SELECT Neto",
            pipelineIdx: 2,
            activeLines: [7, 8],
            transformLabel: "INGRESO - AFP - IMP",
            explain:
              "El SELECT principal reutiliza los alias de BASE_DESC para calcular INGRESO_NETO sin repetir fórmulas (equivale al 85% del ingreso bruto).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "active" },
              { name: "DESC_AFP", state: "active" },
              { name: "DESC_IMP", state: "active" },
            ],
            sourceRows: [
              { cells: ["C001", "5000", "550", "200"], state: "ok", badge: "= 4250", inspect: "5000 - 550 - 200 = 4,250." },
              { cells: ["C002", "2200", "242", "88"], state: "ok", badge: "= 1870", inspect: "2200 - 242 - 88 = 1,870." },
              { cells: ["C003", "8000", "880", "320"], state: "ok", badge: "= 6800", inspect: "8000 - 880 - 320 = 6,800." },
              { cells: ["C004", "3200", "352", "128"], state: "ok", badge: "= 2720", inspect: "3200 - 352 - 128 = 2,720." },
              { cells: ["C005", "1600", "176", "64"], state: "ok", badge: "= 1360", inspect: "1600 - 176 - 64 = 1,360." },
            ],
            sourceNote: "Cálculo limpio sobre CTE 2",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "dim" },
              { name: "INGRESO_NETO", state: "new" },
            ],
            resultRows: [
              { cells: ["C001", "5000", "4250"], state: "ok", inspect: "Neto 4,250." },
              { cells: ["C002", "2200", "1870"], state: "ok", inspect: "Neto 1,870." },
              { cells: ["C003", "8000", "6800"], state: "ok", inspect: "Neto 6,800." },
              { cells: ["C004", "3200", "2720"], state: "ok", inspect: "Neto 2,720." },
              { cells: ["C005", "1600", "1360"], state: "ok", inspect: "Neto 1,360." },
            ],
            resultNote: "INGRESO_NETO calculado",
          },
          {
            pill: "4. ORDER BY",
            pipelineIdx: 3,
            activeLines: [9],
            transformLabel: "INGRESO_NETO DESC",
            explain: "Ordena descendentemente por INGRESO_NETO: C003 (6,800), C001 (4,250), C004 (2,720), C002 (1,870) y C005 (1,360).",
            sourceCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO_NETO", state: "new" },
            ],
            sourceRows: [
              { cells: ["C003", "6800"], state: "match", badge: "1°", inspect: "1er lugar en ingreso neto." },
              { cells: ["C001", "4250"], state: "match", badge: "2°", inspect: "2do lugar en ingreso neto." },
              { cells: ["C004", "2720"], state: "ok", badge: "3°", inspect: "3er lugar." },
              { cells: ["C002", "1870"], state: "ok", badge: "4°", inspect: "4to lugar." },
              { cells: ["C005", "1360"], state: "ok", badge: "5°", inspect: "5to lugar." },
            ],
            sourceNote: "Ranking neto final",
            resultCols: [
              { name: "CODIGO", state: "active" },
              { name: "INGRESO", state: "dim" },
              { name: "DESC_AFP", state: "dim" },
              { name: "DESC_IMP", state: "dim" },
              { name: "INGRESO_NETO", state: "new" },
            ],
            resultRows: [
              { cells: ["C003", "8000", "880", "320", "6800"], state: "enter", inspect: "1°: C003 con 6,800." },
              { cells: ["C001", "5000", "550", "200", "4250"], state: "enter", inspect: "2°: C001 con 4,250." },
              { cells: ["C004", "3200", "352", "128", "2720"], state: "ok", inspect: "3°: C004 con 2,720." },
              { cells: ["C002", "2200", "242", "88", "1870"], state: "ok", inspect: "4°: C002 con 1,870." },
              { cells: ["C005", "1600", "176", "64", "1360"], state: "ok", inspect: "5°: C005 con 1,360." },
            ],
            resultNote: "Resultado final: 5 filas",
          },
        ],
      },
      {
        id: "c3-cte-join-agencias",
        label: "CTE + INNER JOIN (Agencias)",
        pipeline: ["CTE PROM_AGENCIA", "INNER JOIN", "WHERE > 4000", "SELECT + ORDER"],
        codeLines: [
          "WITH PROM_AGENCIA AS (",
          "  SELECT COD_AGENCIA, AVG(INGRESO) AS INGRESO_PROMEDIO",
          "  FROM TB_CLIENTE_PERFIL GROUP BY COD_AGENCIA",
          ")",
          "SELECT A.AGENCIA, P.INGRESO_PROMEDIO",
          "FROM PROM_AGENCIA P",
          "INNER JOIN TB_AGENCIA A ON P.COD_AGENCIA = A.COD_AGENCIA",
          "WHERE P.INGRESO_PROMEDIO > (SELECT AVG(INGRESO) FROM TB_CLIENTE_PERFIL)",
          "ORDER BY P.INGRESO_PROMEDIO DESC;",
        ],
        sourceTitle: "PROM_AGENCIA ⋈ TB_AGENCIA",
        resultTitle: "Salida en memoria",
        steps: [
          {
            pill: "1. CTE PROM_AGENCIA",
            pipelineIdx: 0,
            activeLines: [0, 1, 2, 3],
            transformLabel: "AVG por COD_AGENCIA",
            explain:
              "Agrupa TB_CLIENTE_PERFIL por COD_AGENCIA y calcula el promedio de cada agencia: 0101 (3,600), 0102 (5,600) y 0103 (1,600).",
            sourceCols: BANCO_C3_COLS,
            sourceRows: [
              { cells: ["C001", "0101", "S01", "5000"], state: "ok", badge: "Ag 0101", inspect: "Promedio 0101 = (5000+2200)/2 = 3,600." },
              { cells: ["C002", "0101", "S02", "2200"], state: "ok", badge: "Ag 0101", inspect: "Promedio 0101 = 3,600." },
              { cells: ["C003", "0102", "S01", "8000"], state: "match", badge: "Ag 0102", inspect: "Promedio 0102 = (8000+3200)/2 = 5,600." },
              { cells: ["C004", "0102", "S02", "3200"], state: "match", badge: "Ag 0102", inspect: "Promedio 0102 = 5,600." },
              { cells: ["C005", "0103", "S01", "1600"], state: "ok", badge: "Ag 0103", inspect: "Promedio 0103 = 1,600." },
            ],
            sourceNote: "Agrupación por agencia",
            resultCols: [
              { name: "COD_AGENCIA", state: "active" },
              { name: "INGRESO_PROMEDIO", state: "new" },
            ],
            resultRows: [
              { cells: ["0101", "3600"], state: "ok", inspect: "Agencia 0101: 3,600." },
              { cells: ["0102", "5600"], state: "match", inspect: "Agencia 0102: 5,600." },
              { cells: ["0103", "1600"], state: "ok", inspect: "Agencia 0103: 1,600." },
            ],
            resultNote: "3 agencias en CTE",
          },
          {
            pill: "2. INNER JOIN",
            pipelineIdx: 1,
            activeLines: [5, 6],
            transformLabel: "P ⋈ TB_AGENCIA",
            explain:
              "Cruza la CTE PROM_AGENCIA (P) con TB_AGENCIA (A) mediante COD_AGENCIA para resolver los nombres: CAMANA, CALLAO y RIMAC.",
            sourceCols: [],
            sourceRows: [],
            sourceNote: "Cruce por COD_AGENCIA",
            joinView: {
              leftTitle: "CTE PROM_AGENCIA (P)",
              leftCols: [
                { name: "COD_AGENCIA", state: "active" },
                { name: "INGRESO_PROMEDIO", state: "new" },
              ],
              leftRows: [
                { cells: ["0101", "3600"], state: "ok", badge: "→ 0101", inspect: "Cruza con CAMANA." },
                { cells: ["0102", "5600"], state: "match", badge: "→ 0102", inspect: "Cruza con CALLAO." },
                { cells: ["0103", "1600"], state: "ok", badge: "→ 0103", inspect: "Cruza con RIMAC." },
              ],
              rightTitle: "TB_AGENCIA (A)",
              rightCols: [
                { name: "COD_AGENCIA", state: "active" },
                { name: "ZONA", state: "dim" },
                { name: "AGENCIA", state: "new" },
              ],
              rightRows: [
                { cells: ["0101", "LIMA CENTRO", "CAMANA"], state: "ok", badge: "Match", inspect: "Agencia CAMANA." },
                { cells: ["0102", "LIMA OESTE", "CALLAO"], state: "match", badge: "Match", inspect: "Agencia CALLAO." },
                { cells: ["0103", "LIMA ESTE", "RIMAC"], state: "ok", badge: "Match", inspect: "Agencia RIMAC." },
              ],
            },
            resultCols: [
              { name: "AGENCIA", state: "new" },
              { name: "INGRESO_PROMEDIO", state: "active" },
            ],
            resultRows: [
              { cells: ["CAMANA", "3600"], state: "ok", inspect: "CAMANA: 3,600." },
              { cells: ["CALLAO", "5600"], state: "match", inspect: "CALLAO: 5,600." },
              { cells: ["RIMAC", "1600"], state: "ok", inspect: "RIMAC: 1,600." },
            ],
            resultNote: "3 agencias con nombre",
          },
          {
            pill: "3. WHERE > 4000",
            pipelineIdx: 2,
            activeLines: [7],
            transformLabel: "INGRESO_PROMEDIO > 4000",
            explain:
              "Compara cada agencia contra el promedio global (4,000). Solo CALLAO (5,600) supera la media; CAMANA (3,600) y RIMAC (1,600) salen.",
            sourceCols: [
              { name: "AGENCIA", state: "active" },
              { name: "INGRESO_PROMEDIO", state: "new" },
            ],
            sourceRows: [
              { cells: ["CAMANA", "3600"], state: "out", badge: "× <= 4000", inspect: "CAMANA (3,600) no supera 4,000." },
              { cells: ["CALLAO", "5600"], state: "match", badge: "✓ > 4000", inspect: "CALLAO (5,600) supera el promedio global." },
              { cells: ["RIMAC", "1600"], state: "out", badge: "× <= 4000", inspect: "RIMAC (1,600) no supera 4,000." },
            ],
            sourceNote: "1 agencia calificada",
            resultCols: [
              { name: "AGENCIA", state: "active" },
              { name: "INGRESO_PROMEDIO", state: "new" },
            ],
            resultRows: [
              { cells: ["CALLAO", "5600"], state: "match", inspect: "Única agencia por encima de 4,000." },
            ],
            resultNote: "1 fila superviviente",
          },
          {
            pill: "4. SELECT + ORDER",
            pipelineIdx: 3,
            activeLines: [4, 8],
            transformLabel: "Salida final ordenada",
            explain: "Proyecta AGENCIA e INGRESO_PROMEDIO y ordena descendentemente retornando CALLAO (5,600).",
            sourceCols: [
              { name: "AGENCIA", state: "active" },
              { name: "INGRESO_PROMEDIO", state: "new" },
            ],
            sourceRows: [
              { cells: ["CALLAO", "5600"], state: "match", badge: "1°", inspect: "Agencia líder en ingreso promedio." },
            ],
            sourceNote: "Reporte ejecutivo listo",
            resultCols: [
              { name: "AGENCIA", state: "active" },
              { name: "INGRESO_PROMEDIO", state: "new" },
            ],
            resultRows: [
              { cells: ["CALLAO", "5600"], state: "enter", inspect: "Resultado final: CALLAO (5,600)." },
            ],
            resultNote: "Resultado final: 1 fila",
          },
        ],
      },
    ],
    quiz: {
      question:
        "¿Cuándo conviene usar una CTE (WITH) en lugar de una tabla temporal (#tabla)?",
      options: [
        "Cuando necesitas que los datos se guarden para siempre en la base de datos.",
        "Cuando el cálculo se usa dentro de una sola consulta y buscas dividir la lógica en bloques legibles.",
        "Cuando necesitas compartir la tabla entre diferentes usuarios conectados al servidor.",
      ],
      correctIdx: 1,
      feedbackOk:
        "¡Correcto! Una CTE vive solo durante una sentencia SQL y hace que las consultas complejas sean mucho más claras y mantenibles.",
      feedbackErr:
        "Piénsalo así: las CTEs son transitorias para una única consulta; si necesitas reutilizar la tabla en varias consultas de la sesión, conviene #tabla.",
    },
  },
];
