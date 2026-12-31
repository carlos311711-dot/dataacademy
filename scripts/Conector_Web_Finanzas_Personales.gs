/**
 * ============================================================================
 *  CONECTOR WEB CENTRAL -> GOOGLE SHEETS (PERSONAL V3 + PAREJA V2)
 * ============================================================================
 *  Soporta ambos productos de Data Academy en una sola Web App (/exec):
 *    - producto = 'personal' (por defecto): BD A:M, fórmulas J:M
 *    - producto = 'pareja':                 BD A:N (col J = Gasto de / Persona), fórmulas K:N
 *  Además valida compradores contra BD_CLIENTE (?action=verificar_cliente&email=...).
 */

const CONFIG_WEB_FP = {
  // Plantilla maestra limpia — Finanzas Personales V3
  SPREADSHEET_ID: '1-LR7QnMumWxJ3qUMYuTt6V_65GfuCRQVN3J3846ukUA',
  CARPETA_CLIENTES_ID: '1FYfaNiw2aRRhIle0ZVpOaAkTM_Lpah-1',
  // Plantilla maestra limpia — Finanzas en Pareja V2
  SPREADSHEET_ID_PAREJA: '1qSdUGr4H45VSiuNrK6W5-ZWlrZouQqfxk_voXnaz-sA',
  CARPETA_PAREJA_ID: '1pqiuxNGZQwWilAoxTlMw9SjSJjrw-wF-',
  // Hoja de clientes pagados (Culqi / n8n -> BD_CLIENTE)
  BD_CLIENTE_SPREADSHEET_ID: '1KHPl6cDxfFcfkWNrWEUYiiGg5l6dI7Qlut4fPhNH-4o',
  BD_CLIENTE_HOJA: 'BD_CLIENTE',
  HOJA_BD: 'BD',
  HOJA_OPCIONES: 'OPCIONES',
  CLAVE_OPCIONAL: ''
};

function extraerIdSheet_(raw) {
  const s = (raw === null || raw === undefined) ? '' : String(raw).trim();
  if (!s) return '';
  const m = s.match(/\/spreadsheets\/d\/([a-zA-Z0-9_-]+)/);
  if (m) return m[1];
  if (/^[a-zA-Z0-9_-]{20,}$/.test(s)) return s;
  return '';
}

function esProductoPareja_(producto) {
  return String(producto || '').trim().toLowerCase() === 'pareja';
}

function obtenerSpreadsheet_(sheetIdOpcional, producto) {
  const customId = extraerIdSheet_(sheetIdOpcional);
  if (customId) return SpreadsheetApp.openById(customId);
  const defaultId = esProductoPareja_(producto)
    ? CONFIG_WEB_FP.SPREADSHEET_ID_PAREJA
    : CONFIG_WEB_FP.SPREADSHEET_ID;
  return SpreadsheetApp.openById(defaultId);
}

/**
 * Detecta si la hoja BD pertenece a Pareja (col J = "Gasto de ...") o Personal (col J = "MontoCascada").
 */
function esHojaBDPareja_(sh) {
  if (!sh) return false;
  const hJ = String(sh.getRange(1, 10).getValue() || '').trim().toUpperCase();
  return hJ.indexOf('GASTO') !== -1 || hJ.indexOf('PERSONA') !== -1 || hJ.indexOf('QUIEN') !== -1;
}

function limpiarTexto_(v, fallback) {
  const s = (v === null || v === undefined) ? '' : String(v).trim();
  return s || (fallback || '');
}

function parseFechaLocal_(fechaStr) {
  if (fechaStr instanceof Date && !isNaN(fechaStr.getTime())) return fechaStr;
  const s = limpiarTexto_(fechaStr, '');
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(s);
  if (m) return new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return new Date();
}

function parseMontoWeb_(val) {
  if (typeof val === 'number') return isNaN(val) ? 0 : Math.abs(val);
  const s = String(val || '0').replace(/S\/\.?/gi, '').replace(/,/g, '').trim();
  const n = parseFloat(s);
  return isNaN(n) ? 0 : Math.abs(n);
}

function aplicarFormulasBDWeb_(sh, filaInicio, numFilas, esPareja) {
  if (!sh || !numFilas || numFilas < 1) return;
  const formulas = [];
  for (let i = 0; i < numFilas; i++) {
    if (esPareja) {
      // Columnas K:N (11..14)
      formulas.push([
        '=IF(RC[-7]="EGRESO",RC[-6]*-1,RC[-6])',
        '=TEXT(RC[-6],"mmmm")',
        '=YEAR(RC[-6])',
        '=TEXT(RC[-6],"YYYYMM")'
      ]);
    } else {
      // Columnas J:M (10..13)
      formulas.push([
        '=IF(RC[-6]="EGRESO",RC[-5]*-1,RC[-5])',
        '=TEXT(RC[-4],"mmmm")',
        '=YEAR(RC[-4])',
        '=TEXT(RC[-4],"YYYYMM")'
      ]);
    }
  }
  sh.getRange(filaInicio, esPareja ? 11 : 10, numFilas, 4).setFormulasR1C1(formulas);
}

/**
 * Limpia BD (A2:N) y vuelve unisex OPCIONES (Persona 1 / Persona 2 / Ambos) en la plantilla maestra de Pareja.
 */
function limpiarPlantillaMaestraPareja_() {
  const ss = SpreadsheetApp.openById(CONFIG_WEB_FP.SPREADSHEET_ID_PAREJA);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  if (sh && sh.getLastRow() > 1) {
    sh.getRange(2, 1, sh.getLastRow() - 1, Math.max(14, sh.getLastColumn())).clearContent();
  }
  const shOpc = ss.getSheetByName(CONFIG_WEB_FP.HOJA_OPCIONES);
  if (shOpc) {
    shOpc.getRange('E2:E4').setValues([['Persona 1'], ['Persona 2'], ['Ambos']]);
  }
  SpreadsheetApp.flush();
  return { ok: true, sheetId: ss.getId(), filasBD: sh ? Math.max(0, sh.getLastRow() - 1) : 0 };
}

function verificarClientePagado_(email) {
  const correo = limpiarTexto_(email, '').toLowerCase();
  if (!correo || correo.indexOf('@') === -1) {
    return { ok: true, autorizado: false, error: 'Ingresa un correo Gmail válido.' };
  }

  const ss = SpreadsheetApp.openById(CONFIG_WEB_FP.BD_CLIENTE_SPREADSHEET_ID);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.BD_CLIENTE_HOJA) || ss.getSheets()[0];
  if (!sh || sh.getLastRow() < 2) {
    return { ok: true, autorizado: false, email: correo };
  }

  const vals = sh.getDataRange().getValues();
  const headers = vals[0].map(function (h) { return String(h || '').trim().toUpperCase(); });
  let colCorreo = headers.indexOf('CORREO');
  if (colCorreo === -1) colCorreo = headers.indexOf('EMAIL');
  let colNombre = headers.indexOf('NOMBRE');

  for (let i = 1; i < vals.length; i++) {
    const row = vals[i];
    let encontrado = false;
    if (colCorreo !== -1) {
      encontrado = String(row[colCorreo] || '').trim().toLowerCase() === correo;
    } else {
      for (let c = 0; c < row.length; c++) {
        if (String(row[c] || '').trim().toLowerCase() === correo) {
          encontrado = true;
          break;
        }
      }
    }
    if (encontrado) {
      const nombre = colNombre !== -1 ? limpiarTexto_(row[colNombre], '') : '';
      return { ok: true, autorizado: true, email: correo, nombre: nombre || correo.split('@')[0] };
    }
  }
  return { ok: true, autorizado: false, email: correo };
}

function crearCopiaParaCliente_(nombre, email, producto, email2) {
  const correo = limpiarTexto_(email, '').toLowerCase();
  if (!correo || correo.indexOf('@') === -1) {
    throw new Error('Ingresa un correo Gmail válido para crear tu copia.');
  }
  const pareja = esProductoPareja_(producto);
  const titular = limpiarTexto_(nombre, correo.split('@')[0]);
  const titulo = (pareja ? 'Finanzas en Pareja V2 - ' : 'Finanzas Personales V3 - ') + titular;
  const masterId = pareja ? CONFIG_WEB_FP.SPREADSHEET_ID_PAREJA : CONFIG_WEB_FP.SPREADSHEET_ID;
  const folderId = pareja ? CONFIG_WEB_FP.CARPETA_PAREJA_ID : CONFIG_WEB_FP.CARPETA_CLIENTES_ID;

  const plantilla = DriveApp.getFileById(masterId);
  let copia;
  if (folderId) {
    try {
      copia = plantilla.makeCopy(titulo, DriveApp.getFolderById(folderId));
    } catch (_) {
      copia = plantilla.makeCopy(titulo);
    }
  } else {
    copia = plantilla.makeCopy(titulo);
  }

  try {
    copia.addEditor(correo);
  } catch (_) {
    copia.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.EDIT);
  }

  const correo2 = limpiarTexto_(email2, '').toLowerCase();
  if (pareja && correo2 && correo2.indexOf('@') !== -1 && correo2 !== correo) {
    try { copia.addEditor(correo2); } catch (_) {}
  }

  return {
    ok: true,
    producto: pareja ? 'pareja' : 'personal',
    sheetId: copia.getId(),
    sheetName: copia.getName(),
    sheetUrl: 'https://docs.google.com/spreadsheets/d/' + copia.getId() + '/edit',
    email: correo
  };
}

function guardarMovimientosEnBD_(lista, sheetIdOpcional, producto) {
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new Error('No se recibieron movimientos para guardar.');
  }

  const ss = obtenerSpreadsheet_(sheetIdOpcional, producto);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  if (!sh) throw new Error('No se encontró la hoja "' + CONFIG_WEB_FP.HOJA_BD + '".');

  const esPareja = esProductoPareja_(producto) || esHojaBDPareja_(sh);
  const ahora = new Date();
  const filas = [];
  const ids = [];

  for (let i = 0; i < lista.length; i++) {
    const item = lista[i] || {};
    const monto = parseMontoWeb_(item.monto);
    if (monto <= 0) continue;

    let tipo = limpiarTexto_(item.tipo_mov || item.tipo, 'EGRESO').toUpperCase();
    if (tipo !== 'INGRESO' && tipo !== 'EGRESO' && tipo !== 'TRANSFERENCIA') tipo = 'EGRESO';

    const id = limpiarTexto_(item.id, 'WEB-' + Utilities.formatDate(ahora, Session.getScriptTimeZone(), 'yyyyMMddHHmmss') + '-' + (i + 1));
    const fechaOp = parseFechaLocal_(item.fecha || item.fecha_operacion);
    const desc = limpiarTexto_(item.descripcion || item.nombre, 'Movimiento web');
    const cuenta = limpiarTexto_(item.cuenta, 'YAPE').toUpperCase();
    const categoria = limpiarTexto_(item.categoria, tipo === 'INGRESO' ? 'SUELDO' : 'GASTOS_PERSONALES').toUpperCase();
    const origen = limpiarTexto_(item.origen, esPareja ? 'REGISTRO WEB FINANZAS PAREJA' : 'REGISTRO WEB FINANZAS PERSONALES');

    if (esPareja) {
      const persona = limpiarTexto_(item.persona || item.quien, 'Ambos');
      filas.push([id, ahora, origen, tipo, monto, fechaOp, desc, cuenta, categoria, persona]);
    } else {
      filas.push([id, ahora, origen, tipo, monto, fechaOp, desc, cuenta, categoria]);
    }
    ids.push(id);
  }

  if (filas.length === 0) throw new Error('Todos los movimientos tenían monto 0 o inválido.');

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const filaInicio = sh.getLastRow() + 1;
    const numCols = esPareja ? 10 : 9;
    sh.getRange(filaInicio, 1, filas.length, numCols).setValues(filas);
    sh.getRange(filaInicio, 2, filas.length, 1).setNumberFormat('yyyy-mm-dd hh:mm');
    sh.getRange(filaInicio, 5, filas.length, 1).setNumberFormat('#,##0.00');
    sh.getRange(filaInicio, 6, filas.length, 1).setNumberFormat('yyyy-mm-dd');
    aplicarFormulasBDWeb_(sh, filaInicio, filas.length, esPareja);
    SpreadsheetApp.flush();

    return {
      ok: true,
      guardados: filas.length,
      filaInicio: filaInicio,
      ids: ids,
      sheetId: ss.getId(),
      spreadsheetName: ss.getName(),
      spreadsheetUrl: ss.getUrl()
    };
  } finally {
    lock.releaseLock();
  }
}

function listarResumenBD_(limit, sheetIdOpcional, producto) {
  const ss = obtenerSpreadsheet_(sheetIdOpcional, producto);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  const esPareja = esProductoPareja_(producto) || esHojaBDPareja_(sh);
  const maxRows = Math.min(Math.max(Number(limit) || 25, 1), 100);
  const tz = Session.getScriptTimeZone();

  const recientes = [];
  let totalBD = 0;

  if (sh && sh.getLastRow() > 1) {
    totalBD = sh.getLastRow() - 1;
    const startRow = Math.max(2, sh.getLastRow() - maxRows + 1);
    const numRows = sh.getLastRow() - startRow + 1;
    const vals = sh.getRange(startRow, 1, numRows, esPareja ? 14 : 13).getValues();

    for (let i = vals.length - 1; i >= 0; i--) {
      const r = vals[i];
      const monto = parseMontoWeb_(r[4]);
      if (monto <= 0 && !r[6]) continue;
      let fechaStr = '';
      if (r[5] instanceof Date && !isNaN(r[5].getTime())) {
        fechaStr = Utilities.formatDate(r[5], tz, 'yyyy-MM-dd');
      } else if (r[5]) {
        fechaStr = String(r[5]).substring(0, 10);
      }
      const item = {
        id: String(r[0] || ''),
        tipo_mov: String(r[3] || '').toUpperCase(),
        monto: monto,
        fecha: fechaStr,
        descripcion: String(r[6] || ''),
        cuenta: String(r[7] || ''),
        categoria: String(r[8] || ''),
        periodo: String(esPareja ? (r[13] || '') : (r[12] || ''))
      };
      if (esPareja) item.persona = String(r[9] || 'Ambos');
      recientes.push(item);
    }
  }

  return {
    ok: true,
    sheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    spreadsheetUrl: ss.getUrl(),
    totalBD: totalBD,
    recientes: recientes
  };
}

function responderJson_(obj, callback) {
  const json = JSON.stringify(obj);
  if (callback && /^[a-zA-Z0-9_$.]+$/.test(callback)) {
    return ContentService.createTextOutput(callback + '(' + json + ');')
      .setMimeType(ContentService.MimeType.JAVASCRIPT);
  }
  return ContentService.createTextOutput(json)
    .setMimeType(ContentService.MimeType.JSON);
}

function validarClave_(clave) {
  if (!CONFIG_WEB_FP.CLAVE_OPCIONAL) return true;
  return clave === CONFIG_WEB_FP.CLAVE_OPCIONAL;
}

function doGet(e) {
  const p = (e && e.parameter) ? e.parameter : {};
  const cb = p.callback || '';
  try {
    if (!validarClave_(p.clave || '')) return responderJson_({ ok: false, error: 'Clave inválida' }, cb);

    const action = (p.action || 'ping').toLowerCase();
    const sheetId = p.sheetId || p.sheetUrl || '';
    const producto = p.producto || 'personal';

    if (action === 'verificar_cliente') return responderJson_(verificarClientePagado_(p.email || p.correo), cb);
    if (action === 'limpiar_pareja_maestra') return responderJson_(limpiarPlantillaMaestraPareja_(), cb);
    if (action === 'crear_copia') return responderJson_(crearCopiaParaCliente_(p.nombre, p.email, producto, p.email2), cb);
    if (action === 'listar') return responderJson_(listarResumenBD_(p.limit, sheetId, producto), cb);
    if (action === 'guardar') {
      return responderJson_(guardarMovimientosEnBD_([{
        tipo_mov: p.tipo_mov || p.tipo,
        monto: p.monto,
        fecha: p.fecha,
        descripcion: p.descripcion,
        cuenta: p.cuenta,
        categoria: p.categoria,
        persona: p.persona || p.quien,
        origen: p.origen
      }], sheetId, producto), cb);
    }

    const ss = obtenerSpreadsheet_(sheetId, producto);
    const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
    return responderJson_({
      ok: true,
      action: 'ping',
      producto: esProductoPareja_(producto) ? 'pareja' : 'personal',
      sheetId: ss.getId(),
      spreadsheetName: ss.getName(),
      spreadsheetUrl: ss.getUrl(),
      filasBD: sh ? Math.max(0, sh.getLastRow() - 1) : 0
    }, cb);
  } catch (err) {
    return responderJson_({ ok: false, error: String(err.message || err) }, cb);
  }
}

function doPost(e) {
  try {
    const raw = (e && e.postData && e.postData.contents) ? e.postData.contents : '{}';
    const data = JSON.parse(raw);
    if (!validarClave_(data.clave || '')) return responderJson_({ ok: false, error: 'Clave inválida' });

    const action = String(data.action || 'guardar').toLowerCase();
    const sheetId = data.sheetId || data.sheetUrl || '';
    const producto = data.producto || 'personal';

    if (action === 'verificar_cliente') return responderJson_(verificarClientePagado_(data.email || data.correo));
    if (action === 'crear_copia') return responderJson_(crearCopiaParaCliente_(data.nombre, data.email, producto, data.email2));
    if (action === 'guardar_lote' && Array.isArray(data.movimientos)) {
      return responderJson_(guardarMovimientosEnBD_(data.movimientos, sheetId, producto));
    }

    const mov = data.movimiento || data;
    return responderJson_(guardarMovimientosEnBD_([mov], sheetId, producto));
  } catch (err) {
    return responderJson_({ ok: false, error: String(err.message || err) });
  }
}
