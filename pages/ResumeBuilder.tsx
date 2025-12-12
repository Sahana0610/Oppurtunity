import React, { useState, useEffect } from 'react';
import { jsPDF } from 'jspdf';
import { UserProfile, ResumeAnalysis } from '../types';
import { analyzeResume } from '../services/geminiService';
import { Download, Loader2, Sparkles, FileText, ArrowRight, AlertCircle, CheckCircle, Search } from 'lucide-react';

interface ResumeBuilderProps {
  user: UserProfile;
}

const ResumeBuilder: React.FC<ResumeBuilderProps> = ({ user }) => {
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<ResumeAnalysis | null>(null);

  // Pre-fill resume text from profile if available
  useEffect(() => {
    if (!resumeText && user) {
      const expString = user.experience?.map(e => `${e.role} at ${e.company} (${e.duration}): ${e.details}`).join('\n') || "";
      const eduString = user.education?.map(e => `${e.degree}, ${e.school} (${e.year})`).join('\n') || "";
      const constructedText = `Name: ${user.name}\nEmail: ${user.email}\n\nSummary: Motivated professional with skills in ${user.skills.join(', ')}.\n\nExperience:\n${expString}\n\nEducation:\n${eduString}\n\nSkills: ${user.skills.join(', ')}`;
      setResumeText(constructedText);
    }
  }, [user]);

  const handleAnalyze = async () => {
    if (!resumeText.trim()) return;
    setIsAnalyzing(true);
    try {
      const result = await analyzeResume(resumeText, jobDescription);
      setAnalysisResult(result);
    } catch (error) {
      alert("Analysis failed. Please try again.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const downloadEnhancedPDF = () => {
    if (!analysisResult) return;
    const { parsedProfile } = analysisResult;
    const doc = new jsPDF();
    const margin = 20;
    let y = 20;

    // Header
    doc.setFontSize(22);
    doc.setTextColor(30, 64, 175); 
    doc.text(parsedProfile.fullName || "Candidate Name", margin, y);
    y += 10;
    
    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(`${parsedProfile.email || ""} | ${parsedProfile.phone || ""}`, margin, y);
    y += 15;

    // Summary
    if (parsedProfile.summary) {
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Professional Summary", margin, y);
      y += 7;
      doc.setFontSize(10);
      doc.setTextColor(80);
      const summaryLines = doc.splitTextToSize(parsedProfile.summary, 170);
      doc.text(summaryLines, margin, y);
      y += (summaryLines.length * 5) + 10;
    }

    // Skills
    if (parsedProfile.skills && parsedProfile.skills.length > 0) {
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Skills", margin, y);
      y += 7;
      doc.setFontSize(10);
      doc.setTextColor(80);
      doc.text(parsedProfile.skills.join(" • "), margin, y);
      y += 15;
    }

    // Experience
    if (parsedProfile.experience && parsedProfile.experience.length > 0) {
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Experience", margin, y);
      y += 10;

      parsedProfile.experience.forEach(exp => {
        if (y > 250) { doc.addPage(); y = 20; }
        doc.setFontSize(12);
        doc.setTextColor(0);
        doc.text(`${exp.role} at ${exp.company}`, margin, y);
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(exp.duration, 170, y, { align: "right" });
        y += 6;
        doc.setFontSize(10);
        doc.setTextColor(80);
        const detailLines = doc.splitTextToSize(exp.details, 170);
        doc.text(detailLines, margin, y);
        y += (detailLines.length * 5) + 8;
      });
    }

    // Education
    if (parsedProfile.education && parsedProfile.education.length > 0) {
      if (y > 250) { doc.addPage(); y = 20; }
      y += 5;
      doc.setFontSize(14);
      doc.setTextColor(0);
      doc.text("Education", margin, y);
      y += 10;

      parsedProfile.education.forEach(edu => {
        doc.setFontSize(11);
        doc.setTextColor(0);
        doc.text(`${edu.degree}`, margin, y);
        doc.setFontSize(10);
        doc.setTextColor(100);
        doc.text(`${edu.school} • ${edu.year}`, margin, y + 5);
        y += 15;
      });
    }

    doc.save("Enhanced_Resume.pdf");
  };

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-navy-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-navy-900 dark:text-white flex items-center justify-center">
            <Sparkles className="w-8 h-8 mr-3 text-accent-gold" />
            AI Resume Enhancer
          </h1>
          <p className="mt-2 text-lg text-navy-600 dark:text-navy-300">
            Paste your current resume and let AI parse, score, and rewrite it for maximum impact.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* LEFT: Input Section */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-navy-900 rounded-xl shadow-lg border border-beige-200 dark:border-navy-800 p-6 flex flex-col h-full">
              <h2 className="text-xl font-bold text-navy-800 dark:text-white mb-4 flex items-center">
                <FileText className="w-5 h-5 mr-2" />
                Input Resume Text
              </h2>
              <p className="text-sm text-navy-500 dark:text-navy-400 mb-2">
                Copy and paste the full text content of your current resume/CV here.
              </p>
              <textarea 
                className="flex-grow w-full p-4 rounded-lg border border-beige-300 dark:border-navy-700 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-2 focus:ring-navy-500 outline-none resize-none font-mono text-sm"
                placeholder="Paste resume content here..."
                rows={12}
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
              />
              
              <div className="mt-6">
                <h3 className="text-sm font-bold text-navy-800 dark:text-white mb-2 flex items-center">
                  <Search className="w-4 h-4 mr-2" />
                  Target Job Description (Optional)
                </h3>
                <textarea 
                  className="w-full p-3 rounded-lg border border-beige-300 dark:border-navy-700 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-2 focus:ring-navy-500 outline-none resize-none text-sm"
                  placeholder="Paste the job description you are applying for to get keyword suggestions..."
                  rows={4}
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                />
              </div>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !resumeText.trim()}
                className="mt-6 w-full flex justify-center items-center py-4 bg-navy-900 dark:bg-navy-700 hover:bg-navy-800 dark:hover:bg-navy-600 text-white rounded-lg font-bold text-lg shadow-md transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="animate-spin mr-2 w-5 h-5" />
                    Analyzing & Enhancing...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 w-5 h-5 text-accent-gold" />
                    Enhance Resume
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT: Results Section */}
          <div className="space-y-6">
            {!analysisResult ? (
              <div className="h-full bg-beige-100 dark:bg-navy-900/50 rounded-xl border-2 border-dashed border-beige-300 dark:border-navy-700 flex flex-col items-center justify-center p-12 text-center text-navy-400 dark:text-navy-500">
                <Sparkles className="w-16 h-16 mb-4 opacity-50" />
                <h3 className="text-xl font-medium">Ready to Optimize</h3>
                <p className="max-w-xs mt-2">Add your resume text on the left and click Enhance to see your analysis and improved version here.</p>
              </div>
            ) : (
              <div className="bg-white dark:bg-navy-900 rounded-xl shadow-lg border border-beige-200 dark:border-navy-800 p-6 animate-fade-in space-y-6">
                
                {/* Score Header */}
                <div className="flex items-center justify-between border-b border-beige-200 dark:border-navy-800 pb-6">
                   <div>
                     <h2 className="text-2xl font-bold text-navy-900 dark:text-white">Analysis Results</h2>
                     <p className="text-navy-600 dark:text-navy-300 mt-1">{analysisResult.feedback}</p>
                   </div>
                   <div className="flex flex-col items-center">
                     <div className={`relative w-20 h-20 rounded-full flex items-center justify-center border-4 text-2xl font-bold ${
                       analysisResult.score >= 80 ? 'border-green-500 text-green-600' :
                       analysisResult.score >= 60 ? 'border-yellow-500 text-yellow-600' : 'border-red-500 text-red-600'
                     }`}>
                       {analysisResult.score}
                     </div>
                     <span className="text-xs uppercase font-bold text-navy-500 mt-1">Score</span>
                   </div>
                </div>

                {/* Missing Keywords */}
                {analysisResult.missingKeywords && analysisResult.missingKeywords.length > 0 && (
                  <div className="bg-red-50 dark:bg-red-900/20 p-4 rounded-lg border border-red-100 dark:border-red-900/50">
                    <h3 className="text-sm font-bold text-red-800 dark:text-red-200 flex items-center mb-2">
                      <AlertCircle className="w-4 h-4 mr-2" />
                      Missing Keywords (ATS Optimization)
                    </h3>
                    <div className="flex flex-wrap gap-2">
                      {analysisResult.missingKeywords.map(kw => (
                        <span key={kw} className="px-2 py-1 bg-white dark:bg-navy-950 text-red-700 dark:text-red-300 text-xs rounded border border-red-200 dark:border-red-800">
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Improvements List */}
                <div>
                  <h3 className="text-lg font-bold text-navy-900 dark:text-white mb-4">Key Improvements Made</h3>
                  <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                    {analysisResult.improvements.map((imp, idx) => (
                      <div key={idx} className="bg-beige-50 dark:bg-navy-950 p-4 rounded-lg border border-beige-200 dark:border-navy-800">
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-xs font-bold uppercase tracking-wider text-navy-500 dark:text-navy-400">{imp.section}</span>
                          <span className="text-xs bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 px-2 py-0.5 rounded-full">Enhanced</span>
                        </div>
                        <div className="grid grid-cols-1 gap-3 text-sm">
                           <div className="text-red-600/70 dark:text-red-400/70 line-through text-xs">
                             {imp.original.substring(0, 150)}{imp.original.length > 150 ? "..." : ""}
                           </div>
                           <div className="text-navy-900 dark:text-white font-medium flex items-start">
                             <CheckCircle className="w-4 h-4 mr-2 text-green-500 flex-shrink-0 mt-0.5" />
                             {imp.enhanced}
                           </div>
                           <p className="text-xs text-navy-500 dark:text-navy-400 italic mt-1 border-t border-beige-200 dark:border-navy-800 pt-2">
                             Why: {imp.explanation}
                           </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Download Action */}
                <div className="pt-4 border-t border-beige-200 dark:border-navy-800">
                  <button 
                    onClick={downloadEnhancedPDF}
                    className="w-full flex justify-center items-center py-3 bg-green-600 hover:bg-green-700 text-white rounded-lg font-bold shadow-md transition-colors"
                  >
                    <Download className="w-5 h-5 mr-2" />
                    Download Enhanced Resume (PDF)
                  </button>
                  <p className="text-center text-xs text-navy-500 mt-2">
                    Downloads the parsed and optimized version structured professionally.
                  </p>
                </div>

              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ResumeBuilder;