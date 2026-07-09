import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Cell, PieChart, Pie, Legend,
} from 'recharts';
import { LaunchRecord } from '../types/launch';
import { countBy, toChartData } from '../utils/launchUtils';

interface ChartsProps { records: LaunchRecord[] }

// IBM Carbon data viz palette (IBM Data Visualization v2)
const C_BLUE   = '#0f62fe';
const C_PURPLE = '#8a3ffc';
const C_TEAL   = '#007d79';
const C_ORANGE = '#ff832b';

const TIER_COLORS: Record<string, string> = {
  'Tier 1': '#161616',
  'Tier 2': '#525252',
  'Tier 3': '#a8a8a8',
};
const PIE_COLORS = [C_BLUE, C_PURPLE, '#f1c21b', '#8d8d8d'];

const chartStyle = {
  backgroundColor: '#ffffff',
  border: '1px solid #e0e0e0',
  padding: '20px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '11px',
  fontWeight: 600,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
  color: '#8d8d8d',
  marginBottom: '16px',
};

const tooltipStyle = {
  contentStyle: {
    backgroundColor: '#161616',
    border: 'none',
    borderRadius: 0,
    padding: '8px 12px',
    fontSize: '12px',
    color: '#ffffff',
    fontFamily: "'IBM Plex Sans', Arial, sans-serif",
  },
  labelStyle: { color: '#c6c6c6', fontSize: '11px' },
  cursor: { fill: '#f4f4f4' },
};

function truncateLabel(str: string, max = 22): string {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

export default function Charts({ records }: ChartsProps) {
  const quarterData   = toChartData(countBy(records, 'targetQuarter'));
  const nfiNpiData    = toChartData(countBy(records, 'nfiOrNpi'));
  const tierData      = toChartData(countBy(records, 'tier'));
  const portfolioData = toChartData(countBy(records, 'portfolio'));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-px" style={{ backgroundColor: '#e0e0e0' }}>

      {/* Launches by Quarter */}
      <div style={chartStyle}>
        <p style={titleStyle}>Launches by Quarter</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={quarterData} margin={{ top: 4, right: 12, left: -12, bottom: 28 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} angle={-30} textAnchor="end" interval={0} axisLine={{ stroke: '#e0e0e0' }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} allowDecimals={false} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="value" name="Launches" fill={C_BLUE} radius={0} maxBarSize={48} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* NFI vs NPI Donut */}
      <div style={chartStyle}>
        <p style={titleStyle}>NFI vs NPI Breakdown</p>
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie data={nfiNpiData} cx="50%" cy="50%" innerRadius={58} outerRadius={88} paddingAngle={1} dataKey="value" nameKey="name" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
              {nfiNpiData.map((_, i) => (
                <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Legend iconType="square" iconSize={10} wrapperStyle={{ fontSize: '12px', fontFamily: "'IBM Plex Sans', Arial, sans-serif", color: '#525252' }} />
            <Tooltip {...tooltipStyle} cursor={false} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Launches by Tier */}
      <div style={chartStyle}>
        <p style={titleStyle}>Launches by Tier</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={tierData} margin={{ top: 4, right: 12, left: -12, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" vertical={false} />
            <XAxis dataKey="name" tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} axisLine={{ stroke: '#e0e0e0' }} tickLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} allowDecimals={false} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} />
            <Bar dataKey="value" name="Launches" radius={0} maxBarSize={64}>
              {tierData.map((entry, i) => (
                <Cell key={i} fill={TIER_COLORS[entry.name] ?? C_TEAL} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Launches by Portfolio */}
      <div style={chartStyle}>
        <p style={titleStyle}>Launches by Portfolio</p>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={portfolioData} layout="vertical" margin={{ top: 4, right: 24, left: 8, bottom: 4 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} allowDecimals={false} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: '#525252', fontFamily: "'IBM Plex Sans', Arial, sans-serif" }} width={138} tickFormatter={v => truncateLabel(v, 20)} axisLine={false} tickLine={false} />
            <Tooltip {...tooltipStyle} cursor={{ fill: '#f4f4f4' }} />
            <Bar dataKey="value" name="Launches" fill={C_ORANGE} radius={0} maxBarSize={18} />
          </BarChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
}
