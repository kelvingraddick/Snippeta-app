import { Dirs, FileSystem } from 'react-native-file-access';
import { errorCodes, isErrorWithCode, pick, saveDocuments, types } from '@react-native-documents/picker';
import { appSettings } from '../constants/appSettings';
import { colorIds } from '../constants/colorIds';
import { snippetLimits } from '../constants/snippetLimits';
import { snippetSources } from '../constants/snippetSources';
import { snippetTypes } from '../constants/snippetTypes';
import { storageKeys } from '../constants/storageKeys';

export const BACKUP_FORMAT = 'snippeta-backup';
export const BACKUP_VERSION = 1;
export const BACKUP_MAX_BYTES = 10 * 1024 * 1024;

export class LibraryTransferError extends Error {
  constructor(code, message) {
    super(message || code);
    this.name = 'LibraryTransferError';
    this.code = code;
  }
}

const utf8ByteLength = (value) => {
  let bytes = 0;
  for (let index = 0; index < value.length; index++) {
    const code = value.charCodeAt(index);
    if (code < 0x80) bytes += 1;
    else if (code < 0x800) bytes += 2;
    else if (code >= 0xd800 && code <= 0xdbff) { bytes += 4; index += 1; }
    else bytes += 3;
  }
  return bytes;
};

const toIsoTime = (value) => {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{1,9})?(?:Z|[+-]\d{2}:\d{2})$/.test(value)) {
    throw new LibraryTransferError('INVALID_TIME');
  }
  const time = new Date(value);
  if (Number.isNaN(time.getTime())) throw new LibraryTransferError('INVALID_TIME');
  return time.toISOString();
};

const normalizeSnippet = (snippet) => ({
  id: `${snippet.id}`,
  parent_id: snippet.parent_id === undefined || snippet.parent_id === null || `${snippet.parent_id}` === '0' ? null : `${snippet.parent_id}`,
  type: Number(snippet.type),
  title: snippet.title,
  content: snippet.content,
  color_id: Number(snippet.color_id),
  order_index: Number(snippet.order_index),
  time: toIsoTime(snippet.time),
});

export const createLibrary = (source, snippets) => validateLibrary({
  format: BACKUP_FORMAT,
  version: BACKUP_VERSION,
  source,
  exported_at: new Date().toISOString(),
  app_version: appSettings.VERSION_NUMBER,
  snippets: snippets.map(normalizeSnippet),
});

export const validateLibrary = (value) => {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new LibraryTransferError('INVALID_LIBRARY');
  if (value.format !== BACKUP_FORMAT) throw new LibraryTransferError('INVALID_FORMAT');
  if (value.version !== BACKUP_VERSION) throw new LibraryTransferError('UNSUPPORTED_VERSION');
  if (!['on-device', 'cloud'].includes(value.source)) throw new LibraryTransferError('INVALID_SOURCE');
  if (typeof value.exported_at !== 'string') throw new LibraryTransferError('INVALID_EXPORTED_AT');
  if (typeof value.app_version !== 'string') throw new LibraryTransferError('INVALID_APP_VERSION');
  const exportedAt = toIsoTime(value.exported_at);
  if (!Array.isArray(value.snippets)) throw new LibraryTransferError('INVALID_SNIPPETS');

  const allowedTypes = Object.values(snippetTypes).map(Number);
  const allowedColors = Object.values(colorIds).map(Number);
  const snippetsById = new Map();
  const snippets = value.snippets.map(rawSnippet => {
    if (!rawSnippet || typeof rawSnippet !== 'object' || Array.isArray(rawSnippet)) throw new LibraryTransferError('INVALID_SNIPPET');
    const snippet = normalizeSnippet(rawSnippet);
    if (typeof rawSnippet.id !== 'string' || rawSnippet.id.length < 1 || rawSnippet.id.length > 128) throw new LibraryTransferError('INVALID_SNIPPET_ID');
    if (snippetsById.has(snippet.id)) throw new LibraryTransferError('DUPLICATE_SNIPPET_ID');
    if (rawSnippet.parent_id !== null && typeof rawSnippet.parent_id !== 'string') throw new LibraryTransferError('INVALID_PARENT_ID');
    if (!Number.isInteger(rawSnippet.type)) throw new LibraryTransferError('INVALID_SNIPPET_TYPE');
    if (!allowedTypes.includes(snippet.type)) throw new LibraryTransferError('INVALID_SNIPPET_TYPE');
    if (typeof snippet.title !== 'string' || snippet.title.length < 1 || snippet.title.length > snippetLimits.TITLE_MAX_LENGTH) throw new LibraryTransferError('INVALID_TITLE');
    if (typeof snippet.content !== 'string' || snippet.content.length < 1 || snippet.content.length > snippetLimits.CONTENT_MAX_LENGTH) throw new LibraryTransferError('INVALID_CONTENT');
    if (!Number.isInteger(rawSnippet.color_id) || !allowedColors.includes(snippet.color_id)) throw new LibraryTransferError('INVALID_COLOR');
    if (!Number.isInteger(rawSnippet.order_index) || snippet.order_index < 0) throw new LibraryTransferError('INVALID_ORDER');
    if (snippet.parent_id === snippet.id) throw new LibraryTransferError('HIERARCHY_CYCLE');
    snippetsById.set(snippet.id, snippet);
    return snippet;
  });

  snippets.forEach(snippet => {
    if (snippet.parent_id !== null) {
      const parent = snippetsById.get(snippet.parent_id);
      if (!parent) throw new LibraryTransferError('MISSING_PARENT');
      if (parent.type !== snippetTypes.MULTIPLE) throw new LibraryTransferError('PARENT_NOT_GROUP');
    }
  });

  const visitState = new Map();
  const visit = (id) => {
    if (visitState.get(id) === 1) throw new LibraryTransferError('HIERARCHY_CYCLE');
    if (visitState.get(id) === 2) return;
    visitState.set(id, 1);
    const parentId = snippetsById.get(id).parent_id;
    if (parentId !== null) visit(parentId);
    visitState.set(id, 2);
  };
  snippets.forEach(snippet => visit(snippet.id));

  snippets.sort((left, right) => {
    const parentComparison = (left.parent_id || '').localeCompare(right.parent_id || '');
    if (parentComparison !== 0) return parentComparison;
    if (left.order_index !== right.order_index) return left.order_index - right.order_index;
    return left.id.localeCompare(right.id);
  });

  return {
    format: BACKUP_FORMAT,
    version: BACKUP_VERSION,
    source: value.source,
    exported_at: exportedAt,
    app_version: value.app_version,
    snippets,
  };
};

export const getLibrarySummary = (library) => ({
  snippetCount: library.snippets.length,
  groupCount: library.snippets.filter(snippet => snippet.type === snippetTypes.MULTIPLE).length,
});

const getTopologicalSnippets = (snippets) => {
  const byParent = new Map();
  snippets.forEach(snippet => {
    const parentKey = snippet.parent_id || '__ROOT__';
    if (!byParent.has(parentKey)) byParent.set(parentKey, []);
    byParent.get(parentKey).push(snippet);
  });
  byParent.forEach(siblings => siblings.sort((left, right) => left.order_index - right.order_index || left.id.localeCompare(right.id)));
  const ordered = [];
  const appendChildren = (parentId) => {
    (byParent.get(parentId || '__ROOT__') || []).forEach(snippet => {
      ordered.push(snippet);
      appendChildren(snippet.id);
    });
  };
  appendChildren(null);
  return ordered;
};

const generateLocalId = (usedIds) => {
  const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let id;
  do {
    let suffix = '';
    for (let index = 0; index < 16; index++) suffix += characters.charAt(Math.floor(Math.random() * characters.length));
    id = storageKeys.SNIPPET + suffix;
  } while (usedIds.has(id));
  usedIds.add(id);
  return id;
};

export const prepareLocalImport = (library, currentSnippets, mode) => {
  if (!['merge', 'replace'].includes(mode)) throw new LibraryTransferError('INVALID_MODE');
  const normalized = validateLibrary(library);
  const usedIds = new Set(currentSnippets.map(snippet => `${snippet.id}`));
  const idMap = new Map(normalized.snippets.map(snippet => [snippet.id, generateLocalId(usedIds)]));
  const siblingPositions = new Map();
  const rootOffset = mode === 'merge' && currentSnippets.length > 0
    ? Math.max(-1, ...currentSnippets.filter(snippet => snippet.parent_id === undefined || snippet.parent_id === null).map(snippet => Number(snippet.order_index))) + 1
    : 0;

  return getTopologicalSnippets(normalized.snippets).map(snippet => {
    const parentKey = snippet.parent_id || '__ROOT__';
    const relativeOrder = siblingPositions.get(parentKey) || 0;
    siblingPositions.set(parentKey, relativeOrder + 1);
    const record = {
      id: idMap.get(snippet.id),
      type: snippet.type,
      source: snippetSources.STORAGE,
      title: snippet.title,
      content: snippet.content,
      color_id: snippet.color_id,
      order_index: relativeOrder + (snippet.parent_id === null ? rootOffset : 0),
      time: snippet.time,
    };
    if (snippet.parent_id !== null) record.parent_id = idMap.get(snippet.parent_id);
    return record;
  });
};

export const createOperationId = () => 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, character => {
  const random = Math.floor(Math.random() * 16);
  const value = character === 'x' ? random : (random & 0x3) | 0x8;
  return value.toString(16);
});

const sourceName = source => source === 'cloud' ? 'Cloud' : 'On-Device';

export const saveLibraryFile = async (library) => {
  const normalized = validateLibrary(library);
  const serialized = JSON.stringify(normalized, null, 2);
  if (utf8ByteLength(serialized) > BACKUP_MAX_BYTES) throw new LibraryTransferError('PAYLOAD_TOO_LARGE');
  const date = new Date().toISOString().slice(0, 10);
  const fileName = `Snippeta-${sourceName(normalized.source)}-${date}.snippeta.json`;
  const path = `${Dirs.CacheDir}/${fileName}`;
  try {
    await FileSystem.writeFile(path, serialized, 'utf8');
    const savedFiles = await saveDocuments({
      sourceUris: [encodeURI(`file://${path}`)],
      copy: true,
      mimeType: 'application/json',
      fileName,
    });
    if (savedFiles.some(savedFile => savedFile.error)) throw new LibraryTransferError('FILE_EXPORT_FAILED');
    return fileName;
  } catch (error) {
    if (isErrorWithCode(error) && error.code === errorCodes.OPERATION_CANCELED) throw new LibraryTransferError('CANCELED');
    throw error;
  } finally {
    try { if (await FileSystem.exists(path)) await FileSystem.unlink(path); } catch (cleanupError) {}
  }
};

export const pickLibraryFile = async () => {
  try {
    const [file] = await pick({ type: [types.json, types.allFiles], mode: 'import', allowMultiSelection: false });
    if (file.error) throw new LibraryTransferError('FILE_IMPORT_FAILED');
    if (file.size !== null && file.size > BACKUP_MAX_BYTES) throw new LibraryTransferError('PAYLOAD_TOO_LARGE');
    const serialized = await FileSystem.readFile(file.uri, 'utf8');
    if (utf8ByteLength(serialized) > BACKUP_MAX_BYTES) throw new LibraryTransferError('PAYLOAD_TOO_LARGE');
    let parsed;
    try { parsed = JSON.parse(serialized); }
    catch (error) { throw new LibraryTransferError('INVALID_JSON'); }
    return validateLibrary(parsed);
  } catch (error) {
    if (isErrorWithCode(error) && error.code === errorCodes.OPERATION_CANCELED) throw new LibraryTransferError('CANCELED');
    throw error;
  }
};

export default {
  createLibrary,
  validateLibrary,
  getLibrarySummary,
  prepareLocalImport,
  createOperationId,
  saveLibraryFile,
  pickLibraryFile,
};
