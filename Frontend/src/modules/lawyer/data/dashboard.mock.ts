import {
  BadgeCheck,
  CalendarDays,
  FileSignature,
  FileText,
  FilePlus2,
  MessageCircle,
  Receipt,
  RotateCcw,
  Sparkles,
  Tag,
  Wallet,
} from "lucide-react";
import type {
  ActivityItem,
  CaseItem,
  DashboardStat,
  HearingItem,
  QuickActionItem,
} from "../../../shared/types/dashboard";
import { STAT_ACCENT } from "../../../shared/components/dashboard/accents";

export const lawyerDashboardStats: DashboardStat[] = [
  {
    label: "Active Cases",
    value: "8",
    icon: FileText,
    accentClassName: STAT_ACCENT.case,
  },
  {
    label: "Pending Submissions",
    value: "2",
    icon: BadgeCheck,
    // Waiting on the lawyer to submit, so it earns the attention colour.
    accentClassName: STAT_ACCENT.attention,
  },
  {
    label: "Client Messages",
    value: "5",
    icon: MessageCircle,
    accentClassName: STAT_ACCENT.message,
  },
  {
    label: "Total Earnings",
    value: "Rs. 450K",
    icon: Wallet,
    accentClassName: STAT_ACCENT.money,
  },
];

export const lawyerDashboardQuickActions: QuickActionItem[] = [
  {
    label: "New Case",
    icon: FilePlus2,
    accentClassName: STAT_ACCENT.case,
    to: "/lawyer-new-case",
  },
  {
    label: "My Cases",
    icon: FileText,
    accentClassName: STAT_ACCENT.case,
    to: "/lawyer-cases",
  },
  {
    label: "Returned Cases",
    icon: RotateCcw,
    accentClassName: STAT_ACCENT.alert,
    to: "/lawyer-returned-cases",
  },
  {
    label: "AI Assistant",
    icon: Sparkles,
    accentClassName: STAT_ACCENT.done,
    to: "/lawyer-ai-guidance",
  },
  {
    label: "Signatures",
    icon: FileSignature,
    accentClassName: STAT_ACCENT.document,
    to: "/lawyer-signatures",
  },
  {
    label: "Messages",
    icon: MessageCircle,
    accentClassName: STAT_ACCENT.message,
    to: "/lawyer-messages",
  },
  {
    label: "Hearings",
    icon: CalendarDays,
    accentClassName: STAT_ACCENT.hearing,
    to: "/lawyer-hearings",
  },
  {
    label: "Service Charges",
    icon: Tag,
    accentClassName: STAT_ACCENT.money,
    to: "/lawyer-service-charges",
  },
  {
    label: "Case Payments",
    icon: Receipt,
    accentClassName: STAT_ACCENT.money,
    to: "/lawyer-case-payments",
  },
  {
    label: "Payments Received",
    icon: Wallet,
    accentClassName: STAT_ACCENT.money,
    to: "/lawyer-earnings",
  },
];

export const lawyerDashboardCases: CaseItem[] = [
  {
    id: 1,
    caseNumber: "LC-2024-0156",
    title: "Property Dispute Resolution",
    lawyer: "Ahmed Khan",
    status: "Hearing Scheduled",
    lastUpdate: "Today",
    nextHearing: "January 30, 2025",
  },
  {
    id: 2,
    caseNumber: "LC-2024-0142",
    title: "Contract Breach Settlement",
    lawyer: "Ali Hassan",
    status: "In Review",
    lastUpdate: "Yesterday",
    nextHearing: "February 5, 2025",
  },
];

export const lawyerDashboardHearings: HearingItem[] = [
  {
    id: 1,
    caseNumber: "LC-2024-0156",
    title: "Property Dispute",
    dateTime: "January 30, 2025 - 10:00 AM",
  },
];

export const lawyerDashboardActivity: ActivityItem[] = [
  { id: 1, label: "Case approved by registrar", time: "1 hour ago", type: "case" },
  { id: 2, label: "New message from client", time: "3 hours ago", type: "message" },
];

