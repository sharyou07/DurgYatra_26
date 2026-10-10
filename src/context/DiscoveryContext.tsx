import React, { createContext, useContext, useState, useEffect } from 'react';
import { Discovery, DiscoveryType, Coordinates, User } from '../types';
import { discoveryService } from '../services/discoveryService';

interface DiscoveryContextType {
  discoveries: Discovery[];
  pendingDiscoveries: Discovery[];
  approvedDiscoveries: Discovery[];
  isLoading: boolean;
  submitDiscovery: (payload: {
    fortId: string;
    fortName: string;
    type: DiscoveryType;
    title: string;
    description: string;
    photoUrl: string;
    coordinates: Coordinates;
    submittedBy: User;
  }) => Promise<Discovery>;
  approveDiscovery: (id: string) => Promise<void>;
  rejectDiscovery: (id: string, feedback?: string) => Promise<void>;
  getDiscoveriesForFort: (fortId: string) => Discovery[];
  refreshDiscoveries: () => Promise<void>;
}

const DiscoveryContext = createContext<DiscoveryContextType | undefined>(undefined);

export const DiscoveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [discoveries, setDiscoveries] = useState<Discovery[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const fetchDiscoveries = async () => {
    setIsLoading(true);
    try {
      const data = await discoveryService.getDiscoveries();
      setDiscoveries(data);
    } catch (e) {
      console.error('Failed to load discoveries', e);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchDiscoveries();
  }, []);

  const submitDiscovery = async (payload: {
    fortId: string;
    fortName: string;
    type: DiscoveryType;
    title: string;
    description: string;
    photoUrl: string;
    coordinates: Coordinates;
    submittedBy: User;
  }) => {
    const created = await discoveryService.submitDiscovery(payload);
    setDiscoveries((prev) => [created, ...prev]);
    return created;
  };

  const approveDiscovery = async (id: string) => {
    const updated = await discoveryService.approveDiscovery(id);
    setDiscoveries((prev) => prev.map((d) => (d.id === id ? updated : d)));
  };

  const rejectDiscovery = async (id: string, feedback?: string) => {
    const updated = await discoveryService.rejectDiscovery(id, feedback);
    setDiscoveries((prev) => prev.map((d) => (d.id === id ? updated : d)));
  };

  const getDiscoveriesForFort = (fortId: string) => {
    return discoveries.filter((d) => d.fortId === fortId && d.status === 'APPROVED');
  };

  const pendingDiscoveries = discoveries.filter((d) => d.status === 'PENDING');
  const approvedDiscoveries = discoveries.filter((d) => d.status === 'APPROVED');

  return (
    <DiscoveryContext.Provider
      value={{
        discoveries,
        pendingDiscoveries,
        approvedDiscoveries,
        isLoading,
        submitDiscovery,
        approveDiscovery,
        rejectDiscovery,
        getDiscoveriesForFort,
        refreshDiscoveries: fetchDiscoveries
      }}
    >
      {children}
    </DiscoveryContext.Provider>
  );
};

export const useDiscoveries = () => {
  const context = useContext(DiscoveryContext);
  if (!context) {
    throw new Error('useDiscoveries must be used within DiscoveryProvider');
  }
  return context;
};
