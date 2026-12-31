// My progress: backup, reported mistakes and starting again.
import { $, secondTap, toast } from './dom.ts';
import { dateKey, progress, replaceProgress } from './store.ts';

function downloadBackup() {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(new Blob([JSON.stringify(progress)], { type: 'application/json' }));
  link.download = `electronic-science-progress-${dateKey()}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

async function openBackup(field: HTMLInputElement) {
  try {
    const backup = JSON.parse(await field.files![0].text());
    if (typeof backup?.q !== 'object' || typeof backup.done !== 'object') throw new Error('not a backup');
    replaceProgress(backup);
    location.reload();
  } catch {
    toast('That is not a backup file from this site.');
  }
  field.value = '';
}

function showReportedMistakes() {
  const reports = Object.entries(progress.flags);
  if (!reports.length) return;
  const field = $<HTMLTextAreaElement>('#flags textarea');
  $('#flags').hidden = false;
  field.value = reports.map(([id, text]) => `${id}: ${text}`).join('\n');
  $('#copyflags').onclick = async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      toast('Copied.');
    } catch {
      field.select();
      toast('Press copy on your keyboard.');
    }
  };
}

export function setUpProgressPage() {
  $('#export').onclick = downloadBackup;
  const field = $<HTMLInputElement>('#import');
  field.onchange = () => openBackup(field);
  showReportedMistakes();

  const isSecondTap = secondTap();
  $('#reset').onclick = () => {
    if (!isSecondTap()) return toast('Tap again to erase everything.');
    replaceProgress({ theme: progress.theme, size: progress.size });
    location.reload();
  };
}
