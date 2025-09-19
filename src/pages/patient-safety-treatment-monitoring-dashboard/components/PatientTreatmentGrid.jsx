import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const PatientTreatmentGrid = ({ patients = [] }) => {
  const [sortField, setSortField] = useState('lastUpdate');
  const [sortDirection, setSortDirection] = useState('desc');
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const statusOptions = [
    { value: 'all', label: 'All Statuses' },
    { value: 'active', label: 'Active Treatment' },
    { value: 'monitoring', label: 'Under Monitoring' },
    { value: 'completed', label: 'Completed' },
    { value: 'alert', label: 'Safety Alert' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
        return 'bg-success/10 text-success border-success/20';
      case 'monitoring':
        return 'bg-warning/10 text-warning border-warning/20';
      case 'completed':
        return 'bg-accent/10 text-accent border-accent/20';
      case 'alert':
        return 'bg-error/10 text-error border-error/20';
      default:
        return 'bg-muted text-text-secondary border-border';
    }
  };

  const getRiskLevelColor = (level) => {
    switch (level) {
      case 'high':
        return 'text-error';
      case 'medium':
        return 'text-warning';
      case 'low':
        return 'text-success';
      default:
        return 'text-text-secondary';
    }
  };

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('asc');
    }
  };

  const filteredAndSortedPatients = patients?.filter(patient => {
      const matchesStatus = filterStatus === 'all' || patient?.status === filterStatus;
      const matchesSearch = patient?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
                           patient?.patientId?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      return matchesStatus && matchesSearch;
    })?.sort((a, b) => {
      const aValue = a?.[sortField];
      const bValue = b?.[sortField];
      const direction = sortDirection === 'asc' ? 1 : -1;
      
      if (sortField === 'lastUpdate') {
        return direction * (new Date(aValue) - new Date(bValue));
      }
      
      return direction * (aValue > bValue ? 1 : -1);
    });

  const handlePatientClick = (patientId) => {
    console.log(`Navigate to patient profile: ${patientId}`);
    // Handle navigation to patient detail view
  };

  const handleGeneticProfileClick = (patientId) => {
    console.log(`View genetic profile for: ${patientId}`);
    // Handle genetic profile modal or navigation
  };

  return (
    <div className="bg-surface border border-border rounded-lg">
      <div className="p-4 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
          <h3 className="text-lg font-semibold text-text-primary">Patient Treatment Status</h3>
          
          <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-3">
            <div className="relative">
              <Icon name="Search" size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e?.target?.value)}
                className="pl-10 pr-4 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary w-full sm:w-48"
              />
            </div>
            
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e?.target?.value)}
              className="px-3 py-2 bg-surface border border-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            >
              {statusOptions?.map(option => (
                <option key={option?.value} value={option?.value}>
                  {option?.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('name')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Patient</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('status')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Status</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('currentDrug')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Current Drug</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('riskLevel')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Risk Level</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left">
                <button
                  onClick={() => handleSort('lastUpdate')}
                  className="flex items-center space-x-1 text-sm font-medium text-text-secondary hover:text-text-primary"
                >
                  <span>Last Update</span>
                  <Icon name="ArrowUpDown" size={14} />
                </button>
              </th>
              <th className="px-4 py-3 text-left text-sm font-medium text-text-secondary">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {filteredAndSortedPatients?.map((patient) => (
              <tr
                key={patient?.id}
                className="hover:bg-muted/50 transition-colors cursor-pointer"
                onClick={() => handlePatientClick(patient?.patientId)}
              >
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                      <Icon name="User" size={16} className="text-primary" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{patient?.name}</p>
                      <p className="text-xs text-text-secondary">{patient?.patientId}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(patient?.status)}`}>
                    {patient?.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div>
                    <p className="text-sm text-text-primary">{patient?.currentDrug}</p>
                    <p className="text-xs text-text-secondary">{patient?.dosage}</p>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      patient?.riskLevel === 'high' ? 'bg-error' :
                      patient?.riskLevel === 'medium' ? 'bg-warning' : 'bg-success'
                    }`}></div>
                    <span className={`text-sm font-medium ${getRiskLevelColor(patient?.riskLevel)}`}>
                      {patient?.riskLevel}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <p className="text-sm text-text-primary">
                    {new Date(patient.lastUpdate)?.toLocaleDateString()}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {new Date(patient.lastUpdate)?.toLocaleTimeString()}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        handleGeneticProfileClick(patient?.patientId);
                      }}
                      className="p-1 rounded-md hover:bg-primary/10 text-primary transition-colors"
                      title="View Genetic Profile"
                    >
                      <Icon name="Dna" size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        console.log(`View treatment history for ${patient?.patientId}`);
                      }}
                      className="p-1 rounded-md hover:bg-accent/10 text-accent transition-colors"
                      title="Treatment History"
                    >
                      <Icon name="History" size={16} />
                    </button>
                    <button
                      onClick={(e) => {
                        e?.stopPropagation();
                        console.log(`Generate report for ${patient?.patientId}`);
                      }}
                      className="p-1 rounded-md hover:bg-success/10 text-success transition-colors"
                      title="Generate Report"
                    >
                      <Icon name="FileText" size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredAndSortedPatients?.length === 0 && (
        <div className="p-8 text-center">
          <Icon name="Users" size={48} className="text-text-secondary mb-3 mx-auto" />
          <p className="text-text-secondary">No patients found matching current filters</p>
        </div>
      )}
      <div className="p-4 border-t border-border flex items-center justify-between">
        <p className="text-sm text-text-secondary">
          Showing {filteredAndSortedPatients?.length} of {patients?.length} patients
        </p>
        <div className="flex items-center space-x-2">
          <button className="px-3 py-1 border border-border rounded-md text-sm hover:bg-muted transition-colors">
            Previous
          </button>
          <button className="px-3 py-1 border border-border rounded-md text-sm hover:bg-muted transition-colors">
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default PatientTreatmentGrid;