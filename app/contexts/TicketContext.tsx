'use client';

import { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';

interface Ticket {
  id: string;
  title: string;
  description: string;
  status: string;
  priority: string;
  department: string;
  created_at: string;
  updated_at: string;
  comments: number;
  submitter?: string;
  assigned_to?: string;
  location?: string;
  branch?: string;
  category?: string;
}

interface TicketContextType {
  tickets: Ticket[];
  updateTicket: (ticketId: string, updates: Partial<Ticket>) => void;
  addTicket: (ticket: Omit<Ticket, 'id' | 'created_at' | 'updated_at' | 'comments'>) => void;
  getTicket: (ticketId: string) => Ticket | undefined;
  currentUser: string;
  getAssignedToMeTickets: () => Ticket[];
  getMySubmittedTickets: () => Ticket[];
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

const initialTickets: Ticket[] = [
  {
    id: 'TK-001',
    title: 'Computer not starting in Room 205',
    description: 'The desktop computer in patient room 205 is not turning on. Checked power cable and outlet.',
    status: 'open',
    priority: 'high',
    department: 'IT Support',
    created_at: '2024-01-20T10:30:00Z',
    updated_at: '2024-01-20T10:30:00Z',
    comments: 2,
    submitter: 'Dr. Wanjiku Kamau',
    assigned_to: 'Current User',
    location: 'Room 205, 2nd Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-002',
    title: 'Printer out of toner in Nursing Station B',
    description: 'The main printer at Nursing Station B is showing low toner warning and print quality is poor.',
    status: 'in_progress',
    priority: 'medium',
    department: 'IT Support',
    created_at: '2024-01-20T14:20:00Z',
    updated_at: '2024-01-20T09:15:00Z',
    comments: 5,
    submitter: 'Nurse Akinyi Odhiambo',
    assigned_to: 'Current User',
    location: 'Nursing Station B, 2nd Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-003',
    title: 'Air conditioning too cold in Ward 3',
    description: 'Patients and staff are complaining that Ward 3 is too cold. Temperature seems to be stuck at 18°C.',
    status: 'resolved',
    priority: 'medium',
    department: 'Facilities',
    created_at: '2024-01-20T16:45:00Z',
    updated_at: '2024-01-20T11:30:00Z',
    comments: 3,
    submitter: 'Current User',
    assigned_to: 'Kipchoge Mutai',
    location: 'Ward 3, 3rd Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-004',
    title: 'Medical equipment calibration needed',
    description: 'The blood pressure monitor in Room 312 is showing inconsistent readings and needs calibration.',
    status: 'closed',
    priority: 'high',
    department: 'Biomedical',
    created_at: '2024-01-20T08:15:00Z',
    updated_at: '2024-01-20T15:20:00Z',
    comments: 7,
    submitter: 'Current User',
    assigned_to: 'Dr. Njeri Mwangi',
    location: 'Room 312, 3rd Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-005',
    title: 'Network connectivity issues in Emergency Department',
    description: 'Multiple workstations in the Emergency Department are experiencing intermittent network connectivity issues. This was previously resolved but the issue has returned.',
    status: 'reopened',
    priority: 'urgent',
    department: 'IT Support',
    created_at: '2024-01-20T09:00:00Z',
    updated_at: '2024-01-20T08:45:00Z',
    comments: 12,
    submitter: 'Dr. Otieno Mboya',
    assigned_to: 'Current User',
    location: 'Emergency Department, 1st Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-006',
    title: 'Software installation request for new workstation',
    description: 'Need to install medical records software on the new workstation in consultation room 4.',
    status: 'open',
    priority: 'low',
    department: 'IT Support',
    created_at: '2024-01-20T11:20:00Z',
    updated_at: '2024-01-20T11:20:00Z',
    comments: 0,
    submitter: 'Current User',
    assigned_to: 'Kariuki Ndungu',
    location: 'Consultation Room 4, 1st Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-007',
    title: 'Broken chair in waiting area',
    description: 'One of the chairs in the main waiting area has a broken leg and needs replacement.',
    status: 'in_progress',
    priority: 'low',
    department: 'Facilities',
    created_at: '2024-01-20T13:45:00Z',
    updated_at: '2024-01-20T09:30:00Z',
    comments: 2,
    submitter: 'Current User',
    assigned_to: 'Kipchoge Mutai',
    location: 'Main Waiting Area, Ground Floor',
    branch: 'Nairobi Main Hospital'
  },
  {
    id: 'TK-008',
    title: 'X-ray machine maintenance required',
    description: 'The X-ray machine in Radiology is due for scheduled maintenance and calibration.',
    status: 'open',
    priority: 'high',
    department: 'Biomedical',
    created_at: '2024-01-20T08:00:00Z',
    updated_at: '2024-01-20T08:00:00Z',
    comments: 1,
    submitter: 'Dr. Chebet Korir',
    assigned_to: 'Current User',
    location: 'Radiology Department, Ground Floor',
    branch: 'Nairobi Main Hospital'
  }
];

export function TicketProvider({ children }: { children: ReactNode }) {
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const currentUser = 'Current User';

  const addTicket = useCallback((newTicket: Omit<Ticket, 'id' | 'created_at' | 'updated_at' | 'comments'>) => {
    const ticketId = `TK-${String(tickets.length + 1).padStart(3, '0')}`;
    const now = new Date().toISOString();
    
    const ticket: Ticket = {
      ...newTicket,
      id: ticketId,
      created_at: now,
      updated_at: now,
      comments: 0
    };

    setTickets(prevTickets => [ticket, ...prevTickets]);
    return ticketId;
  }, [tickets.length]);

  const updateTicket = useCallback((ticketId: string, updates: Partial<Ticket>) => {
    setTickets(prevTickets =>
      prevTickets.map(ticket =>
        ticket.id === ticketId
          ? { ...ticket, ...updates, updated_at: new Date().toISOString() }
          : ticket
      )
    );
  }, []);

  const getTicket = useCallback((ticketId: string) => {
    return tickets.find(ticket => ticket.id === ticketId);
  }, [tickets]);

  const getAssignedToMeTickets = useCallback(() => {
    return tickets.filter(ticket => ticket.assigned_to === currentUser);
  }, [tickets]);

  const getMySubmittedTickets = useCallback(() => {
    return tickets.filter(ticket => ticket.submitter === currentUser);
  }, [tickets]);

  const value = useMemo(() => ({
    tickets,
    addTicket,
    updateTicket,
    getTicket,
    currentUser,
    getAssignedToMeTickets,
    getMySubmittedTickets
  }), [tickets, addTicket, updateTicket, getTicket, getAssignedToMeTickets, getMySubmittedTickets, currentUser]);

  return (
    <TicketContext.Provider value={value}>
      {children}
    </TicketContext.Provider>
  );
}

export function useTickets() {
  const context = useContext(TicketContext);
  if (context === undefined) {
    throw new Error('useTickets must be used within a TicketProvider');
  }
  return context;
}
