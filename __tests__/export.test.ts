import * as Sharing from 'expo-sharing';
import { exportData } from '../lib/export';
import { exportAllData } from '../lib/storage';

const mockWrite = jest.fn();

jest.mock('expo-file-system', () => ({
  File: jest.fn().mockImplementation(() => ({
    write: mockWrite,
    uri: 'file:///mock/momentum-export.json',
  })),
  Paths: { document: 'file:///mock/' },
}));

jest.mock('expo-sharing', () => ({
  isAvailableAsync: jest.fn(),
  shareAsync: jest.fn(),
}));

jest.mock('../lib/storage', () => ({
  exportAllData: jest.fn().mockResolvedValue('{"days":{}}'),
}));

beforeEach(() => {
  jest.clearAllMocks();
});

test('writes the exported JSON to a file and shares it when sharing is available', async () => {
  (Sharing.isAvailableAsync as jest.Mock).mockResolvedValue(true);

  await exportData();

  expect(exportAllData).toHaveBeenCalled();
  expect(mockWrite).toHaveBeenCalledWith('{"days":{}}');
  expect(Sharing.shareAsync).toHaveBeenCalledWith('file:///mock/momentum-export.json');
});

test('skips sharing when sharing is unavailable', async () => {
  (Sharing.isAvailableAsync as jest.Mock).mockResolvedValue(false);

  await exportData();

  expect(mockWrite).toHaveBeenCalled();
  expect(Sharing.shareAsync).not.toHaveBeenCalled();
});
