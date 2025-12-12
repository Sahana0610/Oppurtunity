import React, { useState } from 'react';
import { Upload, FileText, Check, AlertCircle, Loader2 } from 'lucide-react';
import { verifyDocumentMock } from '../services/geminiService';

interface VerificationProps {
  onVerifyComplete: () => void;
}

const Verification: React.FC<VerificationProps> = ({ onVerifyComplete }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [verificationResult, setVerificationResult] = useState<{ verified: boolean; message: string } | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setVerificationResult(null);
    }
  };

  const handleVerification = async () => {
    if (!file) return;

    setIsAnalyzing(true);
    try {
      // Simulate Gemini Vision/Doc analysis
      const result = await verifyDocumentMock(file.name);
      setVerificationResult({ verified: result.verified, message: result.message });
      
      if (result.verified) {
        setTimeout(() => {
          onVerifyComplete();
        }, 1500);
      }
    } catch (error) {
      setVerificationResult({ verified: false, message: "Verification failed. Please try again." });
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-beige-50 dark:bg-navy-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-md w-full space-y-8 bg-white dark:bg-navy-900 p-10 rounded-xl shadow-lg border border-beige-200 dark:border-navy-800 transition-colors duration-200">
        <div>
          <div className="mx-auto h-12 w-12 bg-navy-50 dark:bg-navy-800 rounded-full flex items-center justify-center">
            <FileText className="h-6 w-6 text-navy-700 dark:text-white" />
          </div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-navy-900 dark:text-white">
            PWD Verification
          </h2>
          <p className="mt-2 text-center text-sm text-navy-600 dark:text-navy-300">
            To ensure exclusive access for specially-abled individuals, please upload your disability certificate (DOCX/PDF).
          </p>
        </div>

        <div className="mt-8 space-y-6">
          <div className="flex justify-center px-6 pt-5 pb-6 border-2 border-beige-300 dark:border-navy-700 border-dashed rounded-md hover:border-navy-500 dark:hover:border-accent-gold transition-colors">
            <div className="space-y-1 text-center">
              <Upload className="mx-auto h-12 w-12 text-navy-400 dark:text-navy-500" />
              <div className="flex text-sm text-navy-600 dark:text-navy-300 justify-center">
                <label
                  htmlFor="file-upload"
                  className="relative cursor-pointer bg-white dark:bg-navy-900 rounded-md font-medium text-navy-700 dark:text-white hover:text-navy-600 dark:hover:text-beige-200 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-navy-500"
                >
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".docx,.pdf,.doc,.txt" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-navy-500 dark:text-navy-400">DOCX, PDF, or TXT up to 10MB</p>
            </div>
          </div>

          {file && (
            <div className="bg-navy-50 dark:bg-navy-800 p-3 rounded-md flex items-center">
              <FileText className="h-5 w-5 text-navy-600 dark:text-navy-200 mr-2" />
              <span className="text-sm text-navy-800 dark:text-white font-medium truncate">{file.name}</span>
            </div>
          )}

          {verificationResult && (
            <div className={`rounded-md p-4 ${verificationResult.verified ? 'bg-green-50 dark:bg-green-900/30' : 'bg-red-50 dark:bg-red-900/30'}`}>
              <div className="flex">
                <div className="flex-shrink-0">
                  {verificationResult.verified ? (
                    <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-red-500 dark:text-red-400" />
                  )}
                </div>
                <div className="ml-3">
                  <p className={`text-sm font-medium ${verificationResult.verified ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'}`}>
                    {verificationResult.message}
                  </p>
                </div>
              </div>
            </div>
          )}

          <button
            onClick={handleVerification}
            disabled={!file || isAnalyzing || verificationResult?.verified}
            className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white ${
              !file || isAnalyzing || verificationResult?.verified
                ? 'bg-navy-300 dark:bg-navy-700 cursor-not-allowed'
                : 'bg-navy-800 hover:bg-navy-700 dark:bg-navy-600 dark:hover:bg-navy-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-navy-500'
            } transition-colors`}
          >
            {isAnalyzing ? (
              <>
                <Loader2 className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                Verifying Document with AI...
              </>
            ) : verificationResult?.verified ? (
              "Verified Successfully"
            ) : (
              "Verify Document"
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Verification;