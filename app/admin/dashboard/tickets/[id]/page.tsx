
import AdminTicketDetail from './AdminTicketDetail';

export async function generateStaticParams() {
  return [
    { id: 'TK-001' },
    { id: 'TK-002' },
    { id: 'TK-003' },
    { id: 'TK-004' },
    { id: 'TK-005' },
    { id: 'TK-006' },
    { id: 'TK-007' },
    { id: 'TK-008' },
    { id: 'TK-009' },
    { id: 'TK-010' },
    { id: 'TK-011' },
    { id: 'TK-012' },
    { id: 'TK-013' },
    { id: 'TK-014' },
    { id: 'TK-015' },
  ];
}

export default async function AdminTicketPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  return <AdminTicketDetail ticketId={resolvedParams.id} />;
}
