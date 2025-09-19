import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PharmacogenomicHeatmap = ({ className = "" }) => {
  const [selectedCell, setSelectedCell] = useState(null);
  const [viewMode, setViewMode] = useState('interactions'); // interactions, frequency, risk

  // Mock data for drug-gene interaction heatmap
  const drugs = [
    'Warfarin', 'Clopidogrel', 'Codeine', 'Tramadol', 'Simvastatin', 
    'Omeprazole', 'Sertraline', 'Abacavir', 'Azathioprine', 'Irinotecan',
    'Fluorouracil', 'Tacrolimus', 'Phenytoin', 'Metoprolol', 'Risperidone'
  ];

  const genes = [
    'CYP2D6', 'CYP2C19', 'CYP2C9', 'SLCO1B1', 'HLA-B*5701', 
    'TPMT', 'UGT1A1', 'DPYD', 'VKORC1', 'CYP3A5'
  ];

  // Generate heatmap data
  const generateHeatmapData = () => {
    const data = [];
    
    // Define known strong interactions
    const strongInteractions = {
      'Warfarin-CYP2C9': { intensity: 0.95, risk: 'high', frequency: 87.2 },
      'Warfarin-VKORC1': { intensity: 0.92, risk: 'high', frequency: 89.1 },
      'Clopidogrel-CYP2C19': { intensity: 0.89, risk: 'high', frequency: 76.3 },
      'Codeine-CYP2D6': { intensity: 0.94, risk: 'high', frequency: 82.7 },
      'Tramadol-CYP2D6': { intensity: 0.87, risk: 'moderate', frequency: 78.9 },
      'Simvastatin-SLCO1B1': { intensity: 0.83, risk: 'moderate', frequency: 71.4 },
      'Omeprazole-CYP2C19': { intensity: 0.91, risk: 'moderate', frequency: 85.6 },
      'Sertraline-CYP2D6': { intensity: 0.76, risk: 'moderate', frequency: 69.2 },
      'Abacavir-HLA-B*5701': { intensity: 0.98, risk: 'critical', frequency: 45.2 },
      'Azathioprine-TPMT': { intensity: 0.93, risk: 'high', frequency: 67.3 },
      'Irinotecan-UGT1A1': { intensity: 0.88, risk: 'high', frequency: 73.8 },
      'Fluorouracil-DPYD': { intensity: 0.96, risk: 'critical', frequency: 52.1 },
      'Tacrolimus-CYP3A5': { intensity: 0.85, risk: 'moderate', frequency: 64.7 },
      'Phenytoin-CYP2C9': { intensity: 0.79, risk: 'moderate', frequency: 71.9 },
      'Metoprolol-CYP2D6': { intensity: 0.81, risk: 'moderate', frequency: 74.5 },
      'Risperidone-CYP2D6': { intensity: 0.84, risk: 'moderate', frequency: 77.2 }
    };

    drugs?.forEach((drug, drugIndex) => {
      genes?.forEach((gene, geneIndex) => {
        const key = `${drug}-${gene}`;
        const interaction = strongInteractions?.[key];
        
        if (interaction) {
          data?.push({
            drug,
            gene,
            drugIndex,
            geneIndex,
            intensity: interaction?.intensity,
            risk: interaction?.risk,
            frequency: interaction?.frequency,
            hasInteraction: true
          });
        } else {
          // Generate weak or no interactions
          const randomIntensity = Math.random() * 0.3;
          data?.push({
            drug,
            gene,
            drugIndex,
            geneIndex,
            intensity: randomIntensity,
            risk: randomIntensity > 0.2 ? 'low' : 'none',
            frequency: randomIntensity * 100,
            hasInteraction: randomIntensity > 0.15
          });
        }
      });
    });

    return data;
  };

  const heatmapData = generateHeatmapData();

  const getIntensityColor = (intensity, risk) => {
    if (risk === 'critical') return `rgba(220, 38, 38, ${intensity})`;
    if (risk === 'high') return `rgba(245, 158, 11, ${intensity})`;
    if (risk === 'moderate') return `rgba(59, 130, 246, ${intensity})`;
    if (risk === 'low') return `rgba(16, 185, 129, ${intensity * 0.5})`;
    return `rgba(156, 163, 175, ${intensity * 0.3})`;
  };

  const getCellValue = (cell) => {
    switch (viewMode) {
      case 'interactions':
        return cell?.intensity;
      case 'frequency':
        return cell?.frequency / 100;
      case 'risk':
        const riskValues = { critical: 1, high: 0.8, moderate: 0.6, low: 0.3, none: 0 };
        return riskValues?.[cell?.risk] || 0;
      default:
        return cell?.intensity;
    }
  };

  const handleCellClick = (cell) => {
    setSelectedCell(selectedCell?.drug === cell?.drug && selectedCell?.gene === cell?.gene ? null : cell);
  };

  const getRiskBadgeColor = (risk) => {
    switch (risk) {
      case 'critical': return 'bg-error text-error-foreground';
      case 'high': return 'bg-warning text-warning-foreground';
      case 'moderate': return 'bg-primary text-primary-foreground';
      case 'low': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-text-secondary';
    }
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Icon name="Grid3X3" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Pharmacogenomic Interaction Heatmap
              </h3>
              <p className="text-xs text-text-secondary">
                Drug-gene interaction patterns with intensity-based visualization
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button
              variant={viewMode === 'interactions' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('interactions')}
            >
              Interactions
            </Button>
            <Button
              variant={viewMode === 'frequency' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('frequency')}
            >
              Frequency
            </Button>
            <Button
              variant={viewMode === 'risk' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setViewMode('risk')}
            >
              Risk Level
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span className="text-xs text-text-secondary">Intensity:</span>
            <div className="flex items-center space-x-2">
              <div className="w-4 h-4 bg-gray-200 rounded"></div>
              <span className="text-xs text-text-secondary">Low</span>
              <div className="w-4 h-4 bg-blue-400 rounded"></div>
              <span className="text-xs text-text-secondary">Moderate</span>
              <div className="w-4 h-4 bg-yellow-500 rounded"></div>
              <span className="text-xs text-text-secondary">High</span>
              <div className="w-4 h-4 bg-red-500 rounded"></div>
              <span className="text-xs text-text-secondary">Critical</span>
            </div>
          </div>
          <Button
            variant="outline"
            size="xs"
            iconName="Download"
            iconPosition="left"
          >
            Export Heatmap
          </Button>
        </div>
      </div>
      <div className="p-4">
        <div className="overflow-x-auto">
          <div className="inline-block min-w-full">
            {/* Gene Headers */}
            <div className="flex">
              <div className="w-24 h-8"></div> {/* Empty corner */}
              {genes?.map((gene) => (
                <div
                  key={gene}
                  className="w-16 h-8 flex items-center justify-center text-xs font-medium text-text-secondary transform -rotate-45 origin-center"
                  style={{ minWidth: '64px' }}
                >
                  {gene}
                </div>
              ))}
            </div>

            {/* Heatmap Grid */}
            {drugs?.map((drug, drugIndex) => (
              <div key={drug} className="flex">
                {/* Drug Label */}
                <div className="w-24 h-8 flex items-center justify-end pr-2 text-xs font-medium text-text-secondary">
                  {drug}
                </div>
                
                {/* Interaction Cells */}
                {genes?.map((gene, geneIndex) => {
                  const cell = heatmapData?.find(d => d?.drug === drug && d?.gene === gene);
                  const isSelected = selectedCell?.drug === drug && selectedCell?.gene === gene;
                  
                  return (
                    <div
                      key={`${drug}-${gene}`}
                      className={`w-16 h-8 border border-border cursor-pointer transition-all duration-150 hover:scale-110 hover:z-10 relative ${
                        isSelected ? 'ring-2 ring-primary scale-110 z-20' : ''
                      }`}
                      style={{
                        backgroundColor: getIntensityColor(getCellValue(cell), cell?.risk),
                        minWidth: '64px'
                      }}
                      onClick={() => handleCellClick(cell)}
                      title={`${drug} - ${gene}: ${(getCellValue(cell) * 100)?.toFixed(1)}%`}
                    >
                      {cell?.hasInteraction && getCellValue(cell) > 0.5 && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <Icon name="AlertTriangle" size={12} className="text-white" />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        {/* Selected Cell Details */}
        {selectedCell && (
          <div className="mt-4 p-4 bg-muted/30 rounded-lg border border-border">
            <div className="flex items-center justify-between mb-3">
              <h4 className="text-sm font-semibold text-text-primary">
                {selectedCell?.drug} - {selectedCell?.gene} Interaction
              </h4>
              <button
                onClick={() => setSelectedCell(null)}
                className="p-1 rounded-md hover:bg-muted transition-colors duration-150"
              >
                <Icon name="X" size={14} className="text-text-secondary" />
              </button>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <div className="text-xs text-text-secondary">Interaction Strength</div>
                <div className="text-lg font-semibold text-text-primary">
                  {(selectedCell?.intensity * 100)?.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-text-secondary">Population Frequency</div>
                <div className="text-lg font-semibold text-text-primary">
                  {selectedCell?.frequency?.toFixed(1)}%
                </div>
              </div>
              <div>
                <div className="text-xs text-text-secondary">Risk Level</div>
                <div className="mt-1">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRiskBadgeColor(selectedCell?.risk)}`}>
                    {selectedCell?.risk}
                  </span>
                </div>
              </div>
              <div>
                <div className="text-xs text-text-secondary">Clinical Action</div>
                <div className="text-sm text-text-primary">
                  {selectedCell?.risk === 'critical' ? 'Contraindicated' :
                   selectedCell?.risk === 'high' ? 'Dose adjustment' :
                   selectedCell?.risk === 'moderate'? 'Monitor closely' : 'Standard dosing'}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Summary Statistics */}
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {heatmapData?.filter(d => d?.hasInteraction)?.length}
              </div>
              <div className="text-xs text-text-secondary">Active Interactions</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {heatmapData?.filter(d => d?.risk === 'critical' || d?.risk === 'high')?.length}
              </div>
              <div className="text-xs text-text-secondary">High-Risk Pairs</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {drugs?.length}
              </div>
              <div className="text-xs text-text-secondary">Drugs Analyzed</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-text-primary">
                {genes?.length}
              </div>
              <div className="text-xs text-text-secondary">Genetic Markers</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PharmacogenomicHeatmap;