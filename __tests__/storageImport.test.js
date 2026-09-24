jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('@sentry/react-native', () => ({ captureException: jest.fn() }));

import AsyncStorage from '@react-native-async-storage/async-storage';
import storage from '../helpers/storage';
import { storageKeys } from '../constants/storageKeys';

const oldSnippet = {
  id: 'SNIPPET_OLD',
  type: 0,
  source: 0,
  title: 'Old',
  content: 'Old content',
  color_id: 1,
  order_index: 0,
  time: '2026-09-22T12:00:00.000Z',
};

const newSnippet = {
  id: 'SNIPPET_NEW',
  type: 0,
  source: 0,
  title: 'New',
  content: 'New content',
  color_id: 2,
  order_index: 0,
  time: '2026-09-22T12:00:00.000Z',
};

const seedJournal = async phase => {
  await AsyncStorage.multiSet([
    [oldSnippet.id, JSON.stringify(oldSnippet)],
    [newSnippet.id, JSON.stringify(newSnippet)],
    [storageKeys.LOCAL_LIBRARY_IMPORT_JOURNAL, JSON.stringify({
      phase,
      oldKeys: [oldSnippet.id],
      newKeys: [newSnippet.id],
    })],
  ]);
};

describe('local library import recovery', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    jest.clearAllMocks();
  });

  it('rolls back replacement records interrupted before verification', async () => {
    await seedJournal('prepared');

    await storage.recoverInterruptedSnippetImport();

    expect(await AsyncStorage.getItem(oldSnippet.id)).not.toBeNull();
    expect(await AsyncStorage.getItem(newSnippet.id)).toBeNull();
    expect(await AsyncStorage.getItem(storageKeys.LOCAL_LIBRARY_IMPORT_JOURNAL)).toBeNull();
  });

  it.each(['new-written', 'old-removed'])('finishes a replacement interrupted in phase %s', async phase => {
    await seedJournal(phase);

    await storage.recoverInterruptedSnippetImport();

    expect(await AsyncStorage.getItem(oldSnippet.id)).toBeNull();
    expect(await AsyncStorage.getItem(newSnippet.id)).not.toBeNull();
    expect(await AsyncStorage.getItem(storageKeys.LOCAL_LIBRARY_IMPORT_JOURNAL)).toBeNull();
  });

  it('writes and verifies a replacement before deleting the previous library', async () => {
    await AsyncStorage.setItem(oldSnippet.id, JSON.stringify(oldSnippet));

    await storage.importSnippets([newSnippet], 'replace');

    expect(await storage.getAllSnippets()).toEqual([newSnippet]);
    expect(await AsyncStorage.getItem(storageKeys.LOCAL_LIBRARY_IMPORT_JOURNAL)).toBeNull();
  });

  it('removes newly written merge records if the batch fails', async () => {
    const multiSet = AsyncStorage.multiSet;
    AsyncStorage.multiSet = jest.fn(async pairs => {
      await multiSet(pairs.slice(0, 1));
      throw new Error('simulated write failure');
    });

    await expect(storage.importSnippets([newSnippet], 'merge')).rejects.toThrow('simulated write failure');
    expect(await AsyncStorage.getItem(newSnippet.id)).toBeNull();

    AsyncStorage.multiSet = multiSet;
  });
});
