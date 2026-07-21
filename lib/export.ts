import { File, Paths } from 'expo-file-system';
import * as Sharing from 'expo-sharing';
import { exportAllData } from './storage';

export async function exportData(): Promise<void> {
  const json = await exportAllData();
  const file = new File(Paths.document, 'momentum-export.json');
  file.write(json);

  if (await Sharing.isAvailableAsync()) {
    await Sharing.shareAsync(file.uri);
  }
}
