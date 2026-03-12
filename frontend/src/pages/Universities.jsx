import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Container } from '../components/ui/Container';
import {
  ArrowRight,
  Building2,
  FileText,
  GraduationCap,
  MapPin,
  Search,
  Sparkles,
} from 'lucide-react';
import { motion } from 'framer-motion';

const universities = [
  {
    id: 'aau',
    label: 'Addis Ababa University',
    acronym: 'AAU',
    city: 'Addis Ababa',
    focus: 'Engineering, Medicine, Business',
    resourceCount: 2140,
  },
  {
    id: 'astu',
    label: 'Adama Science & Tech University',
    acronym: 'ASTU',
    city: 'Adama',
    focus: 'Technology, Applied Science',
    resourceCount: 1480,
  },
  {
    id: 'hu',
    label: 'Hawassa University',
    acronym: 'HU',
    city: 'Hawassa',
    focus: 'Health, Agriculture, Social Science',
    resourceCount: 1260,
  },
  {
    id: 'bdu',
    label: 'Bahir Dar University',
    acronym: 'BDU',
    city: 'Bahir Dar',
    focus: 'Law, Education, Computing',
    resourceCount: 1170,
  },
  {
    id: 'mu',
    label: 'Mekelle University',
    acronym: 'MU',
    city: 'Mekelle',
    focus: 'Engineering, Earth Sciences',
    resourceCount: 980,
  },
  {
    id: 'ju',
    label: 'Jimma University',
    acronym: 'JU',
    city: 'Jimma',
    focus: 'Public Health, Agriculture',
    resourceCount: 1090,
  },
  {
    id: 'other',
    label: 'Other/General',
    acronym: 'Other',
    city: 'National',
    focus: 'Mixed universities and open resources',
    resourceCount: 1860,
  },
];

const colorThemes = {
  blue: {
    bg: 'bg-blue-600',
    lightBg: 'bg-blue-50',
    text: 'text-blue-600',
    iconColor: 'text-blue-200',
    lightText: 'text-blue-100',
    hex: 'EFF6FF',
    fontHex: '2563EB',
  },
  emerald: {
    bg: 'bg-emerald-600',
    lightBg: 'bg-emerald-50',
    text: 'text-emerald-600',
    iconColor: 'text-emerald-200',
    lightText: 'text-emerald-100',
    hex: 'ECFDF5',
    fontHex: '059669',
  },
  purple: {
    bg: 'bg-purple-600',
    lightBg: 'bg-purple-50',
    text: 'text-purple-600',
    iconColor: 'text-purple-200',
    lightText: 'text-purple-100',
    hex: 'FAF5FF',
    fontHex: '9333EA',
  },
  amber: {
    bg: 'bg-amber-500',
    lightBg: 'bg-amber-50',
    text: 'text-amber-600',
    iconColor: 'text-amber-200',
    lightText: 'text-amber-100',
    hex: 'FFFBEB',
    fontHex: 'D97706',
  },
  rose: {
    bg: 'bg-rose-500',
    lightBg: 'bg-rose-50',
    text: 'text-rose-600',
    iconColor: 'text-rose-200',
    lightText: 'text-rose-100',
    hex: 'FFF1F2',
    fontHex: 'E11D48',
  },
  indigo: {
    bg: 'bg-indigo-600',
    lightBg: 'bg-indigo-50',
    text: 'text-indigo-600',
    iconColor: 'text-indigo-200',
    lightText: 'text-indigo-100',
    hex: 'EEF2FF',
    fontHex: '4F46E5',
  }
};

const getThemeByIndex = (index) => {
  const themeKeys = Object.keys(colorThemes);
  return colorThemes[themeKeys[index % themeKeys.length]];
};

const featuredIds = ['aau', 'astu', 'hu'];

export function Universities() {
  const MotionDiv = motion.div;
  const [searchTerm, setSearchTerm] = useState('');
  const [filterMode, setFilterMode] = useState('all');

  const filteredUniversities = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    let result = universities.filter((uni) => {
      return (
        uni.label.toLowerCase().includes(query) ||
        uni.acronym.toLowerCase().includes(query) ||
        uni.city.toLowerCase().includes(query)
      );
    });

    if (filterMode === 'featured') {
      result = result.filter((uni) => featuredIds.includes(uni.id));
    }

    if (filterMode === 'a-m') {
      result = result.filter((uni) => uni.label[0].toLowerCase() <= 'm');
    }

    if (filterMode === 'n-z') {
      result = result.filter((uni) => uni.label[0].toLowerCase() >= 'n');
    }

    return result;
  }, [searchTerm, filterMode]);

  const totalResources = universities.reduce((sum, uni) => sum + uni.resourceCount, 0);

  return (
    <div className="relative min-h-screen overflow-hidden bg-[linear-gradient(155deg,#eaf1fa_0%,#e1eaf6_55%,#dce6f4_100%)] pt-12 pb-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_14%,rgba(59,130,246,0.18),transparent_32%),radial-gradient(circle_at_88%_20%,rgba(14,165,233,0.13),transparent_30%),radial-gradient(circle_at_52%_96%,rgba(99,102,241,0.12),transparent_40%)]" />
      <div className="absolute -left-16 top-20 h-64 w-64 rounded-full bg-blue-200/35 blur-3xl" />
      <div className="absolute right-8 top-10 h-56 w-56 rounded-full bg-cyan-200/30 blur-3xl" />

      <Container className="relative z-10">
        <MotionDiv
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-10 rounded-3xl border border-slate-200/80 bg-white/65 p-7 shadow-sm backdrop-blur-sm md:p-9"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 inline-flex items-center gap-2 rounded-full border border-blue-200/80 bg-blue-50/80 px-3 py-1 text-sm font-semibold text-blue-700">
                <Sparkles className="h-4 w-4" />
                University Resource Explorer
              </p>
              <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl md:text-5xl">Find Resources by University</h1>
              <p className="mt-4 text-lg leading-relaxed text-slate-600">
                Discover course notes, exams, and guides tailored to your campus. Search by name, city, or acronym and jump directly into curated resources.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-center">
                <p className="text-xl font-bold text-slate-900">{universities.length}</p>
                <p className="text-xs font-medium text-slate-500">Universities</p>
              </div>
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-center">
                <p className="text-xl font-bold text-slate-900">{totalResources.toLocaleString()}+</p>
                <p className="text-xs font-medium text-slate-500">Resources</p>
              </div>
              <div className="col-span-2 rounded-2xl border border-slate-200/80 bg-white/80 px-4 py-3 text-center md:col-span-1">
                <p className="text-xl font-bold text-slate-900">10k+</p>
                <p className="text-xs font-medium text-slate-500">Monthly Visits</p>
              </div>
            </div>
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="mb-8 rounded-2xl border border-slate-200/80 bg-white/65 p-4 shadow-sm backdrop-blur-sm"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative w-full lg:max-w-md">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search by university, city, or acronym"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full rounded-xl border border-slate-300/80 bg-white/90 py-2.5 pl-10 pr-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: 'all', label: 'All' },
                { key: 'featured', label: 'Featured' },
                { key: 'a-m', label: 'A-M' },
                { key: 'n-z', label: 'N-Z' },
              ].map((option) => (
                <button
                  key={option.key}
                  type="button"
                  onClick={() => setFilterMode(option.key)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                    filterMode === option.key
                      ? 'bg-blue-600 text-white shadow-sm'
                      : 'border border-slate-300/80 bg-white/90 text-slate-600 hover:border-blue-300 hover:text-blue-600'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </MotionDiv>

        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.14 }}
          className="mb-10"
        >
          <h2 className="mb-4 text-xl font-bold text-slate-900">Featured Universities</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {universities
              .filter((uni) => featuredIds.includes(uni.id))
              .map((uni, index) => {
                const theme = getThemeByIndex(index);
                return (
                  <Link
                    key={`featured-${uni.id}`}
                    to={`/browse?university=${uni.id}`}
                    className={`group rounded-2xl ${theme.bg} p-5 text-white shadow-md transition-transform hover:-translate-y-1`}
                  >
                    <p className="text-sm font-semibold text-white/80">{uni.acronym}</p>
                    <h3 className="mt-2 text-lg font-bold">{uni.label}</h3>
                    <p className="mt-2 text-sm text-white/85 line-clamp-2">{uni.focus}</p>
                    <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-white/20 px-3 py-1.5 text-sm font-semibold">
                      Explore resources <ArrowRight className="h-4 w-4" />
                    </div>
                  </Link>
                );
              })}
          </div>
        </MotionDiv>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-slate-900">All Universities</h2>
          <p className="text-sm font-medium text-slate-500">{filteredUniversities.length} results</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filteredUniversities.map((uni, index) => {
            const theme = getThemeByIndex(index);
            return (
              <MotionDiv
                key={uni.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: index * 0.05, ease: 'easeOut' }}
              >
                <Link
                  to={`/browse?university=${uni.id}`}
                  className="group block overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className={`relative overflow-hidden p-5 ${theme.bg}`}>
                    <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/20 blur-xl" />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-white/80">{uni.acronym}</p>
                        <p className="mt-1 text-lg font-bold text-white line-clamp-2">{uni.label}</p>
                      </div>
                      <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20">
                        <GraduationCap className="h-7 w-7 text-white" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 p-5">
                    <p className="text-sm text-slate-600">{uni.focus}</p>

                    <div className="grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                      <div className="flex min-w-0 items-center gap-2 rounded-lg bg-slate-100/80 px-2.5 py-2 text-slate-600">
                        <MapPin className="h-4 w-4" />
                        <span className="truncate">{uni.city}</span>
                      </div>
                      <div className="flex items-center gap-2 rounded-lg bg-slate-100/80 px-2.5 py-2 text-slate-600">
                        <FileText className="h-4 w-4" />
                        <span>{uni.resourceCount.toLocaleString()}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">
                        <Building2 className="h-4 w-4" /> University resources
                      </span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-700 transition group-hover:text-blue-700">
                        Open <ArrowRight className="h-4 w-4" />
                      </span>
                    </div>
                  </div>
                </Link>
              </MotionDiv>
            );
          })}
        </div>

        {filteredUniversities.length === 0 && (
          <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white/75 p-8 text-center backdrop-blur-sm">
            <p className="text-lg font-semibold text-slate-800">No universities matched your search.</p>
            <p className="mt-2 text-slate-500">Try a different university name, acronym, or city.</p>
          </div>
        )}
      </Container>
    </div>
  );
}

export default Universities;
