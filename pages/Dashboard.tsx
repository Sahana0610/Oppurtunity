import React, { useEffect, useState } from 'react';
import { UserProfile, Job, SkillRecommendation } from '../types';
import { generateJobRecommendations, generateSkillRecommendations } from '../services/geminiService';
import { MapPin, DollarSign, Briefcase, Filter, Loader2, Accessibility, Search, Building2, X, BookOpen, GraduationCap } from 'lucide-react';

interface DashboardProps {
  user: UserProfile;
}

const IT_CITIES = [
  { name: "Bangalore", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Hyderabad", image: "https://images.unsplash.com/photo-1626014903708-466d713c7d6c?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Pune", image: "https://images.unsplash.com/photo-1566838318109-1f486241b21f?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Mumbai", image: "https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Chennai", image: "https://images.unsplash.com/photo-1582510003544-524378997220?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Delhi NCR", image: "https://images.unsplash.com/photo-1587474262715-9aa032fa4985?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Kolkata", image: "https://images.unsplash.com/photo-1558431382-27e30314225d?auto=format&fit=crop&q=80&w=400&h=250" },
  { name: "Remote", image: "https://images.unsplash.com/photo-1593642632823-8f78536788c6?auto=format&fit=crop&q=80&w=400&h=250" },
];

const DISABILITY_TYPES = [
  "Mobility Impairment",
  "Visual Impairment", 
  "Hearing Impairment",
  "Neurodivergent",
  "Cognitive Disability",
  "Chronic Illness",
  "Speech Impairment",
  "Other"
];

const Dashboard: React.FC<DashboardProps> = ({ user }) => {
  const [view, setView] = useState<'explore' | 'results'>('explore');
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Filters State
  const [skillsFilter, setSkillsFilter] = useState(user.skills.join(", "));
  const [disabilityFilter, setDisabilityFilter] = useState(user.disabilityType || "");
  const [jobTypeFilter, setJobTypeFilter] = useState("Full-time");
  const [locationFilter, setLocationFilter] = useState(user.location || "");

  // Apply Modal State
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [recommendedSkills, setRecommendedSkills] = useState<SkillRecommendation[]>([]);
  const [loadingSkills, setLoadingSkills] = useState(false);

  // Fetch Jobs Logic
  const fetchJobs = async () => {
    setLoading(true);
    setError(null);
    try {
      const filterProfile: UserProfile = {
        ...user,
        skills: skillsFilter.split(',').map(s => s.trim()),
        disabilityType: disabilityFilter,
        location: locationFilter,
        preferredJobType: jobTypeFilter
      };

      const recommendedJobs = await generateJobRecommendations(filterProfile);
      setJobs(recommendedJobs);
      setView('results'); // Switch view to show results
    } catch (err) {
      setError("Failed to generate recommendations. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleCityClick = (city: string) => {
    setLocationFilter(city);
    // Auto-search when clicking a city
    const tempProfile = {
      ...user,
      skills: skillsFilter.split(',').map(s => s.trim()),
      disabilityType: disabilityFilter,
      location: city,
      preferredJobType: jobTypeFilter
    };
    
    setLoading(true);
    setView('results');
    generateJobRecommendations(tempProfile).then(setJobs).finally(() => setLoading(false));
  };

  const handleApplyClick = async (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
    setLoadingSkills(true);
    try {
      const skills = await generateSkillRecommendations(job.title, user.skills);
      setRecommendedSkills(skills);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingSkills(false);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedJob(null);
    setRecommendedSkills([]);
  };

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-navy-950 pb-12 transition-colors duration-200">
      {/* Search Header */}
      <div className="bg-navy-900 dark:bg-black text-white pb-16 pt-8 px-4 sm:px-6 lg:px-8 shadow-md transition-colors duration-200">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold mb-2">Find Your Perfect Role</h1>
          <p className="text-navy-100 mb-8">AI-powered matching for diverse and accessible careers.</p>
          
          <div className="bg-white dark:bg-navy-900 rounded-lg p-4 shadow-xl grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 text-navy-900 dark:text-white transition-colors duration-200">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 uppercase tracking-wide">Disability Type</label>
              <select
                value={disabilityFilter}
                onChange={(e) => setDisabilityFilter(e.target.value)}
                className="w-full border-b-2 border-beige-200 dark:border-navy-700 focus:border-navy-600 dark:focus:border-accent-gold outline-none py-1 bg-transparent dark:bg-navy-900 dark:text-white"
              >
                <option value="">Select Type</option>
                {DISABILITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 uppercase tracking-wide">Skills</label>
              <input 
                type="text" 
                value={skillsFilter}
                onChange={(e) => setSkillsFilter(e.target.value)}
                placeholder="e.g. Communication, Excel"
                className="w-full border-b-2 border-beige-200 dark:border-navy-700 focus:border-navy-600 dark:focus:border-accent-gold outline-none py-1 transition-colors bg-transparent dark:text-white"
              />
            </div>
             <div className="space-y-1">
              <label className="text-xs font-semibold text-navy-600 dark:text-navy-300 uppercase tracking-wide">Job Type</label>
              <select 
                value={jobTypeFilter}
                onChange={(e) => setJobTypeFilter(e.target.value)}
                className="w-full border-b-2 border-beige-200 dark:border-navy-700 focus:border-navy-600 dark:focus:border-accent-gold outline-none py-1 bg-transparent dark:bg-navy-900 dark:text-white"
              >
                <option value="Any">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
                <option value="Internship">Internship</option>
                <option value="Creative">Creative</option>
                <option value="Administrative">Administrative</option>
              </select>
            </div>
            <div className="flex items-end">
              <button 
                onClick={fetchJobs}
                className="w-full bg-navy-700 hover:bg-navy-600 dark:bg-navy-700 dark:hover:bg-navy-600 text-white py-2 rounded-md font-medium transition-colors flex items-center justify-center shadow-lg"
              >
                <Search className="w-4 h-4 mr-2" />
                Find Jobs
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        
        {/* City Cards Section - Only show in 'explore' view */}
        {view === 'explore' && !loading && (
          <div className="mb-12 animate-fade-in">
            <h2 className="text-xl font-bold text-navy-900 dark:text-white mb-4 px-1">Explore Top Hubs</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-4 gap-4">
              {IT_CITIES.map((city) => (
                <button 
                  key={city.name}
                  onClick={() => handleCityClick(city.name)}
                  className="group relative h-28 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                >
                  <img src={city.image} alt={city.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-navy-900/40 group-hover:bg-navy-900/30 transition-colors" />
                  <div className="absolute bottom-0 left-0 p-3 w-full bg-gradient-to-t from-black/80 to-transparent">
                    <span className="text-white font-bold text-lg flex items-center">
                      <MapPin className="w-4 h-4 mr-1 text-accent-gold" />
                      {city.name}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Job Listings / Results View */}
        {(view === 'results' || loading) && (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="w-full">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-navy-900 dark:text-white">
                  {loading ? 'Searching...' : 'Recommended Opportunities'}
                </h2>
                {!loading && (
                  <button onClick={() => setView('explore')} className="text-sm text-navy-600 dark:text-navy-300 underline hover:text-navy-800 dark:hover:text-white">
                    Back to Explore
                  </button>
                )}
              </div>

              {loading ? (
                 <div className="flex flex-col items-center justify-center py-20 bg-white dark:bg-navy-900 rounded-lg shadow-sm">
                  <Loader2 className="w-12 h-12 text-navy-600 dark:text-navy-400 animate-spin mb-4" />
                  <h3 className="text-lg font-medium text-navy-800 dark:text-white">Curating matches...</h3>
                  <p className="text-navy-500 dark:text-navy-300">Finding diverse roles for your unique profile.</p>
                </div>
              ) : error ? (
                 <div className="bg-red-50 dark:bg-red-900/20 p-6 rounded-lg text-red-700 dark:text-red-300 border border-red-200 dark:border-red-800 text-center">
                   <p>{error}</p>
                   <button onClick={fetchJobs} className="mt-2 text-red-800 dark:text-red-200 underline">Try again</button>
                 </div>
              ) : jobs.length === 0 ? (
                <div className="bg-white dark:bg-navy-900 rounded-lg shadow-sm p-12 text-center border border-beige-200 dark:border-navy-800">
                  <Building2 className="w-16 h-16 mx-auto text-beige-300 dark:text-navy-700 mb-4" />
                  <p className="text-navy-500 dark:text-navy-300 text-lg">No jobs found matching your specific criteria.</p>
                  <p className="text-navy-400 dark:text-navy-500 mt-2">Try adjusting your filters to be broader.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {jobs.map((job) => (
                    <div key={job.id} className="bg-white dark:bg-navy-900 rounded-xl shadow-sm border border-beige-200 dark:border-navy-800 hover:shadow-lg transition-all duration-300 overflow-hidden group">
                      <div className="p-6">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <h3 className="text-xl font-bold text-navy-900 dark:text-white group-hover:text-navy-700 dark:group-hover:text-navy-200 transition-colors">{job.title}</h3>
                            <p className="text-lg text-navy-600 dark:text-navy-200 font-medium flex items-center">
                              <Building2 className="w-4 h-4 mr-2 opacity-75" />
                              {job.company}
                            </p>
                          </div>
                          <div className="flex flex-col items-end">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 border border-green-200 dark:border-green-800">
                              {job.matchScore <= 1 ? Math.round(job.matchScore * 100) : job.matchScore}% Match
                            </span>
                            <span className="text-xs text-navy-400 dark:text-navy-400 mt-1">Posted recently</span>
                          </div>
                        </div>
                        
                        <div className="mt-5 flex flex-wrap gap-3 text-sm">
                          <span className="flex items-center px-3 py-1 bg-beige-100 dark:bg-navy-800 text-navy-700 dark:text-navy-100 rounded-md">
                            <MapPin className="w-4 h-4 mr-2 text-navy-500 dark:text-navy-400" />
                            {job.location}
                          </span>
                          <span className="flex items-center px-3 py-1 bg-beige-100 dark:bg-navy-800 text-navy-700 dark:text-navy-100 rounded-md">
                            <DollarSign className="w-4 h-4 mr-2 text-navy-500 dark:text-navy-400" />
                            {job.salary}
                          </span>
                          <span className="flex items-center px-3 py-1 bg-beige-100 dark:bg-navy-800 text-navy-700 dark:text-navy-100 rounded-md">
                            <Briefcase className="w-4 h-4 mr-2 text-navy-500 dark:text-navy-400" />
                            {job.type}
                          </span>
                        </div>

                        <p className="mt-5 text-navy-600 dark:text-navy-200 line-clamp-2 leading-relaxed">
                          {job.description}
                        </p>

                        <div className="mt-6 pt-4 border-t border-beige-100 dark:border-navy-800">
                          <h4 className="text-xs font-bold text-navy-400 dark:text-navy-400 uppercase tracking-wider mb-3 flex items-center">
                            <Accessibility className="w-4 h-4 mr-2" />
                            Accessibility Features
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {job.accessibilityFeatures.map((feature, idx) => (
                              <span key={idx} className="inline-flex items-center px-2.5 py-1 rounded-md text-xs font-medium bg-navy-50 dark:bg-navy-800 text-navy-700 dark:text-navy-100 border border-navy-100 dark:border-navy-700">
                                {feature}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="bg-beige-50 dark:bg-navy-950 px-6 py-4 border-t border-beige-200 dark:border-navy-800 flex justify-between items-center transition-colors">
                        <span className="text-xs text-navy-400 dark:text-navy-500 italic">Recommended by Gemini AI</span>
                        <button 
                          onClick={() => handleApplyClick(job)}
                          className="bg-navy-900 dark:bg-navy-700 text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-navy-800 dark:hover:bg-navy-600 shadow-md transform active:scale-95 transition-all"
                        >
                          Apply Now
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Skills & Preparation Modal */}
      {isModalOpen && selectedJob && (
        <div className="fixed inset-0 z-[60] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
            <div className="fixed inset-0 bg-navy-900/75 dark:bg-black/80 transition-opacity" aria-hidden="true" onClick={closeModal}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            
            <div className="inline-block align-bottom bg-white dark:bg-navy-900 rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-lg w-full">
              <div className="bg-white dark:bg-navy-900 px-4 pt-5 pb-4 sm:p-6 sm:pb-4 transition-colors">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-accent-gold/10 sm:mx-0 sm:h-10 sm:w-10">
                    <GraduationCap className="h-6 w-6 text-accent-gold" />
                  </div>
                  <div className="mt-3 text-center sm:mt-0 sm:ml-4 sm:text-left w-full">
                    <h3 className="text-lg leading-6 font-medium text-navy-900 dark:text-white" id="modal-title">
                      Prepare for {selectedJob.title}
                    </h3>
                    <div className="mt-2">
                      <p className="text-sm text-navy-500 dark:text-navy-300 mb-4">
                        Before applying, here are some recommended skills to boost your profile for this role.
                      </p>

                      {loadingSkills ? (
                        <div className="flex justify-center py-8">
                          <Loader2 className="w-8 h-8 animate-spin text-navy-600 dark:text-navy-400" />
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {recommendedSkills.map((item, idx) => (
                            <div key={idx} className="bg-beige-50 dark:bg-navy-800 p-3 rounded-md border border-beige-200 dark:border-navy-700">
                              <h4 className="font-semibold text-navy-800 dark:text-white text-sm flex items-center">
                                <BookOpen className="w-3 h-3 mr-2 text-navy-500 dark:text-navy-300" />
                                {item.skill}
                              </h4>
                              <p className="text-xs text-navy-600 dark:text-navy-100 mt-1 mb-2 leading-relaxed">{item.reason}</p>
                              <div className="text-xs bg-white dark:bg-navy-900 px-2 py-1 rounded inline-block border border-beige-200 dark:border-navy-600 text-navy-500 dark:text-navy-200">
                                <strong>Resource:</strong> {item.resourceName} ({item.resourceType})
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className="bg-beige-50 dark:bg-navy-950 px-4 py-3 sm:px-6 sm:flex sm:flex-row-reverse border-t border-beige-100 dark:border-navy-800">
                <button 
                  type="button" 
                  className="w-full inline-flex justify-center rounded-md border border-transparent shadow-sm px-4 py-2 bg-navy-900 dark:bg-navy-700 text-base font-medium text-white hover:bg-navy-800 dark:hover:bg-navy-600 focus:outline-none sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={() => {
                    alert("Application submitted successfully!");
                    closeModal();
                  }}
                >
                  Confirm Application
                </button>
                <button 
                  type="button" 
                  className="mt-3 w-full inline-flex justify-center rounded-md border border-gray-300 dark:border-navy-600 shadow-sm px-4 py-2 bg-white dark:bg-navy-800 text-base font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-navy-700 focus:outline-none sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm"
                  onClick={closeModal}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;