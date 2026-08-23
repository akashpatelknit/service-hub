import { useRef } from 'react';
import { Upload } from 'lucide-react';

const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

interface ServiceImagePickerProps {
  value: string;
  onChange: (url: string) => void;
  error?: string;
}

/** Same upload affordance as KYC's DocumentUploadCard (dashed box, tap to add, thumbnail preview), but purely local — there's no service-image upload endpoint yet, so this stores an object URL rather than calling an API. */
export function ServiceImagePicker({ value, onChange, error }: ServiceImagePickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  function handleFile(file: File) {
    if (!ACCEPTED_TYPES.includes(file.type)) return;
    onChange(URL.createObjectURL(file));
  }

  return (
    <div>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="relative flex h-40 w-full items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-muted"
      >
        {value ? (
          <img src={value} alt="" className="h-full w-full object-cover" />
        ) : (
          <span className="flex flex-col items-center gap-1 text-sm text-ink-secondary">
            <Upload className="size-5" />
            Click to add a service photo
          </span>
        )}
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (file) handleFile(file);
          e.target.value = '';
        }}
      />
      {error && <p className="mt-1 text-xs text-danger">{error}</p>}
    </div>
  );
}
