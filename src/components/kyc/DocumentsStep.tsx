import { useState } from 'react';
import type { KycDocumentType, KycDocuments } from '@/api/types';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';
import { useSubmitKycDocuments } from '@/queries/useKycQueries';
import { kycDocumentNumberSchema } from '@/validators/kycSchemas';
import { DocumentUploadCard } from './DocumentUploadCard';

const DOCUMENT_TYPES: { value: KycDocumentType; label: string }[] = [
  { value: 'aadhaar', label: 'Aadhaar' },
  { value: 'passport', label: 'Passport' },
  { value: 'driving_license', label: 'Driving license' },
  { value: 'voter_id', label: 'Voter ID' },
  { value: 'national_id', label: 'National ID' },
];

export function DocumentsStep({ defaultValues }: { defaultValues?: KycDocuments }) {
  const submitDocuments = useSubmitKycDocuments();

  const [docType, setDocType] = useState<KycDocumentType>(defaultValues?.primaryDocument.type ?? 'aadhaar');
  const [docNumber, setDocNumber] = useState(defaultValues?.primaryDocument.number ?? '');
  const [frontUrl, setFrontUrl] = useState<string | null>(defaultValues?.primaryDocument.frontImage ?? null);
  const [backUrl, setBackUrl] = useState<string | null>(defaultValues?.primaryDocument.backImage ?? null);
  const [selfieUrl, setSelfieUrl] = useState<string | null>(defaultValues?.selfieImage ?? null);
  const [numberError, setNumberError] = useState<string | null>(null);

  const canSubmit = Boolean(docNumber.trim()) && Boolean(frontUrl) && Boolean(selfieUrl);

  function onSubmit() {
    if (!frontUrl || !selfieUrl) return;
    const result = kycDocumentNumberSchema.safeParse(docNumber);
    if (!result.success) {
      setNumberError(result.error.issues[0]?.message ?? 'Invalid document number');
      return;
    }
    setNumberError(null);

    submitDocuments.mutate({
      primaryDocument: { type: docType, number: docNumber.trim().toUpperCase(), frontImage: frontUrl, backImage: backUrl ?? undefined },
      selfieImage: selfieUrl,
    });
  }

  return (
    <div>
      <h2 className="text-xl font-semibold text-ink-primary">Identity documents</h2>
      <p className="mb-6 mt-1 text-sm text-ink-secondary">Step 2 of 4</p>

      <p className="mb-2 text-sm font-medium text-ink-primary">Document type</p>
      <div className="mb-4 flex flex-wrap gap-2">
        {DOCUMENT_TYPES.map(({ value, label }) => (
          <button
            key={value}
            type="button"
            onClick={() => setDocType(value)}
            className={cn(
              'rounded-pill border px-3 py-2 text-sm',
              docType === value
                ? 'border-primary-subtle-border bg-primary-subtle font-medium text-primary-subtle-text'
                : 'border-line bg-card text-ink-primary',
            )}
          >
            {label}
          </button>
        ))}
      </div>

      <label htmlFor="docNumber" className="mb-1 block text-sm font-medium text-ink-primary">
        Document number
      </label>
      <Input id="docNumber" value={docNumber} onChange={(e) => setDocNumber(e.target.value)} placeholder="e.g. 123456789012" className="mb-1" />
      {numberError && <p className="mb-3 text-xs text-danger">{numberError}</p>}

      <div className="mt-4">
        <DocumentUploadCard label="Document — front" slot="primary-front" required onUploaded={setFrontUrl} />
        <DocumentUploadCard label="Document — back (optional)" slot="primary-back" onUploaded={setBackUrl} />
        <DocumentUploadCard label="Selfie" slot="selfie" required onUploaded={setSelfieUrl} />
      </div>

      {submitDocuments.isError && <p className="mt-2 text-sm text-danger-subtle-text">{submitDocuments.error.message}</p>}

      <Button className="mt-6 w-full" size="lg" onClick={onSubmit} disabled={!canSubmit || submitDocuments.isPending}>
        {submitDocuments.isPending ? 'Saving…' : 'Continue'}
      </Button>
    </div>
  );
}
