/**
 * ============================================================================
 *  CONECTOR WEB CENTRAL -> GOOGLE SHEETS (FINANZAS PERSONALES V3)
 * ============================================================================
 *  TÚ despliegas este script UNA SOLA VEZ como Aplicación web (/exec).
 *  Los clientes NUNCA tocan Apps Script ni copian código:
 *    1. Desde /finanzas-personales-acceso el cliente ingresa su nombre y Gmail
 *       y hace clic en "Crear y conectar mi Google Sheet".
 *    2. Este script crea automáticamente una copia limpia de la plantilla
 *       maestra, le da permiso de Editor a su Gmail y devuelve su sheetId.
 *    3. Cada gasto/ingreso que el cliente registre en la web se guarda directo
 *       en la hoja BD de SU copia personal con fórmulas J:M intactas.
 *
 *  INSTALACIÓN ÚNICA (solo la haces tú 1 vez):
 *  1. Abre https://script.google.com -> Nuevo proyecto (o desde tu Sheet:
 *     Extensiones -> Apps Script).
 *  2. Pega este código completo -> Guardar (Ctrl + S).
 *  3. Implementar -> Nueva implementación -> Aplicación web:
 *     - Ejecutar como: Yo
 *     - Quién tiene acceso: Cualquier usuario
 *  4. Copia la URL /exec y pégala en APPS_SCRIPT_DEFAULT dentro de
 *     src/pages/finanzas-personales-acceso.astro y finanzas-personales.astro.
 */

const CONFIG_WEB_FP = {
  // Plantilla maestra limpia (FINANZAS PERSONALES V3 - PLANTILLA CLIENTE LIMPIA)
  SPREADSHEET_ID: '1-LR7QnMumWxJ3qUMYuTt6V_65GfuCRQVN3J3846ukUA',
  // Carpeta opcional en Drive donde se guardan las copias creadas para clientes
  CARPETA_CLIENTES_ID: '1FYfaNiw2aRRhIle0ZVpOaAkTM_Lpah-1',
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

function obtenerSpreadsheet_(sheetIdOpcional) {
  const customId = extraerIdSheet_(sheetIdOpcional);
  if (customId) {
    return SpreadsheetApp.openById(customId);
  }
  try {
    const active = SpreadsheetApp.getActiveSpreadsheet();
    if (active) return active;
  } catch (_) {}
  return SpreadsheetApp.openById(CONFIG_WEB_FP.SPREADSHEET_ID);
}

function onOpen() {
  try {
    SpreadsheetApp.getUi()
      .createMenu('💰 Finanzas Web')
      .addItem('✅ Probar conexión BD', 'probarConexionBD')
      .addItem('🧹 Vaciar gastos viejos de BD (dejar lista para cliente)', 'limpiarBDConFormulas')
      .addToUi();
  } catch (_) {}
}

function probarConexionBD() {
  const ss = obtenerSpreadsheet_();
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  const filas = sh ? Math.max(0, sh.getLastRow() - 1) : 0;
  SpreadsheetApp.getUi().alert(
    'Conexión activa con: ' + ss.getName() + '\nHoja BD encontrada: ' + (sh ? 'SÍ (' + filas + ' registros)' : 'NO')
  );
}

function limpiarBDConFormulas() {
  const ss = obtenerSpreadsheet_();
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  if (!sh) throw new Error('No se encontró la hoja BD.');
  const lastRow = sh.getLastRow();
  if (lastRow > 1) {
    sh.getRange(2, 1, lastRow - 1, 9).clearContent();
  }
  const copiaBD = ss.getSheetByName('Copia de BD');
  if (copiaBD && copiaBD.getLastRow() > 1) {
    copiaBD.getRange(2, 1, copiaBD.getLastRow() - 1, copiaBD.getLastColumn()).clearContent();
  }
  SpreadsheetApp.flush();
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

function aplicarFormulasBDWeb_(sh, filaInicio, numFilas) {
  if (!sh || !numFilas || numFilas < 1) return;
  const formulas = [];
  for (let i = 0; i < numFilas; i++) {
    formulas.push([
      '=IF(RC[-6]="EGRESO",RC[-5]*-1,RC[-5])',
      '=TEXT(RC[-4],"mmmm")',
      '=YEAR(RC[-4])',
      '=TEXT(RC[-4],"YYYYMM")'
    ]);
  }
  sh.getRange(filaInicio, 10, numFilas, 4).setFormulasR1C1(formulas);
}

/**
 * Verifica si un correo existe en BD_CLIENTE (clientes que pagaron).
 */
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
      return {
        ok: true,
        autorizado: true,
        email: correo,
        nombre: nombre || correo.split('@')[0]
      };
    }
  }

  return { ok: true, autorizado: false, email: correo };
}

/**
 * Crea una copia limpia personal de la plantilla maestra y le da permiso
 * de Editor al correo Gmail del cliente automáticamente (cero pasos técnicos).
 */
function crearCopiaParaCliente_(nombre, email) {
  const correo = limpiarTexto_(email, '').toLowerCase();
  if (!correo || correo.indexOf('@') === -1) {
    throw new Error('Ingresa un correo Gmail válido para crear tu copia.');
  }
  const titular = limpiarTexto_(nombre, correo.split('@')[0]);
  const titulo = 'Finanzas Personales V3 - ' + titular;

  const plantilla = DriveApp.getFileById(CONFIG_WEB_FP.SPREADSHEET_ID);
  let copia;
  if (CONFIG_WEB_FP.CARPETA_CLIENTES_ID) {
    try {
      const carpeta = DriveApp.getFolderById(CONFIG_WEB_FP.CARPETA_CLIENTES_ID);
      copia = plantilla.makeCopy(titulo, carpeta);
    } catch (_) {
      copia = plantilla.makeCopy(titulo);
    }
  } else {
    copia = plantilla.makeCopy(titulo);
  }

  try {
    copia.addEditor(correo);
  } catch (err) {
    // Si falla addEditor (ej. correo no Google), habilita acceso por enlace para que no se bloquee
    copia.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.EDIT);
  }

  return {
    ok: true,
    sheetId: copia.getId(),
    sheetName: copia.getName(),
    sheetUrl: 'https://docs.google.com/spreadsheets/d/' + copia.getId() + '/edit',
    email: correo
  };
}

function guardarMovimientosEnBD_(lista, sheetIdOpcional) {
  if (!Array.isArray(lista) || lista.length === 0) {
    throw new Error('No se recibieron movimientos para guardar.');
  }

  const ss = obtenerSpreadsheet_(sheetIdOpcional);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  if (!sh) throw new Error('No se encontró la hoja "' + CONFIG_WEB_FP.HOJA_BD + '".');

  const ahora = new Date();
  const filas = [];
  const ids = [];

  for (let i = 0; i < lista.length; i++) {
    const item = lista[i] || {};
    const monto = parseMontoWeb_(item.monto);
    if (monto <= 0) continue;

    let tipo = limpiarTexto_(item.tipo_mov || item.tipo, 'EGRESO').toUpperCase();
    if (tipo !== 'INGRESO' && tipo !== 'EGRESO' && tipo !== 'TRANSFERENCIA') {
      tipo = 'EGRESO';
    }

    const id = limpiarTexto_(item.id, 'WEB-' + Utilities.formatDate(ahora, Session.getScriptTimeZone(), 'yyyyMMddHHmmss') + '-' + (i + 1));
    const fechaOp = parseFechaLocal_(item.fecha || item.fecha_operacion);
    const desc = limpiarTexto_(item.descripcion || item.nombre, 'Movimiento web');
    const cuenta = limpiarTexto_(item.cuenta, 'YAPE').toUpperCase();
    const categoria = limpiarTexto_(item.categoria, tipo === 'INGRESO' ? 'SUELDO' : 'GASTOS_PERSONALES').toUpperCase();
    const origen = limpiarTexto_(item.origen, 'REGISTRO WEB FINANZAS PERSONALES');

    filas.push([id, ahora, origen, tipo, monto, fechaOp, desc, cuenta, categoria]);
    ids.push(id);
  }

  if (filas.length === 0) {
    throw new Error('Todos los movimientos tenían monto 0 o inválido.');
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    const filaInicio = sh.getLastRow() + 1;
    sh.getRange(filaInicio, 1, filas.length, 9).setValues(filas);
    sh.getRange(filaInicio, 2, filas.length, 1).setNumberFormat('yyyy-mm-dd hh:mm');
    sh.getRange(filaInicio, 5, filas.length, 1).setNumberFormat('#,##0.00');
    sh.getRange(filaInicio, 6, filas.length, 1).setNumberFormat('yyyy-mm-dd');
    aplicarFormulasBDWeb_(sh, filaInicio, filas.length);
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

function listarResumenBD_(limit, sheetIdOpcional) {
  const ss = obtenerSpreadsheet_(sheetIdOpcional);
  const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
  const shOpc = ss.getSheetByName(CONFIG_WEB_FP.HOJA_OPCIONES);
  const maxRows = Math.min(Math.max(Number(limit) || 25, 1), 100);
  const tz = Session.getScriptTimeZone();

  const recientes = [];
  let totalBD = 0;

  if (sh && sh.getLastRow() > 1) {
    totalBD = sh.getLastRow() - 1;
    const startRow = Math.max(2, sh.getLastRow() - maxRows + 1);
    const numRows = sh.getLastRow() - startRow + 1;
    const vals = sh.getRange(startRow, 1, numRows, 13).getValues();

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
      recientes.push({
        id: String(r[0] || ''),
        tipo_mov: String(r[3] || '').toUpperCase(),
        monto: monto,
        fecha: fechaStr,
        descripcion: String(r[6] || ''),
        cuenta: String(r[7] || ''),
        categoria: String(r[8] || ''),
        periodo: String(r[12] || '')
      });
    }
  }

  const categorias = [];
  const cuentas = [];
  if (shOpc && shOpc.getLastRow() > 1) {
    const opcVals = shOpc.getRange(2, 1, shOpc.getLastRow() - 1, 3).getValues();
    opcVals.forEach(function (r) {
      const cat = limpiarTexto_(r[0], '');
      const cta = limpiarTexto_(r[2], '');
      if (cat && categorias.indexOf(cat) === -1) categorias.push(cat);
      if (cta && cuentas.indexOf(cta) === -1) cuentas.push(cta);
    });
  }

  return {
    ok: true,
    sheetId: ss.getId(),
    spreadsheetName: ss.getName(),
    spreadsheetUrl: ss.getUrl(),
    totalBD: totalBD,
    recientes: recientes,
    opciones: { categorias: categorias, cuentas: cuentas }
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
    if (!validarClave_(p.clave || '')) {
      return responderJson_({ ok: false, error: 'Clave inválida' }, cb);
    }

    const action = (p.action || 'ping').toLowerCase();
    const sheetId = p.sheetId || p.sheetUrl || '';

    if (action === 'verificar_cliente') {
      return responderJson_(verificarClientePagado_(p.email || p.correo), cb);
    }
    if (action === 'crear_copia') {
      return responderJson_(crearCopiaParaCliente_(p.nombre, p.email), cb);
    }
    if (action === 'listar') {
      return responderJson_(listarResumenBD_(p.limit, sheetId), cb);
    }
    if (action === 'guardar') {
      return responderJson_(guardarMovimientosEnBD_([{
        tipo_mov: p.tipo_mov || p.tipo,
        monto: p.monto,
        fecha: p.fecha,
        descripcion: p.descripcion,
        cuenta: p.cuenta,
        categoria: p.categoria,
        origen: p.origen || 'REGISTRO WEB FINANZAS PERSONALES'
      }], sheetId), cb);
    }

    const ss = obtenerSpreadsheet_(sheetId);
    const sh = ss.getSheetByName(CONFIG_WEB_FP.HOJA_BD);
    return responderJson_({
      ok: true,
      action: 'ping',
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

    if (!validarClave_(data.clave || '')) {
      return responderJson_({ ok: false, error: 'Clave inválida' });
    }

    const action = String(data.action || 'guardar').toLowerCase();
    const sheetId = data.sheetId || data.sheetUrl || '';

    if (action === 'verificar_cliente') {
      return responderJson_(verificarClientePagado_(data.email || data.correo));
    }
    if (action === 'crear_copia') {
      return responderJson_(crearCopiaParaCliente_(data.nombre, data.email));
    }
    if (action === 'guardar_lote' && Array.isArray(data.movimientos)) {
      return responderJson_(guardarMovimientosEnBD_(data.movimientos, sheetId));
    }

    const mov = data.movimiento || data;
    return responderJson_(guardarMovimientosEnBD_([mov], sheetId));
  } catch (err) {
    return responderJson_({ ok: false, error: String(err.message || err) });
  }
}
