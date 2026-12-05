// Shared data + tax math for the /salary/[state]/[job] pages.
// wageIndex: approximate state wage level relative to the US average (1.00),
// based on the relative mean annual wage across all occupations.
export interface StateInfo { name: string; code: string; taxRate: number; wageIndex: number; neighbors: string[] }
export interface JobInfo { title: string; slug: string; avgBase: number; group: string }

export const TAX_YEAR = 2026;

export const states: StateInfo[] = [
  { name: 'Alabama', code: 'al', taxRate: 0.05, wageIndex: 0.86, neighbors: ['ms', 'tn', 'ga', 'fl'] },
  { name: 'Alaska', code: 'ak', taxRate: 0.0, wageIndex: 1.05, neighbors: ['wa', 'or'] },
  { name: 'Arizona', code: 'az', taxRate: 0.025, wageIndex: 0.97, neighbors: ['ca', 'nv', 'ut', 'nm'] },
  { name: 'Arkansas', code: 'ar', taxRate: 0.039, wageIndex: 0.82, neighbors: ['mo', 'tn', 'ms', 'la', 'tx', 'ok'] },
  { name: 'California', code: 'ca', taxRate: 0.093, wageIndex: 1.2, neighbors: ['or', 'nv', 'az'] },
  { name: 'Colorado', code: 'co', taxRate: 0.044, wageIndex: 1.1, neighbors: ['wy', 'ne', 'ks', 'ok', 'nm', 'ut'] },
  { name: 'Connecticut', code: 'ct', taxRate: 0.065, wageIndex: 1.12, neighbors: ['ny', 'ma', 'ri'] },
  { name: 'Delaware', code: 'de', taxRate: 0.066, wageIndex: 1.02, neighbors: ['md', 'pa', 'nj'] },
  { name: 'Florida', code: 'fl', taxRate: 0.0, wageIndex: 0.93, neighbors: ['ga', 'al'] },
  { name: 'Georgia', code: 'ga', taxRate: 0.0539, wageIndex: 0.95, neighbors: ['fl', 'al', 'tn', 'nc', 'sc'] },
  { name: 'Hawaii', code: 'hi', taxRate: 0.08, wageIndex: 1.03, neighbors: ['ca'] },
  { name: 'Idaho', code: 'id', taxRate: 0.053, wageIndex: 0.88, neighbors: ['wa', 'or', 'nv', 'ut', 'wy', 'mt'] },
  { name: 'Illinois', code: 'il', taxRate: 0.0495, wageIndex: 1.05, neighbors: ['wi', 'ia', 'mo', 'ky', 'in'] },
  { name: 'Indiana', code: 'in', taxRate: 0.03, wageIndex: 0.89, neighbors: ['il', 'mi', 'oh', 'ky'] },
  { name: 'Iowa', code: 'ia', taxRate: 0.038, wageIndex: 0.9, neighbors: ['mn', 'wi', 'il', 'mo', 'ne', 'sd'] },
  { name: 'Kansas', code: 'ks', taxRate: 0.057, wageIndex: 0.89, neighbors: ['ne', 'mo', 'ok', 'co'] },
  { name: 'Kentucky', code: 'ky', taxRate: 0.04, wageIndex: 0.87, neighbors: ['in', 'oh', 'wv', 'va', 'tn', 'mo', 'il'] },
  { name: 'Louisiana', code: 'la', taxRate: 0.03, wageIndex: 0.86, neighbors: ['tx', 'ar', 'ms'] },
  { name: 'Maine', code: 'me', taxRate: 0.075, wageIndex: 0.94, neighbors: ['nh'] },
  { name: 'Maryland', code: 'md', taxRate: 0.0575, wageIndex: 1.11, neighbors: ['va', 'wv', 'pa', 'de'] },
  { name: 'Massachusetts', code: 'ma', taxRate: 0.05, wageIndex: 1.22, neighbors: ['ri', 'ct', 'ny', 'vt', 'nh'] },
  { name: 'Michigan', code: 'mi', taxRate: 0.0425, wageIndex: 0.95, neighbors: ['oh', 'in', 'wi'] },
  { name: 'Minnesota', code: 'mn', taxRate: 0.0785, wageIndex: 1.04, neighbors: ['wi', 'ia', 'sd', 'nd'] },
  { name: 'Mississippi', code: 'ms', taxRate: 0.044, wageIndex: 0.78, neighbors: ['la', 'ar', 'tn', 'al'] },
  { name: 'Missouri', code: 'mo', taxRate: 0.047, wageIndex: 0.9, neighbors: ['ia', 'il', 'ky', 'tn', 'ar', 'ok', 'ks', 'ne'] },
  { name: 'Montana', code: 'mt', taxRate: 0.059, wageIndex: 0.88, neighbors: ['id', 'wy', 'sd', 'nd'] },
  { name: 'Nebraska', code: 'ne', taxRate: 0.052, wageIndex: 0.91, neighbors: ['sd', 'ia', 'mo', 'ks', 'co', 'wy'] },
  { name: 'Nevada', code: 'nv', taxRate: 0.0, wageIndex: 0.95, neighbors: ['ca', 'or', 'id', 'ut', 'az'] },
  { name: 'New Hampshire', code: 'nh', taxRate: 0.0, wageIndex: 1.03, neighbors: ['me', 'ma', 'vt'] },
  { name: 'New Jersey', code: 'nj', taxRate: 0.0637, wageIndex: 1.14, neighbors: ['ny', 'pa', 'de'] },
  { name: 'New Mexico', code: 'nm', taxRate: 0.049, wageIndex: 0.89, neighbors: ['az', 'ut', 'co', 'ok', 'tx'] },
  { name: 'New York', code: 'ny', taxRate: 0.0685, wageIndex: 1.18, neighbors: ['nj', 'pa', 'ct', 'ma', 'vt'] },
  { name: 'North Carolina', code: 'nc', taxRate: 0.0425, wageIndex: 0.93, neighbors: ['va', 'tn', 'ga', 'sc'] },
  { name: 'North Dakota', code: 'nd', taxRate: 0.025, wageIndex: 0.95, neighbors: ['mn', 'sd', 'mt'] },
  { name: 'Ohio', code: 'oh', taxRate: 0.035, wageIndex: 0.92, neighbors: ['pa', 'wv', 'ky', 'in', 'mi'] },
  { name: 'Oklahoma', code: 'ok', taxRate: 0.0475, wageIndex: 0.85, neighbors: ['ks', 'mo', 'ar', 'tx', 'nm', 'co'] },
  { name: 'Oregon', code: 'or', taxRate: 0.0875, wageIndex: 1.04, neighbors: ['wa', 'id', 'nv', 'ca'] },
  { name: 'Pennsylvania', code: 'pa', taxRate: 0.0307, wageIndex: 0.97, neighbors: ['ny', 'nj', 'de', 'md', 'wv', 'oh'] },
  { name: 'Rhode Island', code: 'ri', taxRate: 0.0599, wageIndex: 1.03, neighbors: ['ma', 'ct'] },
  { name: 'South Carolina', code: 'sc', taxRate: 0.062, wageIndex: 0.87, neighbors: ['nc', 'ga'] },
  { name: 'South Dakota', code: 'sd', taxRate: 0.0, wageIndex: 0.84, neighbors: ['nd', 'mn', 'ia', 'ne', 'wy', 'mt'] },
  { name: 'Tennessee', code: 'tn', taxRate: 0.0, wageIndex: 0.9, neighbors: ['ky', 'va', 'nc', 'ga', 'al', 'ms', 'ar', 'mo'] },
  { name: 'Texas', code: 'tx', taxRate: 0.0, wageIndex: 0.97, neighbors: ['nm', 'ok', 'ar', 'la'] },
  { name: 'Utah', code: 'ut', taxRate: 0.0455, wageIndex: 0.95, neighbors: ['id', 'wy', 'co', 'nm', 'az', 'nv'] },
  { name: 'Vermont', code: 'vt', taxRate: 0.0875, wageIndex: 0.97, neighbors: ['nh', 'ma', 'ny'] },
  { name: 'Virginia', code: 'va', taxRate: 0.0575, wageIndex: 1.04, neighbors: ['md', 'wv', 'ky', 'tn', 'nc'] },
  { name: 'Washington', code: 'wa', taxRate: 0.0, wageIndex: 1.18, neighbors: ['id', 'or'] },
  { name: 'West Virginia', code: 'wv', taxRate: 0.0482, wageIndex: 0.83, neighbors: ['oh', 'pa', 'md', 'va', 'ky'] },
  { name: 'Wisconsin', code: 'wi', taxRate: 0.053, wageIndex: 0.93, neighbors: ['mi', 'mn', 'ia', 'il'] },
  { name: 'Wyoming', code: 'wy', taxRate: 0.0, wageIndex: 0.92, neighbors: ['mt', 'sd', 'ne', 'co', 'ut', 'id'] },
];

export const jobs: JobInfo[] = [
  { title: 'Software Engineer', slug: 'software-engineer', avgBase: 125000, group: 'tech' },
  { title: 'Registered Nurse', slug: 'registered-nurse', avgBase: 88000, group: 'health' },
  { title: 'Project Manager', slug: 'project-manager', avgBase: 95000, group: 'business' },
  { title: 'Data Analyst', slug: 'data-analyst', avgBase: 82000, group: 'tech' },
  { title: 'Accountant', slug: 'accountant', avgBase: 76000, group: 'finance' },
  { title: 'Marketing Manager', slug: 'marketing-manager', avgBase: 105000, group: 'business' },
  { title: 'Product Manager', slug: 'product-manager', avgBase: 135000, group: 'tech' },
  { title: 'Graphic Designer', slug: 'graphic-designer', avgBase: 65000, group: 'creative' },
  { title: 'UX Designer', slug: 'ux-designer', avgBase: 110000, group: 'creative' },
  { title: 'DevOps Engineer', slug: 'devops-engineer', avgBase: 130000, group: 'tech' },
  { title: 'Data Scientist', slug: 'data-scientist', avgBase: 140000, group: 'tech' },
  { title: 'Sales Manager', slug: 'sales-manager', avgBase: 98000, group: 'business' },
  { title: 'HR Manager', slug: 'hr-manager', avgBase: 85000, group: 'business' },
  { title: 'Financial Analyst', slug: 'financial-analyst', avgBase: 90000, group: 'finance' },
  { title: 'Business Analyst', slug: 'business-analyst', avgBase: 88000, group: 'business' },
  { title: 'Mechanical Engineer', slug: 'mechanical-engineer', avgBase: 95000, group: 'engineering' },
  { title: 'Electrical Engineer', slug: 'electrical-engineer', avgBase: 100000, group: 'engineering' },
  { title: 'Civil Engineer', slug: 'civil-engineer', avgBase: 88000, group: 'engineering' },
  { title: 'Physician Assistant', slug: 'physician-assistant', avgBase: 118000, group: 'health' },
  { title: 'Physical Therapist', slug: 'physical-therapist', avgBase: 95000, group: 'health' },
  { title: 'Teacher', slug: 'teacher', avgBase: 58000, group: 'public' },
  { title: 'Lawyer', slug: 'lawyer', avgBase: 145000, group: 'finance' },
  { title: 'Pharmacist', slug: 'pharmacist', avgBase: 128000, group: 'health' },
  { title: 'Social Worker', slug: 'social-worker', avgBase: 55000, group: 'public' },
  { title: 'Operations Manager', slug: 'operations-manager', avgBase: 100000, group: 'business' },
  { title: 'Supply Chain Manager', slug: 'supply-chain-manager', avgBase: 98000, group: 'business' },
  { title: 'Cybersecurity Analyst', slug: 'cybersecurity-analyst', avgBase: 112000, group: 'tech' },
  { title: 'Cloud Architect', slug: 'cloud-architect', avgBase: 155000, group: 'tech' },
  { title: 'Dental Hygienist', slug: 'dental-hygienist', avgBase: 78000, group: 'health' },
  { title: 'Real Estate Agent', slug: 'real-estate-agent', avgBase: 72000, group: 'business' },
];

// 2026 federal, single filer
const STD_DEDUCTION = 16100;
const BRACKETS: [number, number][] = [[12400, 0.10], [50400, 0.12], [105700, 0.22], [201775, 0.24], [256225, 0.32], [640600, 0.35], [Infinity, 0.37]];
const SS_WAGE_BASE = 184500;

export function federalTax(gross: number) {
  const taxable = Math.max(0, gross - STD_DEDUCTION);
  let tax = 0, prev = 0, marginal = 0.10;
  for (const [lim, rate] of BRACKETS) {
    if (taxable <= prev) break;
    tax += (Math.min(taxable, lim) - prev) * rate;
    marginal = rate;
    prev = lim;
  }
  return { tax: Math.round(tax), marginal };
}

export function breakdown(gross: number, st: StateInfo) {
  const fed = federalTax(gross);
  // Approximation: state rate applied to wages above the federal standard deduction.
  const stateTax = Math.round(Math.max(0, gross - STD_DEDUCTION) * st.taxRate);
  const fica = Math.round(Math.min(gross, SS_WAGE_BASE) * 0.062 + gross * 0.0145 + Math.max(0, gross - 200000) * 0.009);
  const net = gross - fed.tax - stateTax - fica;
  return { gross, fedTax: fed.tax, marginal: fed.marginal, stateTax, fica, net, effective: (gross - net) / gross };
}

export function salaryFor(job: JobInfo, st: StateInfo) {
  return Math.round((job.avgBase * st.wageIndex) / 500) * 500;
}
