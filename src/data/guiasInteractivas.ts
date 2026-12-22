export interface GuideSchemaCol {
  name: string;
  type: string;
}

export interface GuidePipelineStep {
  order: number;
  stage: string;
  snippet: string;
  badge: string;
  activeLines: number[]; // 1-based line numbers highlighted in codeLines
  explanation: string;
  table: {
    headers: string[];
    rows: (string | number)[][];
    highlightCol?: number;
    highlightRows?: number[];
    summaryNote?: string;
  };
}

export interface GuideModule {
  num: number;
  title: string;
  subtitle: string;
  locked: boolean;
  // For free modules (1-4)
  intro?: string;
  codeLines?: string[];
  steps?: GuidePipelineStep[];
  previewImg?: string;
  // For locked modules (5-8)
  teaserCode?: string[];
  cliffhanger?: string;
}

export interface InteractiveGuide {
  id: string;
  tool: string;
  title: string;
  tagline: string;
  color: string;
  logo: string;
  fileName: string;
  langBadge: string;
  durationLabel: string;
  courseHref: string;
  courseLabel: string;
  previews: [string, string];
  dataset: {
    name: string;
    description: string;
    rowCount: string;
    columns: GuideSchemaCol[];
  };
  modules: GuideModule[];
}

export const INTERACTIVE_GUIDES: InteractiveGuide[] = [
  {
    id: "sql",
    tool: "SQL",
    title: "Apuntes Interactivos de SQL",
    tagline: "Ve cómo ejecuta el motor SQL cada cláusula fila por fila",
    color: "#3b82f6",
    logo: "/img/formation/2sqlserver.png",
    fileName: "consulta.sql",
    langBadge: "SQL Server",
    durationLabel: "8 módulos · ~35 min",
    courseHref: "/cursos/sql",
    courseLabel: "Ver curso SQL for Data Analyst",
    previews: ["/img/recursos/sql-1.webp", "/img/recursos/sql-2.webp"],
    dataset: {
      name: "Tabla: empleados_ventas",
      description: "Registro mensual de asesores comerciales y ventas cerradas.",
      rowCount: "6 filas base",
      columns: [
        { name: "id", type: "INT · PK" },
        { name: "nombre", type: "VARCHAR" },
        { name: "sede", type: "VARCHAR" },
        { name: "ventas", type: "DECIMAL" },
        { name: "meta", type: "DECIMAL" },
      ],
    },
    modules: [
      {
        num: 1,
        title: "Cómo corre un SELECT real",
        subtitle: "FROM · WHERE · SELECT · ORDER BY · TOP",
        locked: false,
        intro: "Aunque escribes SELECT primero, el motor SQL lo ejecuta casi al final. Avanza paso a paso y mira cómo cambia la tabla.",
        previewImg: "/img/recursos/sql-1.webp",
        codeLines: [
          "SELECT TOP 2 nombre, sede, ventas",
          "FROM empleados_ventas",
          "WHERE ventas >= 15000",
          "ORDER BY ventas DESC;",
        ],
        steps: [
          {
            order: 1,
            stage: "FROM",
            snippet: "FROM empleados_ventas",
            badge: "escrito #2",
            activeLines: [2],
            explanation: "SQL siempre empieza por FROM: carga en memoria las 6 filas completas de la tabla base.",
            table: {
              headers: ["id", "nombre", "sede", "ventas", "meta"],
              rows: [
                [1, "Camila", "Lima", 24500, 20000],
                [2, "Mateo", "Cusco", 12800, 15000],
                [3, "Valeria", "Lima", 19200, 18000],
                [4, "Diego", "Arequipa", 15600, 15000],
                [5, "Sofía", "Lima", 9400, 12000],
                [6, "Lucas", "Cusco", 21800, 20000],
              ],
              summaryNote: "6 filas cargadas en memoria",
            },
          },
          {
            order: 2,
            stage: "WHERE",
            snippet: "WHERE ventas >= 15000",
            badge: "escrito #3",
            activeLines: [3],
            explanation: "Filtra fila por fila y descarta a Mateo (12,800) y Sofía (9,400) porque no superan los 15,000.",
            table: {
              headers: ["id", "nombre", "sede", "ventas", "meta"],
              rows: [
                [1, "Camila", "Lima", 24500, 20000],
                [3, "Valeria", "Lima", 19200, 18000],
                [4, "Diego", "Arequipa", 15600, 15000],
                [6, "Lucas", "Cusco", 21800, 20000],
              ],
              highlightCol: 3,
              summaryNote: "4 filas pasan el filtro",
            },
          },
          {
            order: 3,
            stage: "SELECT",
            snippet: "SELECT nombre, sede, ventas",
            badge: "escrito #1",
            activeLines: [1],
            explanation: "Recién aquí el motor proyecta solo las 3 columnas pedidas y descarta id y meta.",
            table: {
              headers: ["nombre", "sede", "ventas"],
              rows: [
                ["Camila", "Lima", 24500],
                ["Valeria", "Lima", 19200],
                ["Diego", "Arequipa", 15600],
                ["Lucas", "Cusco", 21800],
              ],
              summaryNote: "3 columnas proyectadas",
            },
          },
          {
            order: 4,
            stage: "ORDER + TOP",
            snippet: "ORDER BY ventas DESC · TOP 2",
            badge: "escrito #4",
            activeLines: [1, 4],
            explanation: "Ordena de mayor a menor venta y corta el resultado con TOP 2: ¡listo el ranking!",
            table: {
              headers: ["nombre", "sede", "ventas"],
              rows: [
                ["Camila", "Lima", 24500],
                ["Lucas", "Cusco", 21800],
              ],
              highlightRows: [0, 1],
              summaryNote: "Resultado final: Top 2 asesores",
            },
          },
        ],
      },
      {
        num: 2,
        title: "Filtros compuestos y NULL",
        subtitle: "IN · BETWEEN · IS NOT NULL",
        locked: false,
        intro: "Aprende por qué usar = NULL falla en entrevistas técnicas y cómo combinar condiciones limpias con IN.",
        previewImg: "/img/recursos/sql-2.webp",
        codeLines: [
          "SELECT nombre, sede, ventas",
          "FROM empleados_ventas",
          "WHERE sede IN ('Lima', 'Cusco')",
          "  AND ventas BETWEEN 15000 AND 23000;",
        ],
        steps: [
          {
            order: 1,
            stage: "FROM",
            snippet: "Tabla completa",
            badge: "paso 1",
            activeLines: [2],
            explanation: "Partimos de los 6 registros de empleados_ventas en Lima, Cusco y Arequipa.",
            table: {
              headers: ["nombre", "sede", "ventas"],
              rows: [
                ["Camila", "Lima", 24500],
                ["Mateo", "Cusco", 12800],
                ["Valeria", "Lima", 19200],
                ["Diego", "Arequipa", 15600],
                ["Sofía", "Lima", 9400],
                ["Lucas", "Cusco", 21800],
              ],
              summaryNote: "6 filas iniciales",
            },
          },
          {
            order: 2,
            stage: "IN",
            snippet: "sede IN ('Lima', 'Cusco')",
            badge: "paso 2",
            activeLines: [3],
            explanation: "IN reemplaza varios OR repetitivos. Descarta Arequipa (Diego) en una sola línea.",
            table: {
              headers: ["nombre", "sede", "ventas"],
              rows: [
                ["Camila", "Lima", 24500],
                ["Mateo", "Cusco", 12800],
                ["Valeria", "Lima", 19200],
                ["Sofía", "Lima", 9400],
                ["Lucas", "Cusco", 21800],
              ],
              highlightCol: 1,
              summaryNote: "5 filas en Lima o Cusco",
            },
          },
          {
            order: 3,
            stage: "BETWEEN",
            snippet: "ventas BETWEEN 15000 AND 23000",
            badge: "paso 3",
            activeLines: [4],
            explanation: "BETWEEN incluye ambos extremos (15,000 y 23,000). Solo Valeria y Lucas cumplen ambas reglas.",
            table: {
              headers: ["nombre", "sede", "ventas"],
              rows: [
                ["Valeria", "Lima", 19200],
                ["Lucas", "Cusco", 21800],
              ],
              highlightRows: [0, 1],
              summaryNote: "2 asesores en rango medio-alto",
            },
          },
        ],
      },
      {
        num: 3,
        title: "Columnas calculadas con CASE",
        subtitle: "CASE WHEN · Alias · KPI de cumplimiento",
        locked: false,
        intro: "Clasifica automáticamente quién cumplió su meta comercial sin tocar Excel.",
        previewImg: "/img/recursos/sql-2.webp",
        codeLines: [
          "SELECT nombre, ventas, meta,",
          "  CASE WHEN ventas >= meta THEN 'Cumplió'",
          "       ELSE 'Pendiente' END AS estado",
          "FROM empleados_ventas;",
        ],
        steps: [
          {
            order: 1,
            stage: "LECTURA",
            snippet: "ventas vs meta",
            badge: "paso 1",
            activeLines: [1, 4],
            explanation: "SQL compara en cada fila el monto vendido frente a la meta asignada.",
            table: {
              headers: ["nombre", "ventas", "meta"],
              rows: [
                ["Camila", 24500, 20000],
                ["Mateo", 12800, 15000],
                ["Valeria", 19200, 18000],
                ["Lucas", 21800, 20000],
              ],
              summaryNote: "Comparando ventas contra meta",
            },
          },
          {
            order: 2,
            stage: "CASE WHEN",
            snippet: "ventas >= meta → 'Cumplió'",
            badge: "paso 2",
            activeLines: [2, 3],
            explanation: "Evalúa la regla fila a fila y crea la columna virtual 'estado' lista para tu dashboard.",
            table: {
              headers: ["nombre", "ventas", "meta", "estado"],
              rows: [
                ["Camila", 24500, 20000, "✅ Cumplió"],
                ["Mateo", 12800, 15000, "⏳ Pendiente"],
                ["Valeria", 19200, 18000, "✅ Cumplió"],
                ["Lucas", 21800, 20000, "✅ Cumplió"],
              ],
              highlightCol: 3,
              summaryNote: "Nueva columna 'estado' calculada al vuelo",
            },
          },
        ],
      },
      {
        num: 4,
        title: "Agrupación: GROUP BY y HAVING",
        subtitle: "SUM · COUNT · Filtro sobre grupos",
        locked: false,
        intro: "Resume miles de ventas por sede y filtra solo las sedes que superan los S/ 30,000.",
        previewImg: "/img/recursos/sql-2.webp",
        codeLines: [
          "SELECT sede, COUNT(*) AS asesores,",
          "       SUM(ventas) AS total_sede",
          "FROM empleados_ventas",
          "GROUP BY sede",
          "HAVING SUM(ventas) > 30000;",
        ],
        steps: [
          {
            order: 1,
            stage: "GROUP BY",
            snippet: "GROUP BY sede",
            badge: "paso 1",
            activeLines: [4],
            explanation: "Agrupa las 6 filas en 3 cubetas (una por cada sede: Lima, Cusco y Arequipa).",
            table: {
              headers: ["sede", "asesores", "total_sede"],
              rows: [
                ["Lima", 3, 53100],
                ["Cusco", 2, 34600],
                ["Arequipa", 1, 15600],
              ],
              summaryNote: "3 sedes agrupadas con COUNT y SUM",
            },
          },
          {
            order: 2,
            stage: "HAVING",
            snippet: "HAVING SUM(ventas) > 30000",
            badge: "paso 2",
            activeLines: [5],
            explanation: "WHERE filtra filas; HAVING filtra grupos ya sumados. Descarta Arequipa (15,600).",
            table: {
              headers: ["sede", "asesores", "total_sede"],
              rows: [
                ["Lima", 3, 53100],
                ["Cusco", 2, 34600],
              ],
              highlightRows: [0, 1],
              highlightCol: 2,
              summaryNote: "Solo sedes líderes > S/ 30,000",
            },
          },
        ],
      },
      {
        num: 5,
        title: "JOINs y modelos relacionales",
        subtitle: "INNER · LEFT · Detectar clientes sin compra",
        locked: true,
        teaserCode: [
          "SELECT c.cliente, p.producto, v.monto",
          "FROM clientes c",
          "LEFT JOIN ventas v ON c.id = v.cliente_id",
          "WHERE v.id IS NULL; -- ¡Clientes perdidos!",
        ],
        cliffhanger: "Aquí es donde el 80% se confunde entre INNER y LEFT JOIN. En el curso en vivo lo dominas con BD_BANCO real.",
      },
      {
        num: 6,
        title: "Subconsultas y CTEs (WITH)",
        subtitle: "Consultas modulares tipo analista senior",
        locked: true,
        teaserCode: [
          "WITH ventas_sede AS (",
          "  SELECT sede, SUM(ventas) AS total FROM empleados_ventas GROUP BY sede",
          ")",
          "SELECT * FROM ventas_sede WHERE total > (SELECT AVG(total) FROM ventas_sede);",
        ],
        cliffhanger: "Aprende a dividir reportes complejos en bloques limpios con WITH, el estándar que piden en entrevistas técnicas.",
      },
      {
        num: 7,
        title: "Window Functions (RANK & OVER)",
        subtitle: "Rankings por sede y acumulados móviles",
        locked: true,
        teaserCode: [
          "SELECT nombre, sede, ventas,",
          "  DENSE_RANK() OVER (PARTITION BY sede ORDER BY ventas DESC) AS puesto",
          "FROM empleados_ventas;",
        ],
        cliffhanger: "El tema estrella de las pruebas técnicas de Data Analyst: rankings, acumulados y comparativos mes a mes sin perder filas.",
      },
      {
        num: 8,
        title: "Prueba técnica real resuelta",
        subtitle: "Caso de negocio completo + optimización",
        locked: true,
        teaserCode: [
          "-- Reto real de entrevista: Cohorte de retención mensual",
          "WITH primera_compra AS ( ... )",
          "SELECT mes_cohorte, COUNT(DISTINCT cliente_id) AS retenidos ...",
        ],
        cliffhanger: "Resolvemos en vivo una prueba técnica real de empresa para que llegues seguro a tus entrevistas.",
      },
    ],
  },
  {
    id: "powerbi",
    tool: "Power BI",
    title: "Apuntes Interactivos de Power BI",
    tagline: "De datos sucios en Power Query a medidas DAX y dashboards ejecutivos",
    color: "#eab308",
    logo: "/img/formation/4Powerbi.png",
    fileName: "medidas.dax",
    langBadge: "Power BI · DAX",
    durationLabel: "8 módulos · ~40 min",
    courseHref: "/cursos/powerbi",
    courseLabel: "Ver curso Power BI for Data Analyst",
    previews: ["/img/recursos/powerbi-1.webp", "/img/recursos/powerbi-2.webp"],
    dataset: {
      name: "Modelo: Fact_Ventas",
      description: "Tabla de hechos conectada a Dim_Calendario y Dim_Producto.",
      rowCount: "12,450 filas",
      columns: [
        { name: "Fecha", type: "DATE · FK" },
        { name: "Categoria", type: "TEXT" },
        { name: "Unidades", type: "INT" },
        { name: "PrecioUnit", type: "CURRENCY" },
        { name: "CostoUnit", type: "CURRENCY" },
      ],
    },
    modules: [
      {
        num: 1,
        title: "Flujo ETL en Power Query",
        subtitle: "Limpiar texto, tipos y filas nulas en 3 pasos",
        locked: false,
        intro: "Antes de graficar, el 70% del éxito está en limpiar bien tus tablas en Power Query (se automatiza para siempre).",
        previewImg: "/img/recursos/powerbi-1.webp",
        codeLines: [
          "1. Origen = Excel.Workbook('Ventas_2026.xlsx')",
          "2. SinNulos = Table.SelectRows(Origen, [Monto] <> null)",
          "3. TipoMoneda = Table.TransformColumnTypes(SinNulos, {{\"Monto\", Currency.Type}})",
        ],
        steps: [
          {
            order: 1,
            stage: "ORIGEN",
            snippet: "Excel crudo con errores",
            badge: "paso 1",
            activeLines: [1],
            explanation: "Al importar el Excel llegan filas vacías y montos leídos como texto ('S/ 450').",
            table: {
              headers: ["Fecha", "Categoria", "Monto (Texto)"],
              rows: [
                ["2026-03-01", "Laptops", "S/ 3,200"],
                ["null", "null", "null"],
                ["2026-03-02", "Monitores", "S/ 1,150"],
                ["2026-03-03", "Laptops", "S/ 2,850"],
              ],
              summaryNote: "Datos crudos con fila nula y formato texto",
            },
          },
          {
            order: 2,
            stage: "FILTRAR NULOS",
            snippet: "Quitar filas vacías",
            badge: "paso 2",
            activeLines: [2],
            explanation: "Eliminamos las filas nulas para que no rompan los promedios ni los totales.",
            table: {
              headers: ["Fecha", "Categoria", "Monto"],
              rows: [
                ["2026-03-01", "Laptops", "S/ 3,200"],
                ["2026-03-02", "Monitores", "S/ 1,150"],
                ["2026-03-03", "Laptops", "S/ 2,850"],
              ],
              summaryNote: "Fila nula eliminada automáticamente",
            },
          },
          {
            order: 3,
            stage: "TIPOS",
            snippet: "Currency.Type",
            badge: "paso 3",
            activeLines: [3],
            explanation: "Convertimos Monto a número decimal/moneda. Ahora Power BI ya puede sumar y graficar sin errores.",
            table: {
              headers: ["Fecha", "Categoria", "Monto (S/)"],
              rows: [
                ["2026-03-01", "Laptops", 3200],
                ["2026-03-02", "Monitores", 1150],
                ["2026-03-03", "Laptops", 2850],
              ],
              highlightCol: 2,
              summaryNote: "Tabla limpia y lista para el modelo",
            },
          },
        ],
      },
      {
        num: 2,
        title: "Columna calculada vs Medida DAX",
        subtitle: "Por qué SUMX ahorra memoria y recalcula dinámico",
        locked: false,
        intro: "El error más común al empezar en Power BI es crear columnas para todo. Mira cómo trabaja una Medida DAX.",
        previewImg: "/img/recursos/powerbi-2.webp",
        codeLines: [
          "Ventas Totales :=",
          "SUMX(",
          "  Fact_Ventas,",
          "  Fact_Ventas[Unidades] * Fact_Ventas[PrecioUnit]",
          ")",
        ],
        steps: [
          {
            order: 1,
            stage: "ITERACIÓN",
            snippet: "Unidades * PrecioUnit",
            badge: "paso 1",
            activeLines: [2, 4],
            explanation: "SUMX recorre cada fila en memoria multiplicando unidades por precio sin inflar el peso del archivo .pbix.",
            table: {
              headers: ["Categoria", "Unidades", "PrecioUnit", "Subtotal (memoria)"],
              rows: [
                ["Laptops", 4, 3000, 12000],
                ["Monitores", 6, 900, 5400],
                ["Accesorios", 15, 120, 1800],
              ],
              highlightCol: 3,
              summaryNote: "Cálculo fila a fila en memoria RAM",
            },
          },
          {
            order: 2,
            stage: "AGREGACIÓN",
            snippet: "Suma total dinámica",
            badge: "paso 2",
            activeLines: [1, 2],
            explanation: "Suma todos los subtotales y responde al instante cuando el gerente cambia cualquier filtro.",
            table: {
              headers: ["Medida DAX", "Resultado KPI"],
              rows: [["Ventas Totales", "S/ 19,200"]],
              highlightRows: [0],
              summaryNote: "KPI listo para tarjeta o gráfico",
            },
          },
        ],
      },
      {
        num: 3,
        title: "Margen % con DIVIDE seguro",
        subtitle: "Evitar errores de división entre cero (Infinity)",
        locked: false,
        intro: "Nunca uses '/' directo en DAX: usa DIVIDE para proteger tus tarjetas ejecutivas.",
        previewImg: "/img/recursos/powerbi-2.webp",
        codeLines: [
          "Margen % :=",
          "VAR Utilidad = [Ventas Totales] - [Costo Total]",
          "RETURN",
          "DIVIDE( Utilidad, [Ventas Totales], 0 )",
        ],
        steps: [
          {
            order: 1,
            stage: "VAR",
            snippet: "Utilidad = Ventas - Costo",
            badge: "paso 1",
            activeLines: [2],
            explanation: "Guardamos la utilidad en una variable VAR para que la fórmula sea legible y se calcule una sola vez.",
            table: {
              headers: ["Categoria", "Ventas", "Costo", "Utilidad"],
              rows: [
                ["Laptops", 12000, 8400, 3600],
                ["Monitores", 5400, 3510, 1890],
                ["Accesorios", 1800, 900, 900],
              ],
              highlightCol: 3,
              summaryNote: "Utilidad bruta calculada por categoría",
            },
          },
          {
            order: 2,
            stage: "DIVIDE",
            snippet: "DIVIDE(Utilidad, Ventas, 0)",
            badge: "paso 2",
            activeLines: [4],
            explanation: "Calcula el porcentaje de rentabilidad y devuelve 0 en vez de error si un mes no tuvo ventas.",
            table: {
              headers: ["Categoria", "Utilidad", "Margen %"],
              rows: [
                ["Laptops", 3600, "30.0%"],
                ["Monitores", 1890, "35.0%"],
                ["Accesorios", 900, "50.0%"],
              ],
              highlightCol: 2,
              summaryNote: "Rentabilidad lista sin errores NaN",
            },
          },
        ],
      },
      {
        num: 4,
        title: "Contexto de filtro interactivo",
        subtitle: "Cómo un slicer modifica tus medidas en vivo",
        locked: false,
        intro: "Entender el Filter Context es la llave maestra de Power BI. Mira qué pasa al filtrar solo 'Laptops'.",
        previewImg: "/img/recursos/powerbi-2.webp",
        codeLines: [
          "-- Usuario selecciona en Segmentador:",
          "Dim_Producto[Categoria] = \"Laptops\"",
          "-- Power BI filtra Fact_Ventas y recalcula:",
          "[Ventas Totales]  |  [Margen %]",
        ],
        steps: [
          {
            order: 1,
            stage: "SIN FILTRO",
            snippet: "Todas las categorías",
            badge: "paso 1",
            activeLines: [4],
            explanation: "Sin segmentadores activos, las tarjetas muestran el consolidado total de la empresa.",
            table: {
              headers: ["Filtro activo", "Ventas Totales", "Margen %"],
              rows: [["Todas", "S/ 19,200", "33.3%"]],
              summaryNote: "Contexto global",
            },
          },
          {
            order: 2,
            stage: "SLICER ACTIVO",
            snippet: "Categoria = 'Laptops'",
            badge: "paso 2",
            activeLines: [2, 4],
            explanation: "Al hacer clic en Laptops, el filtro viaja por la relación 1 → * y recalcula cada KPI al instante.",
            table: {
              headers: ["Filtro activo", "Ventas Totales", "Margen %"],
              rows: [["Laptops", "S/ 12,000", "30.0%"]],
              highlightRows: [0],
              summaryNote: "Filtro propagado por el modelo estrella",
            },
          },
        ],
      },
      {
        num: 5,
        title: "Modelado en Estrella (1 → *)",
        subtitle: "Tablas de hechos, dimensiones y Dim_Calendario",
        locked: true,
        teaserCode: [
          "Dim_Calendario (1) ──▶ (*) Fact_Ventas",
          "Dim_Producto   (1) ──▶ (*) Fact_Ventas",
          "Dim_Cliente    (1) ──▶ (*) Fact_Ventas",
        ],
        cliffhanger: "Sin un buen Modelo Estrella tus medidas DAX fallan. En el curso armamos un modelo profesional desde cero.",
      },
      {
        num: 6,
        title: "CALCULATE y ALL (DAX avanzado)",
        subtitle: "Participación % sobre el total y filtros forzados",
        locked: true,
        teaserCode: [
          "% Participación :=",
          "DIVIDE(",
          "  [Ventas Totales],",
          "  CALCULATE([Ventas Totales], ALL(Dim_Producto))",
          ")",
        ],
        cliffhanger: "CALCULATE es la función más poderosa de Power BI. Descubre cómo alterar contextos de filtro sin volverte loco.",
      },
      {
        num: 7,
        title: "Inteligencia de Tiempo (YoY / MoM)",
        subtitle: "SAMEPERIODLASTYEAR, YTD y crecimiento %",
        locked: true,
        teaserCode: [
          "Ventas Año Anterior :=",
          "CALCULATE([Ventas Totales], SAMEPERIODLASTYEAR(Dim_Calendario[Fecha]))",
          "Crecimiento YoY % := DIVIDE([Ventas Totales] - [Ventas Año Anterior], [Ventas Año Anterior])",
        ],
        cliffhanger: "Lo primero que te pide cualquier gerente: comparar este mes contra el año pasado con flechas verdes y rojas.",
      },
      {
        num: 8,
        title: "Dashboard Ejecutivo y Publicación",
        subtitle: "Diseño UX, storytelling y Power BI Service",
        locked: true,
        teaserCode: [
          "✓ Jerarquía visual en Z + paleta corporativa",
          "✓ Tooltips personalizados y navegación por marcadores",
          "✓ Publicación y actualización programada en la nube",
        ],
        cliffhanger: "Construye un tablero de nivel portafolio real para presentar en entrevistas y en tu trabajo.",
      },
    ],
  },
  {
    id: "excel",
    tool: "Excel",
    title: "Apuntes Interactivos de Excel",
    tagline: "Fórmulas modernas (BUSCARX, SI.CONJUNTO) y automatización analítica",
    color: "#16a34a",
    logo: "/img/formation/3Excel.png",
    fileName: "reporte.xlsx",
    langBadge: "Excel 365",
    durationLabel: "8 módulos · ~35 min",
    courseHref: "/cursos/excel",
    courseLabel: "Ver curso Excel for Data Analyst",
    previews: ["/img/recursos/excel-1.webp", "/img/recursos/excel-2.webp"],
    dataset: {
      name: "Tabla: Pedidos_2026",
      description: "Pedidos de clientes con SKU, cantidad y estado de entrega.",
      rowCount: "5 filas ejemplo",
      columns: [
        { name: "Pedido", type: "TEXTO" },
        { name: "SKU", type: "CÓDIGO" },
        { name: "Cantidad", type: "NÚMERO" },
        { name: "Precio", type: "MONEDA" },
        { name: "Canal", type: "TEXTO" },
      ],
    },
    modules: [
      {
        num: 1,
        title: "BUSCARX reemplaza a BUSCARV",
        subtitle: "Cruza tablas a izquierda o derecha sin errores #N/A",
        locked: false,
        intro: "Olvídate de contar columnas con BUSCARV. Mira paso a paso cómo BUSCARX trae el precio y maneja faltantes.",
        previewImg: "/img/recursos/excel-1.webp",
        codeLines: [
          "=BUSCARX(",
          "  B2,                  // SKU buscado",
          "  Catalogo[SKU],       // Columna donde busca",
          "  Catalogo[Precio],    // Columna que devuelve",
          "  \"Sin registro\"       // Si no existe",
          ")",
        ],
        steps: [
          {
            order: 1,
            stage: "BUSCAR SKU",
            snippet: "Valor buscado: B2",
            badge: "paso 1",
            activeLines: [2, 3],
            explanation: "Excel toma el SKU del pedido (ej. LP-101) y lo ubica dentro de la columna Catalogo[SKU].",
            table: {
              headers: ["Pedido", "SKU", "Cantidad"],
              rows: [
                ["P-001", "LP-101", 2],
                ["P-002", "MN-205", 3],
                ["P-003", "XX-999", 1],
              ],
              highlightCol: 1,
              summaryNote: "Buscando cada SKU en el catálogo maestro",
            },
          },
          {
            order: 2,
            stage: "DEVOLVER",
            snippet: "Catalogo[Precio] + respaldo",
            badge: "paso 2",
            activeLines: [4, 5],
            explanation: "Trae el precio exacto y, si el código XX-999 no existe, muestra 'Sin registro' en vez de #N/A.",
            table: {
              headers: ["Pedido", "SKU", "Precio (BUSCARX)"],
              rows: [
                ["P-001", "LP-101", "S/ 3,200"],
                ["P-002", "MN-205", "S/ 950"],
                ["P-003", "XX-999", "Sin registro"],
              ],
              highlightCol: 2,
              summaryNote: "Cruce limpio sin SI.ERROR extra",
            },
          },
        ],
      },
      {
        num: 2,
        title: "SUMAR.SI.CONJUNTO multicriterio",
        subtitle: "Suma ventas filtrando por canal y monto a la vez",
        locked: false,
        intro: "Crea resúmenes ejecutivos automáticos sin copiar ni pegar filas manualmente.",
        previewImg: "/img/recursos/excel-2.webp",
        codeLines: [
          "=SUMAR.SI.CONJUNTO(",
          "  Pedidos[Total],",
          "  Pedidos[Canal], \"Web\",",
          "  Pedidos[Estado], \"Entregado\"",
          ")",
        ],
        steps: [
          {
            order: 1,
            stage: "CRITERIOS",
            snippet: "Canal='Web' y Entregado",
            badge: "paso 1",
            activeLines: [3, 4],
            explanation: "Evalúa ambas condiciones al mismo tiempo y selecciona solo las filas que cumplen las dos.",
            table: {
              headers: ["Pedido", "Canal", "Estado", "Total"],
              rows: [
                ["P-001", "Web", "Entregado", 6400],
                ["P-002", "Tienda", "Entregado", 2850],
                ["P-004", "Web", "Cancelado", 1200],
                ["P-005", "Web", "Entregado", 3100],
              ],
              highlightRows: [0, 3],
              summaryNote: "2 pedidos cumplen ambos filtros",
            },
          },
          {
            order: 2,
            stage: "SUMA FINAL",
            snippet: "Pedidos[Total]",
            badge: "paso 2",
            activeLines: [1, 2],
            explanation: "Suma únicamente los totales de P-001 y P-005: S/ 9,500 listos para tu cuadro gerencial.",
            table: {
              headers: ["KPI", "Resultado"],
              rows: [["Ventas Web Entregadas", "S/ 9,500"]],
              highlightRows: [0],
              summaryNote: "Actualización automática al agregar filas",
            },
          },
        ],
      },
      {
        num: 3,
        title: "Reglas limpias con SI.CONJUNTO",
        subtitle: "Adiós a los SI anidados imposibles de leer",
        locked: false,
        intro: "Segmenta clientes en Oro, Plata y Bronce con una fórmula clara que cualquiera entiende.",
        previewImg: "/img/recursos/excel-2.webp",
        codeLines: [
          "=SI.CONJUNTO(",
          "  D2 >= 5000, \"Oro\",",
          "  D2 >= 2000, \"Plata\",",
          "  VERDADERO,  \"Bronce\"",
          ")",
        ],
        steps: [
          {
            order: 1,
            stage: "EVALUACIÓN",
            snippet: "De mayor a menor umbral",
            badge: "paso 1",
            activeLines: [2, 3, 4],
            explanation: "Excel evalúa cada regla en orden y asigna el primer segmento que se cumpla.",
            table: {
              headers: ["Pedido", "Total (D)", "Segmento"],
              rows: [
                ["P-001", 6400, "🥇 Oro"],
                ["P-002", 2850, "🥈 Plata"],
                ["P-003", 950, "🥉 Bronce"],
              ],
              highlightCol: 2,
              summaryNote: "Segmentación automática sin paréntesis anidados",
            },
          },
        ],
      },
      {
        num: 4,
        title: "FILTRAR y UNICOS dinámicos",
        subtitle: "Tablas que se actualizan solas al escribir",
        locked: false,
        intro: "Las fórmulas matriciales de Excel 365 generan listas limpias al instante sin tocar filtros manuales.",
        previewImg: "/img/recursos/excel-2.webp",
        codeLines: [
          "=ORDENAR(",
          "  FILTRAR(Pedidos, Pedidos[Canal]=\"Web\"),",
          "  4, -1",
          ")",
        ],
        steps: [
          {
            order: 1,
            stage: "FILTRAR",
            snippet: "Pedidos[Canal] = 'Web'",
            badge: "paso 1",
            activeLines: [2],
            explanation: "Extrae dinámicamente todos los pedidos del canal Web hacia una nueva tabla.",
            table: {
              headers: ["Pedido", "Canal", "Total"],
              rows: [
                ["P-001", "Web", 6400],
                ["P-005", "Web", 3100],
                ["P-004", "Web", 1200],
              ],
              summaryNote: "Tabla dinámica desbordada automáticamente",
            },
          },
          {
            order: 2,
            stage: "ORDENAR",
            snippet: "Columna 4 descendente (-1)",
            badge: "paso 2",
            activeLines: [1, 3],
            explanation: "Ordena de mayor a menor venta en tiempo real cada vez que entra un nuevo pedido.",
            table: {
              headers: ["Pedido", "Canal", "Total"],
              rows: [
                ["P-001", "Web", 6400],
                ["P-005", "Web", 3100],
                ["P-004", "Web", 1200],
              ],
              highlightRows: [0],
              summaryNote: "Top pedidos Web ordenados en vivo",
            },
          },
        ],
      },
      {
        num: 5,
        title: "Power Query en Excel (ETL)",
        subtitle: "Une 12 archivos mensuales con 1 clic en Actualizar",
        locked: true,
        teaserCode: [
          "Carpeta 'Ventas_2026/' (12 Excel) ──▶ Power Query",
          "  → Limpieza automática + columna Mes",
          "  → Clic en 'Actualizar todo' = reporte listo en 3 seg",
        ],
        cliffhanger: "Deja de perder 4 horas cada lunes copiando y pegando Excels. Automatiza el consolidado completo.",
      },
      {
        num: 6,
        title: "Power Pivot y Modelo de Datos",
        subtitle: "Cruza millones de filas sin que Excel se cuelgue",
        locked: true,
        teaserCode: [
          "Total Ventas := SUMX(Fact_Pedidos, [Cantidad] * [Precio])",
          "Crecimiento % := ([Total Ventas] - [Meta]) / [Meta]",
        ],
        cliffhanger: "El secreto mejor guardado de Excel analítico: relaciones entre tablas y fórmulas DAX dentro del mismo Excel.",
      },
      {
        num: 7,
        title: "Tablas Dinámicas + Segmentadores",
        subtitle: "Conexión múltiple y gráficos ejecutivos",
        locked: true,
        teaserCode: [
          "Segmentador [Sede] + Escala de Tiempo [Mes]",
          "  ──▶ Controla 4 Tablas Dinámicas y 5 Gráficos a la vez",
        ],
        cliffhanger: "Convierte hojas llenas de números en reportes interactivos que impresionan en reuniones.",
      },
      {
        num: 8,
        title: "Dashboard Financiero Integrador",
        subtitle: "Principios UX, KPIs y alertas automáticas",
        locked: true,
        teaserCode: [
          "✓ Panel gerencial con variación mensual y semáforos",
          "✓ Flujo de caja y rentabilidad por línea de negocio",
        ],
        cliffhanger: "Terminas el curso con un dashboard financiero profesional listo para tu trabajo o portafolio.",
      },
    ],
  },
  {
    id: "python",
    tool: "Python",
    title: "Apuntes Interactivos de Python",
    tagline: "Domina Pandas paso a paso: limpieza, filtros y análisis en segundos",
    color: "#0ea5e9",
    logo: "/img/formation/5Python.png",
    fileName: "analisis.py",
    langBadge: "Python · Pandas",
    durationLabel: "8 módulos · ~40 min",
    courseHref: "/cursos/python",
    courseLabel: "Ver curso Python for Data Analyst",
    previews: ["/img/recursos/python-1.webp", "/img/recursos/python-2.webp"],
    dataset: {
      name: "DataFrame: df_ordenes",
      description: "Dataset e-commerce con ventas, categoría y país.",
      rowCount: "5 filas muestra",
      columns: [
        { name: "orden_id", type: "int64" },
        { name: "pais", type: "object" },
        { name: "categoria", type: "object" },
        { name: "monto", type: "float64" },
      ],
    },
    modules: [
      {
        num: 1,
        title: "Cargar y explorar con Pandas",
        subtitle: "read_csv · head() · info()",
        locked: false,
        intro: "Con solo 3 líneas de Python cargas cientos de miles de filas que harían colapsar una hoja de cálculo.",
        previewImg: "/img/recursos/python-1.webp",
        codeLines: [
          "import pandas as pd",
          "df = pd.read_csv('ordenes.csv')",
          "df.head(4)",
        ],
        steps: [
          {
            order: 1,
            stage: "READ_CSV",
            snippet: "pd.read_csv('ordenes.csv')",
            badge: "paso 1",
            activeLines: [1, 2],
            explanation: "Pandas lee el archivo completo en memoria y crea un DataFrame estructurado por columnas.",
            table: {
              headers: ["orden_id", "pais", "categoria", "monto"],
              rows: [
                [101, "Perú", "Tech", 1850.0],
                [102, "Chile", "Hogar", 420.0],
                [103, "Perú", "Tech", 2400.0],
                [104, "Colombia", "Moda", 310.0],
                [105, "Perú", "Hogar", 690.0],
              ],
              summaryNote: "DataFrame df: 5 filas × 4 columnas",
            },
          },
          {
            order: 2,
            stage: "HEAD(4)",
            snippet: "df.head(4)",
            badge: "paso 2",
            activeLines: [3],
            explanation: "Inspeccionamos las primeras 4 filas para validar nombres de columnas y formatos numéricos.",
            table: {
              headers: ["orden_id", "pais", "categoria", "monto"],
              rows: [
                [101, "Perú", "Tech", 1850.0],
                [102, "Chile", "Hogar", 420.0],
                [103, "Perú", "Tech", 2400.0],
                [104, "Colombia", "Moda", 310.0],
              ],
              highlightRows: [0, 1, 2, 3],
              summaryNote: "Vista rápida de verificación",
            },
          },
        ],
      },
      {
        num: 2,
        title: "Filtrado booleano y .query()",
        subtitle: "Filtra tablas grandes en una línea legible",
        locked: false,
        intro: "Extrae pedidos de alto valor en Perú usando máscaras booleanas o .query().",
        previewImg: "/img/recursos/python-2.webp",
        codeLines: [
          "peru_top = df.query(",
          "  \"pais == 'Perú' and monto >= 1000\"",
          ")",
          "peru_top[['orden_id', 'categoria', 'monto']]",
        ],
        steps: [
          {
            order: 1,
            stage: "QUERY",
            snippet: "pais == 'Perú' and monto >= 1000",
            badge: "paso 1",
            activeLines: [1, 2],
            explanation: "Evalúa ambas condiciones sobre todo el DataFrame a velocidad vectorizada.",
            table: {
              headers: ["orden_id", "pais", "categoria", "monto"],
              rows: [
                [101, "Perú", "Tech", 1850.0],
                [103, "Perú", "Tech", 2400.0],
              ],
              highlightRows: [0, 1],
              summaryNote: "2 órdenes cumplen ambas condiciones",
            },
          },
          {
            order: 2,
            stage: "SELECCIÓN",
            snippet: "[['orden_id', 'categoria', 'monto']]",
            badge: "paso 2",
            activeLines: [4],
            explanation: "Selecciona únicamente las 3 columnas necesarias para exportar o graficar.",
            table: {
              headers: ["orden_id", "categoria", "monto"],
              rows: [
                [101, "Tech", 1850.0],
                [103, "Tech", 2400.0],
              ],
              highlightCol: 2,
              summaryNote: "Subconjunto limpio listo",
            },
          },
        ],
      },
      {
        num: 3,
        title: "Crear columnas vectorizadas",
        subtitle: "IGV, montos netos y etiquetas sin bucles for",
        locked: false,
        intro: "En Pandas nunca uses bucles for para calcular columnas: las operaciones vectorizadas son 100x más rápidas.",
        previewImg: "/img/recursos/python-2.webp",
        codeLines: [
          "df['igv'] = (df['monto'] * 0.18).round(2)",
          "df['total'] = df['monto'] + df['igv']",
          "df[['orden_id', 'monto', 'igv', 'total']].head(3)",
        ],
        steps: [
          {
            order: 1,
            stage: "IGV 18%",
            snippet: "df['monto'] * 0.18",
            badge: "paso 1",
            activeLines: [1],
            explanation: "Multiplica toda la columna monto por 0.18 de una sola vez y redondea a 2 decimales.",
            table: {
              headers: ["orden_id", "monto", "igv"],
              rows: [
                [101, 1850.0, 333.0],
                [102, 420.0, 75.6],
                [103, 2400.0, 432.0],
              ],
              highlightCol: 2,
              summaryNote: "Columna 'igv' agregada en milisegundos",
            },
          },
          {
            order: 2,
            stage: "TOTAL",
            snippet: "monto + igv",
            badge: "paso 2",
            activeLines: [2, 3],
            explanation: "Suma ambas columnas vectorialmente y deja el monto facturado listo.",
            table: {
              headers: ["orden_id", "monto", "igv", "total"],
              rows: [
                [101, 1850.0, 333.0, 2183.0],
                [102, 420.0, 75.6, 495.6],
                [103, 2400.0, 432.0, 2832.0],
              ],
              highlightCol: 3,
              summaryNote: "Facturación neta lista",
            },
          },
        ],
      },
      {
        num: 4,
        title: "Resumen rápido con groupby()",
        subtitle: "Total y ticket promedio por país",
        locked: false,
        intro: "Lo equivalente a una Tabla Dinámica o GROUP BY de SQL en dos líneas de código.",
        previewImg: "/img/recursos/python-2.webp",
        codeLines: [
          "resumen = df.groupby('pais')['monto'].agg(['count', 'sum', 'mean'])",
          "resumen.sort_values('sum', ascending=False)",
        ],
        steps: [
          {
            order: 1,
            stage: "GROUPBY + AGG",
            snippet: "count, sum, mean por país",
            badge: "paso 1",
            activeLines: [1],
            explanation: "Agrupa por país y calcula pedidos, venta total y ticket promedio en una sola tabla.",
            table: {
              headers: ["pais", "count", "sum", "mean"],
              rows: [
                ["Chile", 1, 420.0, 420.0],
                ["Colombia", 1, 310.0, 310.0],
                ["Perú", 3, 4940.0, 1646.7],
              ],
              summaryNote: "3 métricas calculadas simultáneamente",
            },
          },
          {
            order: 2,
            stage: "SORT_VALUES",
            snippet: "Ordenar por mayor venta",
            badge: "paso 2",
            activeLines: [2],
            explanation: "Ordena descendentemente para identificar al país líder de inmediato.",
            table: {
              headers: ["pais", "count", "sum", "mean"],
              rows: [
                ["Perú", 3, 4940.0, 1646.7],
                ["Chile", 1, 420.0, 420.0],
                ["Colombia", 1, 310.0, 310.0],
              ],
              highlightRows: [0],
              highlightCol: 2,
              summaryNote: "Perú lidera con S/ 4,940",
            },
          },
        ],
      },
      {
        num: 5,
        title: "Merge y cruce multi-tabla",
        subtitle: "pd.merge() + detección de duplicados",
        locked: true,
        teaserCode: [
          "df_full = pd.merge(df_ordenes, df_clientes, on='cliente_id', how='left')",
          "df_full[df_full['segmento'].isna()] # Clientes sin clasificar",
        ],
        cliffhanger: "Cruza bases de CRM, ventas y finanzas sin que Excel explote por superar el millón de filas.",
      },
      {
        num: 6,
        title: "Limpieza de nulos y outliers",
        subtitle: "fillna, regex, fechas y método IQR",
        locked: true,
        teaserCode: [
          "Q1, Q3 = df['monto'].quantile([0.25, 0.75])",
          "outliers = df[df['monto'] > Q3 + 1.5 * (Q3 - Q1)]",
        ],
        cliffhanger: "Aprende a limpiar datasets reales sucios con fechas rotas, espacios ocultos y valores atípicos.",
      },
      {
        num: 7,
        title: "Visualización con Matplotlib & Seaborn",
        subtitle: "Gráficos estadísticos y distribuciones",
        locked: true,
        teaserCode: [
          "sns.boxplot(data=df, x='pais', y='monto', palette='Blues')",
          "plt.title('Distribución de ticket por país')",
        ],
        cliffhanger: "Descubre patrones ocultos y correlaciones que un gráfico de barras tradicional nunca muestra.",
      },
      {
        num: 8,
        title: "Automatización de reportes y EDA",
        subtitle: "Script que genera Excel + gráficos en 1 clic",
        locked: true,
        teaserCode: [
          "with pd.ExcelWriter('Reporte_Semanal.xlsx') as writer:",
          "    resumen.to_excel(writer, sheet_name='KPIs')",
        ],
        cliffhanger: "Crea tu propio script en Jupyter que limpia los datos y exporta el reporte gerencial automáticamente.",
      },
    ],
  },
];
