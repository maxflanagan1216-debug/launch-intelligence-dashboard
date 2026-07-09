import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';
import { LaunchRecord } from '../types/launch';
import { countBy, toChartData } from '../utils/launchUtils';
import ChartCard from './ChartCard';

interface ChartsProps {
  records: LaunchRecord[];
}

const BAR_COLOR = '#3b82d4';
const TIER_COLORS: Record<string, string> = {
  'Tier 1': '#1e3a5f',
  'Tier 2': '#3b82d4',
  'Tier 3': '#93c5fd',
};
const PIE_COLORS = ['#3b82d4', '#7c5cd8', '#f59e0b', '#6b7280'];

function truncateLabel(str: string, max = 22): string {
  return str.length > max ? str.slice(0, max) + '…' : str;
}

export default function Charts({ records }: ChartsProps) {
  const quarterData  = toChartData(countBy(records, 'targetQuarter'));
  const nfiNpiData   = toChartData(countBy(records, 'nfiOrNpi'));
  const tierData     = toChartData(countBy(records, 'tier'));
  const portfolioData = toChartData(countBy(records, 'portfolio'));

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

      {/* Launches by Quarter */}
      <ChartCard title="Launches by Quarter">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={quarterData} margin={{ top: 4, right: 12, left: -10, bottom: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis
              dataKey="name"
              tick={{ fontSize: 11 }}
              angle={-30}
              textAnchor="end"
              interval={0}
            />
            <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
              cursor={{ fill: '#f0f4ff' }}
            />
            <Bar dataKey="value" name="Launches" fill={BAR_COLOR} radius={[3, 3, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* NFI vs NPI Donut */}
      <ChartCard title="NFI vs NPI Breakdown">
        <ResponsiveContainer width="100%" height={220}>
          <PieChart>
            <Pie
              data={nfiNpiData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={2}
              dataKey="value"
              nameKey="name"
              label={({ name, value }) => `${name}: ${value}`}
              labelLine={false}
            >
              {nfiNpiData.map((_, index) => (
                <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
              ))}
            </Pie>
            <Legend iconType="circle" iconSize={9} wrapperStyle={{ fontSize: 12 }} />
            <Tooltip contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }} />
          </PieChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Launches by Tier */}
      <ChartCard title="Launches by Tier">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={tierData} margin={{ top: 4, right: 12, left: -10, bottom: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} allowDecimals={false} />
            <Tooltip
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
              cursor={{ fill: '#f0f4ff' }}
            />
            <Bar dataKey="value" name="Launches" radius={[3, 3, 0, 0]}>
              {tierData.map((entry, i) => (
                <Cell key={i} fill={TIER_COLORS[entry.name] ?? '#93c5fd'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Launches by Portfolio — horizontal */}
      <ChartCard title="Launches by Portfolio">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart
            data={portfolioData}
            layout="vertical"
            margin={{ top: 4, right: 20, left: 8, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11 }} allowDecimals={false} />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fontSize: 11 }}
              width={130}
              tickFormatter={(v) => truncateLabel(v, 20)}
            />
            <Tooltip
              contentStyle={{ fontSize: 12, border: '1px solid #e5e7eb' }}
              cursor={{ fill: '#f0f4ff' }}
            />
            <Bar dataKey="value" name="Launches" fill={BAR_COLOR} radius={[0, 3, 3, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>
    </div>
  );
}
