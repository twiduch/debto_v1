import React from 'react';
import { Badge } from "@/components/ui/badge";

export type CaseStatus = "active" | "paused" | "closed";

interface CaseStatusBadgeProps {
  status: CaseStatus;
}

const CaseStatusBadge = ({ status }: CaseStatusBadgeProps) => {
  switch (statusMapping(status)) {
    case 'active':
      return <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>;
    case 'paused':
      return <Badge className="bg-yellow-500 hover:bg-yellow-600">Paused</Badge>;
    case 'closed':
      return <Badge className="bg-red-500 hover:bg-red-600">Closed</Badge>;
    case 'paid':
      return <Badge className="bg-blue-500 hover:bg-blue-600">Paid</Badge>;
    default:
      return <Badge>Unknown</Badge>;
  }
};

const statusMapping = (status: string) => {
  switch (status) {
    case 'withdrawn':
    case 'process_exhausted':
      return 'closed'
    case 'paused':
      return 'paused'
    case 'resumed':
    case 'initializing':
    case 'prepared':
      return 'active'
    case 'paid':
      return 'paid'
    default:
      return 'unknown'
  }
}

export default CaseStatusBadge;
