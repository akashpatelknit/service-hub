import { useRef, useState } from 'react';
import { Loader2, Upload } from 'lucide-react';
import type { KycDocumentSlot } from '@/api/types';
import { useUploadKycDocument } from '@/queries/useKycQueries';
import { cn } from '@/lib/utils';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

interface DocumentUploadCardProps {
  label: string;
  slot: KycDocumentSlot;
  required?: boolean;
  onUploaded: (url: string | null) => void;
}

/** Web equivalent of the Expo app's camera/library picker — a file input (with `capture` hinting mobile browsers to offer the camera directly) plus a preview thumbnail. */
export function DocumentUploadCard({ label, slot, required, onUploaded }: DocumentUploadCardProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const upload = useUploadKycDocument();

  function handleFile(file: File) {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      setError('Please choose a JPEG, PNG, or WEBP image.');
      return;
    }
    if (file.size > MAX_FILE_SIZE_BYTES) {
      setError('Please choose an image under 5MB.');
      return;
    }
    setError(null);
    setPreviewUrl(URL.createObjectURL(file));
    onUploaded(null);

    upload.mutate(
      { slot, file },
      {
        onSuccess: (url) => onUploaded(url),
        onError: (err) => setError(err.message),
      },
    );
  }

  return (
    <div className="mb-3">
      <label className="mb-1 block text-sm font-medium text-ink-primary">
        {label}
        {required ? ' *' : ''}
      </label>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-muted"
      >
        {previewUrl ? (
          <img src={previewUrl} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-1 text-sm text-ink-secondary">
            <Upload className="size-5" />
            Tap to add photo
          </span>
        )}
        {upload.isPending && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
            <Loader2 className="size-5 animate-spin text-white" />
          </div>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        capture="environment"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      {upload.isSuccess && <p className={cn('mt-1 text-xs text-primary')}>Uploaded</p>}
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
