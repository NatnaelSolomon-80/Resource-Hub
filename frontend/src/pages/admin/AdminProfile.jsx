import { useContext, useRef, useState } from 'react';
import { UserRound, Mail, GraduationCap, Building2, Save, Shield, Lock, Camera } from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import api from '../../utils/api';

export function AdminProfile() {
  const { user, updateUser } = useContext(AuthContext);
  const fileInputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api').replace(/\/api$/, '');
  const profileImageUrl = user?.profilePicture
    ? (user.profilePicture.startsWith('http') ? user.profilePicture : `${API_ORIGIN}${user.profilePicture}`)
    : '';

  const [profileData, setProfileData] = useState({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    university: user?.university || '',
    department: user?.department || '',
    yearOfStudy: user?.yearOfStudy || '',
  });

  const [passwordData, setPasswordData] = useState({
    password: '',
    confirmPassword: '',
  });

  const onProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileData((prev) => ({ ...prev, [name]: value }));
  };

  const onPasswordChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleProfileSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const { data } = await api.put('/auth/profile', profileData);

      // Keep fields that may be omitted in API response while refreshing token/user basics.
      const mergedUser = {
        ...user,
        ...profileData,
        ...data,
        role: user?.role,
        token: data?.token || user?.token,
      };

      updateUser(mergedUser);
      if (data?.token) {
        localStorage.setItem('token', data.token);
      }

      setSuccess('Profile updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!passwordData.password) {
      setError('Password cannot be empty.');
      return;
    }

    if (passwordData.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (passwordData.password !== passwordData.confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setSaving(true);
    try {
      const { data } = await api.put('/auth/profile', { password: passwordData.password });

      if (data?.token) {
        localStorage.setItem('token', data.token);
      }

      updateUser({ ...user, token: data?.token || user?.token });
      setPasswordData({ password: '', confirmPassword: '' });
      setSuccess('Password updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update password.');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setSuccess('');
    setUploadingImage(true);

    try {
      const formData = new FormData();
      formData.append('file', file);

      const { data } = await api.post('/auth/profile/picture', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const mergedUser = {
        ...user,
        ...data,
        role: user?.role,
        token: data?.token || user?.token,
      };

      updateUser(mergedUser);
      if (data?.token) {
        localStorage.setItem('token', data.token);
      }
      setSuccess('Profile picture updated successfully.');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to upload profile picture.');
    } finally {
      setUploadingImage(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Admin Profile</h1>
        <p className="mt-1 text-slate-500">Update your account and security settings.</p>
      </div>

      {(error || success) && (
        <div className={`rounded-xl border px-4 py-3 text-sm ${error ? 'border-red-200 bg-red-50 text-red-700' : 'border-emerald-200 bg-emerald-50 text-emerald-700'}`}>
          {error || success}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-sm backdrop-blur-[2px]">
          <div className="mb-5 flex items-center gap-2">
            <UserRound className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-slate-900">Profile Information</h2>
          </div>

          <div className="mb-6 flex flex-col items-center">
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="group relative"
              disabled={uploadingImage}
            >
              {profileImageUrl ? (
                <img
                  src={profileImageUrl}
                  alt="Admin profile"
                  className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-md"
                />
              ) : (
                <div className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-blue-100 text-2xl font-bold text-blue-700 shadow-md">
                  {user?.firstName?.charAt(0) || 'A'}{user?.lastName?.charAt(0) || ''}
                </div>
              )}

              <div className="absolute inset-0 flex items-center justify-center rounded-full bg-black/40 opacity-0 transition group-hover:opacity-100">
                {uploadingImage ? (
                  <div className="h-6 w-6 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <Camera className="h-6 w-6 text-white" />
                )}
              </div>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              className="hidden"
              onChange={handleImageUpload}
            />
            <p className="mt-3 text-sm text-slate-500">Click image to upload profile picture</p>
          </div>

          <form className="space-y-4" onSubmit={handleProfileSubmit}>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-slate-600">First Name</span>
                <input
                  type="text"
                  name="firstName"
                  value={profileData.firstName}
                  onChange={onProfileChange}
                  className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
                />
              </label>

              <label className="space-y-1 text-sm">
                <span className="text-slate-600">Last Name</span>
                <input
                  type="text"
                  name="lastName"
                  value={profileData.lastName}
                  onChange={onProfileChange}
                  className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
                />
              </label>
            </div>

            <label className="space-y-1 text-sm block">
              <span className="text-slate-600 flex items-center gap-2"><Mail className="h-4 w-4" /> Email</span>
              <input
                type="email"
                name="email"
                value={profileData.email}
                onChange={onProfileChange}
                className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
              />
            </label>

            <label className="space-y-1 text-sm block">
              <span className="text-slate-600 flex items-center gap-2"><Building2 className="h-4 w-4" /> University</span>
              <input
                type="text"
                name="university"
                value={profileData.university}
                onChange={onProfileChange}
                className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="space-y-1 text-sm">
                <span className="text-slate-600">Department</span>
                <input
                  type="text"
                  name="department"
                  value={profileData.department}
                  onChange={onProfileChange}
                  className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
                />
              </label>

              <label className="space-y-1 text-sm">
                <span className="text-slate-600 flex items-center gap-2"><GraduationCap className="h-4 w-4" /> Year</span>
                <input
                  type="text"
                  name="yearOfStudy"
                  value={profileData.yearOfStudy}
                  onChange={onProfileChange}
                  className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              {saving ? 'Saving...' : 'Save Changes'}
            </button>
          </form>
        </section>

        <section className="rounded-2xl border border-slate-300/70 bg-[#e4eaf4] p-6 shadow-sm backdrop-blur-[2px]">
          <div className="mb-5 flex items-center gap-2">
            <Shield className="h-5 w-5 text-amber-600" />
            <h2 className="text-lg font-semibold text-slate-900">Security</h2>
          </div>

          <form className="space-y-4" onSubmit={handlePasswordSubmit}>
            <label className="space-y-1 text-sm block">
              <span className="text-slate-600 flex items-center gap-2"><Lock className="h-4 w-4" /> New Password</span>
              <input
                type="password"
                name="password"
                value={passwordData.password}
                onChange={onPasswordChange}
                className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
                placeholder="At least 6 characters"
              />
            </label>

            <label className="space-y-1 text-sm block">
              <span className="text-slate-600">Confirm Password</span>
              <input
                type="password"
                name="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={onPasswordChange}
                className="w-full rounded-lg border border-slate-400/60 bg-[#dfe7f2] px-3 py-2 outline-none transition focus:border-blue-500"
              />
            </label>

            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white transition hover:bg-slate-700 disabled:opacity-60"
            >
              <Shield className="h-4 w-4" />
              {saving ? 'Updating...' : 'Update Password'}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
}
