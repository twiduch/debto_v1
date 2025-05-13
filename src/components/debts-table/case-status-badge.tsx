import React from 'react';
import { Badge } from "@/components/ui/badge";

export type CaseStatus = "active" | "paused" | "closed";

interface CaseStatusBadgeProps {
  status: CaseStatus;
}

const CaseStatusBadge = ({ status }: CaseStatusBadgeProps) => {
  switch (status) {
    case 'active':
      return <Badge className="bg-green-500 hover:bg-green-600">Active</Badge>;
    case 'paused':
      return <Badge className="bg-yellow-500 hover:bg-yellow-600">Paused</Badge>;
    case 'closed':
      return <Badge className="bg-red-500 hover:bg-red-600">Closed</Badge>;
    default:
      return <Badge>Unknown</Badge>;
  }
};

export default CaseStatusBadge;
