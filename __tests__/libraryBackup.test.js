jest.mock('@react-native-documents/picker', () => ({
  errorCodes: { OPERATION_CANCELED: 'OPERATION_CANCELED' },
  isErrorWithCode: error => Boolean(error?.code),
  pick: jest.fn(),
  saveDocuments: jest.fn(),
  types: { json: 'application/json', allFiles: '*/*' },
}));

jest.mock('react-native-file-access', () => ({
  Dirs: { CacheDir: '/tmp' },
  FileSystem: {
    exists: jest.fn(async () => false),
    readFile: jest.fn(),
    unlink: jest.fn(),
    writeFile: jest.fn(),
  },
}));

jest.mock('../constants/appSettings', () => ({
  appSettings: { VERSION_NUMBER: '2.8' },
}));

import { pick, saveDocuments } from '@react-native-documents/picker';
import { FileSystem } from 'react-native-file-access';
import {
  BACKUP_MAX_BYTES,
  createLibrary,
  getLibrarySummary,
  pickLibraryFile,
  prepareLocalImport,
  saveLibraryFile,
  validateLibrary,
} from '../helpers/libraryBackup';
import { snippetSources } from '../constants/snippetSources';

const validLibrary = () => ({
  format: 'snippeta-backup',
  version: 1,
  source: 'on-device',
  exported_at: '2026-09-22T12:00:00.000Z',
  app_version: '2.8',
  snippets: [
    { id: 'group', parent_id: null, type: 1, title: 'Group', content: 'Group', color_id: 1, order_index: 0, time: '2026-09-22T12:00:00.000Z' },
    { id: 'child', parent_id: 'group', type: 0, title: 'Child', content: 'Text', color_id: 2, order_index: 0, time: '2026-09-22T12:00:00.000Z' },
  ],
});

describe('library backups', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('normalizes a valid nested library and summarizes it', () => {
    const library = validateLibrary(validLibrary());
    expect(getLibrarySummary(library)).toEqual({ snippetCount: 2, groupCount: 1 });
  });

  it('rejects duplicate IDs, missing parents, non-group parents, and cycles', () => {
    const duplicate = validLibrary();
    duplicate.snippets.push({ ...duplicate.snippets[0] });
    expect(() => validateLibrary(duplicate)).toThrow('DUPLICATE_SNIPPET_ID');

    const missingParent = validLibrary();
    missingParent.snippets[1].parent_id = 'missing';
    expect(() => validateLibrary(missingParent)).toThrow('MISSING_PARENT');

    const nonGroupParent = validLibrary();
    nonGroupParent.snippets[0].type = 0;
    expect(() => validateLibrary(nonGroupParent)).toThrow('PARENT_NOT_GROUP');

    const cycle = validLibrary();
    cycle.snippets[0].parent_id = 'child';
    cycle.snippets[1].type = 1;
    expect(() => validateLibrary(cycle)).toThrow('HIERARCHY_CYCLE');
  });

  it('rejects coerced fields and non-ISO timestamps', () => {
    const stringType = validLibrary();
    stringType.snippets[0].type = '1';
    expect(() => validateLibrary(stringType)).toThrow('INVALID_SNIPPET_TYPE');

    const stringOrder = validLibrary();
    stringOrder.snippets[0].order_index = '0';
    expect(() => validateLibrary(stringOrder)).toThrow('INVALID_ORDER');

    const relativeDate = validLibrary();
    relativeDate.snippets[0].time = 'tomorrow';
    expect(() => validateLibrary(relativeDate)).toThrow('INVALID_TIME');
  });

  it('rejects unsupported versions and invalid snippet fields', () => {
    const unsupported = validLibrary();
    unsupported.version = 2;
    expect(() => validateLibrary(unsupported)).toThrow('UNSUPPORTED_VERSION');

    const invalidColor = validLibrary();
    invalidColor.snippets[0].color_id = 99;
    expect(() => validateLibrary(invalidColor)).toThrow('INVALID_COLOR');

    const invalidTitle = validLibrary();
    invalidTitle.snippets[0].title = 'x'.repeat(51);
    expect(() => validateLibrary(invalidTitle)).toThrow('INVALID_TITLE');

    const invalidContent = validLibrary();
    invalidContent.snippets[0].content = 'x'.repeat(5001);
    expect(() => validateLibrary(invalidContent)).toThrow('INVALID_CONTENT');
  });

  it('accepts empty, large, Unicode, and maximum-length libraries', () => {
    const empty = validLibrary();
    empty.snippets = [];
    expect(validateLibrary(empty).snippets).toEqual([]);

    const large = validLibrary();
    large.snippets = Array.from({ length: 501 }, (_, index) => ({
      id: `snippet-${index}`,
      parent_id: null,
      type: 0,
      title: index === 0 ? 'こんにちは🌎' : `Snippet ${index}`,
      content: index === 0 ? '✓'.repeat(5000) : `Content ${index}`,
      color_id: index % 7,
      order_index: index,
      time: '2026-09-22T12:00:00.000Z',
    }));
    expect(validateLibrary(large).snippets).toHaveLength(501);
  });

  it('creates a backup without copying private storage fields', () => {
    const library = createLibrary('on-device', [{
      id: 'SNIPPET_A',
      type: 0,
      source: snippetSources.STORAGE,
      title: 'Title',
      content: 'Content',
      color_id: 1,
      order_index: 0,
      time: '2026-09-22T12:00:00.000Z',
      credentials: 'not-exported',
    }]);
    expect(library.snippets[0]).not.toHaveProperty('credentials');
    expect(library.snippets[0]).not.toHaveProperty('source');
  });

  it('remaps local IDs and appends merged root snippets', () => {
    const current = [{ id: 'SNIPPET_EXISTING', type: 0, title: 'Existing', content: 'Existing', color_id: 1, order_index: 3, time: '2026-09-22T12:00:00.000Z' }];
    const records = prepareLocalImport(validLibrary(), current, 'merge');
    const group = records.find(record => record.type === 1);
    const child = records.find(record => record.type === 0);
    expect(group.id).toMatch(/^SNIPPET_/);
    expect(group.id).not.toBe('group');
    expect(group.order_index).toBe(4);
    expect(child.parent_id).toBe(group.id);
    expect(child.order_index).toBe(0);
  });

  it('normalizes replacement sibling order from zero', () => {
    const library = validLibrary();
    library.snippets[0].order_index = 8;
    const records = prepareLocalImport(library, [], 'replace');
    expect(records.find(record => record.type === 1).order_index).toBe(0);
  });

  it('rejects oversized and malformed picked files before import', async () => {
    pick.mockResolvedValueOnce([{ uri: 'file:///oversized.json', size: BACKUP_MAX_BYTES + 1, error: null }]);
    await expect(pickLibraryFile()).rejects.toMatchObject({ code: 'PAYLOAD_TOO_LARGE' });
    expect(FileSystem.readFile).not.toHaveBeenCalled();

    pick.mockResolvedValueOnce([{ uri: 'file:///malformed.json', size: 1, error: null }]);
    FileSystem.readFile.mockResolvedValueOnce('{');
    await expect(pickLibraryFile()).rejects.toMatchObject({ code: 'INVALID_JSON' });
  });

  it('treats picker cancellation as a no-op', async () => {
    pick.mockRejectedValueOnce({ code: 'OPERATION_CANCELED' });
    await expect(pickLibraryFile()).rejects.toMatchObject({ code: 'CANCELED' });
  });

  it('reports resolved native save failures and removes the temporary file', async () => {
    FileSystem.exists.mockResolvedValueOnce(true);
    saveDocuments.mockResolvedValueOnce([{ uri: '', name: null, error: 'save failed' }]);

    await expect(saveLibraryFile(validLibrary())).rejects.toMatchObject({ code: 'FILE_EXPORT_FAILED' });
    expect(FileSystem.unlink).toHaveBeenCalledTimes(1);
  });
});
