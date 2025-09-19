import React, { useState } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GeneticOutcomeScatterPlot = ({ className = "" }) => {
  const [selectedGene, setSelectedGene] = useState('CYP2D6');
  const [viewMode, setViewMode] = useState('efficacy'); // efficacy, safety, both

  // Mock data for genetic marker vs treatment outcome correlation
  const generateScatterData = (gene, mode) => {
    const baseData = [
      { gene: 'CYP2D6', variant: '*1/*1', efficacy: 85, safety: 92, patients: 234, ancestry: 'European' },
      { gene: 'CYP2D6', variant: '*1/*4', efficacy: 72, safety: 88, patients: 156, ancestry: 'European' },
      { gene: 'CYP2D6', variant: '*4/*4', efficacy: 45, safety: 78, patients: 89, ancestry: 'European' },
      { gene: 'CYP2D6', variant: '*1/*10', efficacy: 68, safety: 85, patients: 67, ancestry: 'Asian' },
      { gene: 'CYP2D6', variant: '*10/*10', efficacy: 52, safety: 82, patients: 45, ancestry: 'Asian' },
      { gene: 'CYP2C19', variant: '*1/*1', efficacy: 88, safety: 94, patients: 298, ancestry: 'European' },
      { gene: 'CYP2C19', variant: '*1/*2', efficacy: 76, safety: 89, patients: 187, ancestry: 'European' },
      { gene: 'CYP2C19', variant: '*2/*2', efficacy: 58, safety: 84, patients: 123, ancestry: 'European' },
      { gene: 'CYP2C19', variant: '*1/*17', efficacy: 92, safety: 87, patients: 89, ancestry: 'African' },
      { gene: 'CYP2C9', variant: '*1/*1', efficacy: 89, safety: 95, patients: 345, ancestry: 'European' },
      { gene: 'CYP2C9', variant: '*1/*2', efficacy: 78, safety: 91, patients: 167, ancestry: 'European' },
      { gene: 'CYP2C9', variant: '*1/*3', efficacy: 71, safety: 88, patients: 134, ancestry: 'European' },
      { gene: 'CYP2C9', variant: '*2/*3', efficacy: 62, safety: 85, patients: 78, ancestry: 'European' }
    ];

    return baseData?.filter(item => item?.gene === gene)?.map(item => ({
        ...item,
        x: mode === 'efficacy' ? item?.efficacy : mode === 'safety' ? item?.safety : item?.efficacy,
        y: mode === 'efficacy' ? item?.patients : mode === 'safety' ? item?.patients : item?.safety,
        size: Math.sqrt(item?.patients) * 2
      }));
  };

  const scatterData = generateScatterData(selectedGene, viewMode);

  const genes = [
    { value: 'CYP2D6', label: 'CYP2D6', description: 'Drug metabolism enzyme' },
    { value: 'CYP2C19', label: 'CYP2C19', description: 'Proton pump inhibitor metabolism' },
    { value: 'CYP2C9', label: 'CYP2C9', description: 'Warfarin metabolism' }
  ];

  const ancestryColors = {
    'European': '#3B82F6',
    'Asian': '#10B981',
    'African': '#F59E0B',
    'Hispanic': '#EF4444',
    'Mixed': '#8B5CF6'
  };

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload?.length) {
      const data = payload?.[0]?.payload;
      return (
        <div className="bg-surface border border-border rounded-lg p-3 shadow-lg">
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              <div 
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: ancestryColors?.[data?.ancestry] }}
              ></div>
              <span className="text-sm font-semibold text-text-primary">
                {data?.variant}
              </span>
            </div>
            <div className="text-xs text-text-secondary space-y-1">
              <div>Efficacy: {data?.efficacy}%</div>
              <div>Safety Score: {data?.safety}%</div>
              <div>Patients: {data?.patients}</div>
              <div>Ancestry: {data?.ancestry}</div>
            </div>
          </div>
        </div>
      );
    }
    return null;
  };

  const getAxisLabel = () => {
    switch (viewMode) {
      case 'efficacy':
        return 'Treatment Efficacy (%)';
      case 'safety':
        return 'Safety Score (%)';
      case 'both':
        return 'Treatment Efficacy (%)';
      default:
        return 'Metric Value';
    }
  };

  const getYAxisLabel = () => {
    return viewMode === 'both' ? 'Safety Score (%)' : 'Patient Count';
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="Scatter3D" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Genetic Marker vs Treatment Outcomes
              </h3>
              <p className="text-xs text-text-secondary">
                Correlation analysis for {selectedGene} variants
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'efficacy' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('efficacy')}
            >
              Efficacy
            </Button>
            <Button
              variant={viewMode === 'safety' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('safety')}
            >
              Safety
            </Button>
            <Button
              variant={viewMode === 'both' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('both')}
            >
              Both
            </Button>
          </div>
        </div>

        {/* Gene Selector */}
        <div className="flex items-center space-x-2">
          {genes?.map((gene) => (
            <button
              key={gene?.value}
              onClick={() => setSelectedGene(gene?.value)}
              className={`px-3 py-2 rounded-md text-xs font-medium transition-colors duration-150 ${
                selectedGene === gene?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-text-secondary hover:text-text-primary'
              }`}
            >
              {gene?.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-4">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 60, left: 60 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis 
                type="number" 
                dataKey="x"
                name={getAxisLabel()}
                domain={['dataMin - 5', 'dataMax + 5']}
                tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                label={{ 
                  value: getAxisLabel(), 
                  position: 'insideBottom', 
                  offset: -10,
                  style: { textAnchor: 'middle', fontSize: '12px', fill: 'var(--color-text-secondary)' }
                }}
              />
              <YAxis 
                type="number" 
                dataKey="y"
                name={getYAxisLabel()}
                domain={['dataMin - 10', 'dataMax + 10']}
                tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }}
                label={{ 
                  value: getYAxisLabel(), 
                  angle: -90, 
                  position: 'insideLeft',
                  style: { textAnchor: 'middle', fontSize: '12px', fill: 'var(--color-text-secondary)' }
                }}
              />
              <Tooltip content={<CustomTooltip />} />
              
              {Object.keys(ancestryColors)?.map((ancestry) => (
                <Scatter
                  key={ancestry}
                  name={ancestry}
                  data={scatterData?.filter(d => d?.ancestry === ancestry)}
                  fill={ancestryColors?.[ancestry]}
                />
              ))}
              
              <Legend 
                verticalAlign="top" 
                height={36}
                iconType="circle"
                wrapperStyle={{ fontSize: '12px' }}
              />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Summary Statistics */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {scatterData?.length}
              </div>
              <div className="text-xs text-text-secondary">Variants</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {scatterData?.reduce((sum, d) => sum + d?.patients, 0)?.toLocaleString()}
              </div>
              <div className="text-xs text-text-secondary">Total Patients</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {Math.round(scatterData?.reduce((sum, d) => sum + d?.efficacy, 0) / scatterData?.length)}%
              </div>
              <div className="text-xs text-text-secondary">Avg Efficacy</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {Math.round(scatterData?.reduce((sum, d) => sum + d?.safety, 0) / scatterData?.length)}%
              </div>
              <div className="text-xs text-text-secondary">Avg Safety</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeneticOutcomeScatterPlot;