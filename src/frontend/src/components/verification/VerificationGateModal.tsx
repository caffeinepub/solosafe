import { useState } from 'react';
import { Shield, Upload, AlertCircle, CheckCircle2, FileText } from 'lucide-react';
import { useSubmitVerification } from '../../hooks/useQueries';
import { computeFileHash } from '../../utils/fileHash';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function VerificationGateModal() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState<string>('');
  const submitVerificationMutation = useSubmitVerification();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid image (JPG, PNG) or PDF file.');
      setSelectedFile(null);
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB.');
      setSelectedFile(null);
      return;
    }

    setError('');
    setSelectedFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedFile) {
      setError('Please select a government ID document to continue.');
      return;
    }

    try {
      setError('');
      // Compute privacy-preserving hash locally
      const hashReference = await computeFileHash(selectedFile);
      
      await submitVerificationMutation.mutateAsync({ hashReference });
      
      // Success - modal will close automatically when verification status updates
    } catch (err: any) {
      console.error('Verification submission failed:', err);
      setError(err.message || 'Failed to submit verification. Please try again.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="bg-card border border-border rounded-xl shadow-medium w-full max-w-lg mx-4 p-6 animate-fade-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-start gap-3 mb-6">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-foreground">Identity Verification</h2>
            <p className="text-sm text-muted-foreground mt-1">Required for platform access</p>
          </div>
        </div>

        <Alert className="mb-6">
          <AlertCircle className="h-4 w-4" />
          <AlertDescription className="text-sm">
            <p className="font-medium mb-2">Privacy-First Verification</p>
            <p>Upload any government-issued ID (passport, driver's license, national ID card). Your document is processed locally and only a secure reference is stored - the actual ID image is never uploaded or saved.</p>
          </AlertDescription>
        </Alert>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Government ID Document <span className="text-destructive">*</span>
            </label>
            
            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
              <input
                type="file"
                id="id-upload"
                accept="image/jpeg,image/jpg,image/png,application/pdf"
                onChange={handleFileSelect}
                className="hidden"
                disabled={submitVerificationMutation.isPending}
              />
              <label
                htmlFor="id-upload"
                className="cursor-pointer flex flex-col items-center gap-3"
              >
                {selectedFile ? (
                  <>
                    <div className="w-12 h-12 rounded-full bg-success/10 flex items-center justify-center">
                      <CheckCircle2 className="w-6 h-6 text-success" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{selectedFile.name}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                    </div>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={(e) => {
                        e.preventDefault();
                        setSelectedFile(null);
                        setError('');
                      }}
                    >
                      Choose Different File
                    </Button>
                  </>
                ) : (
                  <>
                    <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center">
                      <Upload className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-foreground">Click to upload ID document</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        JPG, PNG, or PDF (max 10MB)
                      </p>
                    </div>
                  </>
                )}
              </label>
            </div>

            <div className="mt-3 flex items-start gap-2 text-xs text-muted-foreground">
              <FileText className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <p>Accepted: Passport, Driver's License, National ID Card, or any government-issued photo ID</p>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <Button
            type="submit"
            className="w-full"
            disabled={!selectedFile || submitVerificationMutation.isPending}
          >
            {submitVerificationMutation.isPending ? 'Submitting...' : 'Submit Verification'}
          </Button>

          <p className="text-xs text-muted-foreground text-center">
            By submitting, you confirm this is a valid government-issued ID. Your privacy is protected - only a secure hash reference is stored.
          </p>
        </form>
      </div>
    </div>
  );
}
