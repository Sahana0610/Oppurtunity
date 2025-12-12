import React, { useState } from 'react';
import { UserProfile, Experience, Education } from '../types';
import { Save, User, MapPin, Briefcase, DollarSign, Accessibility, X, Plus, CheckCircle, GraduationCap, Building2 } from 'lucide-react';

interface ProfileProps {
  user: UserProfile;
  onUpdate: (updatedUser: UserProfile) => void;
}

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

const JOB_TYPES = [
  "Full-time",
  "Part-time",
  "Contract",
  "Freelance",
  "Internship",
  "Remote"
];

const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [formData, setFormData] = useState<UserProfile>({
    ...user,
    experience: user.experience || [],
    education: user.education || []
  });
  const [newSkill, setNewSkill] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  // Local state for new experience entry
  const [newExp, setNewExp] = useState<Experience>({ role: '', company: '', duration: '', details: '' });
  // Local state for new education entry
  const [newEdu, setNewEdu] = useState<Education>({ degree: '', school: '', year: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSkill.trim() && !formData.skills.includes(newSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const addExperience = () => {
    if (newExp.role && newExp.company) {
      setFormData(prev => ({
        ...prev,
        experience: [...(prev.experience || []), newExp]
      }));
      setNewExp({ role: '', company: '', duration: '', details: '' });
    }
  };

  const removeExperience = (index: number) => {
    setFormData(prev => ({
      ...prev,
      experience: prev.experience?.filter((_, i) => i !== index)
    }));
  };

  const addEducation = () => {
    if (newEdu.degree && newEdu.school) {
      setFormData(prev => ({
        ...prev,
        education: [...(prev.education || []), newEdu]
      }));
      setNewEdu({ degree: '', school: '', year: '' });
    }
  };

  const removeEducation = (index: number) => {
    setFormData(prev => ({
      ...prev,
      education: prev.education?.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    setSuccessMessage('Profile updated successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-beige-50 dark:bg-navy-950 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-extrabold text-navy-900 dark:text-white flex items-center justify-center">
            <User className="w-8 h-8 mr-3 text-accent-gold" />
            My Profile
          </h1>
          <p className="mt-2 text-navy-600 dark:text-navy-300">
            Manage your career profile. This data will be used for job matching and resume generation.
          </p>
        </div>

        <div className="bg-white dark:bg-navy-900 shadow-xl rounded-2xl overflow-hidden border border-beige-200 dark:border-navy-800">
          {successMessage && (
            <div className="bg-green-100 dark:bg-green-900/30 border-l-4 border-green-500 text-green-700 dark:text-green-300 p-4 mb-0 flex items-center sticky top-0 z-10">
              <CheckCircle className="w-5 h-5 mr-2" />
              {successMessage}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="p-8 space-y-10">
            
            {/* Personal Information */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white border-b border-beige-200 dark:border-navy-800 pb-2">
                Personal Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Full Name</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-navy-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="block w-full pl-10 border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="block w-full border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-100 dark:bg-navy-800 text-navy-500 dark:text-navy-400 cursor-not-allowed"
                    readOnly
                  />
                </div>
              </div>
            </div>

            {/* Accessibility & Preferences */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white border-b border-beige-200 dark:border-navy-800 pb-2">
                Accessibility & Career
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Disability / Accessibility Need</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Accessibility className="h-5 w-5 text-navy-400" />
                    </div>
                    <select
                      name="disabilityType"
                      value={formData.disabilityType}
                      onChange={handleChange}
                      className="block w-full pl-10 border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    >
                      <option value="">Select Type</option>
                      {DISABILITY_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                 <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Location</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <MapPin className="h-5 w-5 text-navy-400" />
                    </div>
                    <input
                      type="text"
                      name="location"
                      value={formData.location}
                      onChange={handleChange}
                      className="block w-full pl-10 border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Preferred Job Type</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Briefcase className="h-5 w-5 text-navy-400" />
                    </div>
                    <select
                      name="preferredJobType"
                      value={formData.preferredJobType}
                      onChange={handleChange}
                      className="block w-full pl-10 border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    >
                      <option value="Any">Any</option>
                      {JOB_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-navy-700 dark:text-navy-200 mb-1">Target Salary</label>
                  <div className="relative rounded-md shadow-sm">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <DollarSign className="h-5 w-5 text-navy-400" />
                    </div>
                    <input
                      type="text"
                      name="targetSalary"
                      value={formData.targetSalary}
                      onChange={handleChange}
                      placeholder="e.g. 50,000"
                      className="block w-full pl-10 border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Experience Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white border-b border-beige-200 dark:border-navy-800 pb-2 flex items-center">
                <Building2 className="w-5 h-5 mr-2 text-navy-500" /> Work Experience
              </h3>
              
              <div className="space-y-4 mb-4">
                {formData.experience?.map((exp, idx) => (
                  <div key={idx} className="bg-beige-50 dark:bg-navy-800 p-4 rounded-lg relative border border-beige-200 dark:border-navy-700">
                    <button
                      type="button"
                      onClick={() => removeExperience(idx)}
                      className="absolute top-2 right-2 text-navy-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <h4 className="font-bold text-navy-900 dark:text-white">{exp.role}</h4>
                    <p className="text-sm text-navy-600 dark:text-navy-300">{exp.company} | {exp.duration}</p>
                    <p className="text-sm text-navy-500 dark:text-navy-400 mt-2">{exp.details}</p>
                  </div>
                ))}
              </div>

              <div className="bg-beige-100 dark:bg-navy-900/50 p-4 rounded-lg border border-dashed border-beige-300 dark:border-navy-700">
                <h4 className="text-sm font-semibold text-navy-700 dark:text-navy-200 mb-3">Add Experience</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3">
                  <input
                    placeholder="Role (e.g. Software Engineer)"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newExp.role}
                    onChange={e => setNewExp({...newExp, role: e.target.value})}
                  />
                  <input
                    placeholder="Company"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newExp.company}
                    onChange={e => setNewExp({...newExp, company: e.target.value})}
                  />
                  <input
                    placeholder="Duration (e.g. 2020 - 2022)"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newExp.duration}
                    onChange={e => setNewExp({...newExp, duration: e.target.value})}
                  />
                  <input
                    placeholder="Details (Short description)"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newExp.details}
                    onChange={e => setNewExp({...newExp, details: e.target.value})}
                  />
                </div>
                <button
                  type="button"
                  onClick={addExperience}
                  className="text-sm bg-navy-800 text-white px-3 py-1.5 rounded hover:bg-navy-700 transition-colors"
                >
                  Add Experience
                </button>
              </div>
            </div>

            {/* Education Section */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white border-b border-beige-200 dark:border-navy-800 pb-2 flex items-center">
                <GraduationCap className="w-5 h-5 mr-2 text-navy-500" /> Education
              </h3>
              
              <div className="space-y-4 mb-4">
                {formData.education?.map((edu, idx) => (
                  <div key={idx} className="bg-beige-50 dark:bg-navy-800 p-4 rounded-lg relative border border-beige-200 dark:border-navy-700">
                    <button
                      type="button"
                      onClick={() => removeEducation(idx)}
                      className="absolute top-2 right-2 text-navy-400 hover:text-red-500 transition-colors"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <h4 className="font-bold text-navy-900 dark:text-white">{edu.degree}</h4>
                    <p className="text-sm text-navy-600 dark:text-navy-300">{edu.school} | {edu.year}</p>
                  </div>
                ))}
              </div>

              <div className="bg-beige-100 dark:bg-navy-900/50 p-4 rounded-lg border border-dashed border-beige-300 dark:border-navy-700">
                <h4 className="text-sm font-semibold text-navy-700 dark:text-navy-200 mb-3">Add Education</h4>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
                  <input
                    placeholder="Degree (e.g. BSc Computer Science)"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newEdu.degree}
                    onChange={e => setNewEdu({...newEdu, degree: e.target.value})}
                  />
                  <input
                    placeholder="School / University"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newEdu.school}
                    onChange={e => setNewEdu({...newEdu, school: e.target.value})}
                  />
                   <input
                    placeholder="Year"
                    className="p-2 rounded border border-beige-300 dark:border-navy-600 bg-white dark:bg-navy-800 dark:text-white text-sm"
                    value={newEdu.year}
                    onChange={e => setNewEdu({...newEdu, year: e.target.value})}
                  />
                </div>
                <button
                  type="button"
                  onClick={addEducation}
                  className="text-sm bg-navy-800 text-white px-3 py-1.5 rounded hover:bg-navy-700 transition-colors"
                >
                  Add Education
                </button>
              </div>
            </div>

            {/* Skills */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-navy-900 dark:text-white border-b border-beige-200 dark:border-navy-800 pb-2 mb-4">
                Skills
              </h3>
              <div className="space-y-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    placeholder="Add a skill (e.g. Photoshop, Data Entry)"
                    className="flex-grow border-beige-300 dark:border-navy-700 rounded-lg p-2.5 bg-beige-50 dark:bg-navy-950 dark:text-white focus:ring-navy-500 focus:border-navy-500"
                    onKeyDown={(e) => { if (e.key === 'Enter') handleAddSkill(e); }}
                  />
                  <button
                    type="button"
                    onClick={handleAddSkill}
                    className="bg-navy-800 text-white px-4 py-2 rounded-lg hover:bg-navy-700 dark:bg-navy-700 dark:hover:bg-navy-600 transition-colors"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {formData.skills.map((skill) => (
                    <span key={skill} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-beige-200 dark:bg-navy-800 text-navy-800 dark:text-white border border-beige-300 dark:border-navy-600">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-2 text-navy-500 hover:text-red-500 dark:text-navy-400 dark:hover:text-red-400"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </span>
                  ))}
                  {formData.skills.length === 0 && (
                    <span className="text-navy-500 dark:text-navy-400 text-sm italic">No skills added yet.</span>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-4 flex justify-end sticky bottom-0 bg-white/80 dark:bg-navy-900/80 backdrop-blur-sm p-4 border-t border-beige-200 dark:border-navy-800 -mx-8 -mb-8">
              <button
                type="submit"
                className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-accent-gold hover:bg-yellow-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-accent-gold transition-all transform hover:scale-105"
              >
                <Save className="w-5 h-5 mr-2" />
                Save Profile
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default Profile;