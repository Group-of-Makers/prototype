import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const DrugCategoryFilters = ({ selectedCategories, onCategoriesChange, className = "" }) => {
  const [activeView, setActiveView] = useState('categories');

  const drugCategories = [
    { 
      id: 'cardiovascular', 
      name: 'Cardiovascular', 
      count: 156, 
      color: 'bg-red-100 text-red-700',
      icon: 'Heart',
      drugs: ['Warfarin', 'Clopidogrel', 'Atorvastatin', 'Metoprolol']
    },
    { 
      id: 'psychiatric', 
      name: 'Psychiatric', 
      count: 89, 
      color: 'bg-purple-100 text-purple-700',
      icon: 'Brain',
      drugs: ['Sertraline', 'Risperidone', 'Amitriptyline', 'Fluoxetine']
    },
    { 
      id: 'oncology', 
      name: 'Oncology', 
      count: 134, 
      color: 'bg-orange-100 text-orange-700',
      icon: 'Zap',
      drugs: ['Irinotecan', 'Fluorouracil', 'Tamoxifen', 'Mercaptopurine']
    },
    { 
      id: 'immunosuppressants', 
      name: 'Immunosuppressants', 
      count: 45, 
      color: 'bg-blue-100 text-blue-700',
      icon: 'Shield',
      drugs: ['Tacrolimus', 'Azathioprine', 'Mycophenolate', 'Sirolimus']
    },
    { 
      id: 'analgesics', 
      name: 'Analgesics', 
      count: 67, 
      color: 'bg-green-100 text-green-700',
      icon: 'Pill',
      drugs: ['Codeine', 'Tramadol', 'Morphine', 'Oxycodone']
    },
    { 
      id: 'antivirals', 
      name: 'Antivirals', 
      count: 23, 
      color: 'bg-yellow-100 text-yellow-700',
      icon: 'Bug',
      drugs: ['Abacavir', 'Efavirenz', 'Ribavirin', 'Sofosbuvir']
    }
  ];

  const riskLevels = [
    { id: 'high', name: 'High Risk', count: 89, color: 'bg-error text-error-foreground' },
    { id: 'moderate', name: 'Moderate Risk', count: 156, color: 'bg-warning text-warning-foreground' },
    { id: 'low', name: 'Low Risk', count: 267, color: 'bg-success text-success-foreground' }
  ];

  const handleCategoryToggle = (categoryId) => {
    const newCategories = selectedCategories?.includes(categoryId)
      ? selectedCategories?.filter(c => c !== categoryId)
      : [...selectedCategories, categoryId];
    onCategoriesChange(newCategories);
  };

  const getTotalDrugs = () => {
    return drugCategories?.filter(cat => selectedCategories?.includes(cat?.id))?.reduce((sum, cat) => sum + cat?.count, 0);
  };

  return (
    <div className={`bg-surface border border-border rounded-lg ${className}`}>
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <Icon name="Pill" size={20} className="text-primary" />
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Drug Categories</h3>
              <p className="text-xs text-text-secondary">
                {getTotalDrugs()} drugs in {selectedCategories?.length} categories
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <Button
              variant={activeView === 'categories' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setActiveView('categories')}
            >
              Categories
            </Button>
            <Button
              variant={activeView === 'risk' ? 'default' : 'ghost'}
              size="xs"
              onClick={() => setActiveView('risk')}
            >
              Risk Levels
            </Button>
          </div>
        </div>
      </div>
      <div className="p-4">
        {activeView === 'categories' ? (
          <div className="space-y-3">
            {drugCategories?.map((category) => (
              <div
                key={category?.id}
                className={`p-3 rounded-lg border cursor-pointer transition-all duration-150 ${
                  selectedCategories?.includes(category?.id)
                    ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
                }`}
                onClick={() => handleCategoryToggle(category?.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-md ${category?.color}`}>
                      <Icon name={category?.icon} size={16} />
                    </div>
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium text-text-primary">
                          {category?.name}
                        </span>
                        {selectedCategories?.includes(category?.id) && (
                          <Icon name="Check" size={14} className="text-primary" />
                        )}
                      </div>
                      <p className="text-xs text-text-secondary">
                        {category?.count} drugs analyzed
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-text-secondary">
                      Key drugs: {category?.drugs?.slice(0, 2)?.join(', ')}
                      {category?.drugs?.length > 2 && ` +${category?.drugs?.length - 2}`}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {riskLevels?.map((level) => (
              <div
                key={level?.id}
                className="p-3 rounded-lg border border-border hover:border-primary/50 cursor-pointer transition-all duration-150"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className={`px-3 py-1 rounded-full text-xs font-medium ${level?.color}`}>
                      {level?.name}
                    </div>
                    <span className="text-sm text-text-primary">{level?.count} interactions</span>
                  </div>
                  <Icon name="ChevronRight" size={16} className="text-text-secondary" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DrugCategoryFilters;