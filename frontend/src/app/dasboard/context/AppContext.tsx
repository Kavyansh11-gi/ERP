/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  User,
  Tenant,
  UserRole,
  ModuleId,
  SystemNotification,
  WidgetInstance,
  FeeInvoice,
  StudentWellnessRecord,
  CurriculumResource,
  PermissionDrivenModule,
} from '../types';
import {
  tenantsList,
  systemUsersList,
  systemNotificationsList,
  availableDashboardWidgets,
  mockFeeInvoices,
  mockWellnessRecords,
  mockCurriculumResources,
} from '../constants/mockData';

export const permissionModulesRegistry: PermissionDrivenModule[] = [
  {
    moduleKey: 'academics',
    name: 'Academics & Enrolments',
    icon: 'GraduationCap',
    desc: 'Schedules, marksheets, and student registers.',
    category: 'Academic',
    permissions: [
      { key: 'academics.view', name: 'View Academics & Enrolments', desc: 'Allows viewing student registers and course timetables.', group: 'Basic' },
      { key: 'academics.mark', name: 'Mark Academics Records', desc: 'Allows altering marks sheets and entering student grades.', group: 'Basic' },
      { key: 'academics.edit', name: 'Edit Academics Config', desc: 'Allows modifying course enrollment schedules and parameters.', group: 'Advanced' },
      { key: 'academics.delete', name: 'Delete Academics Records', desc: 'Allows deletion of academic term records.', group: 'Advanced' },
      { key: 'academics.reports', name: 'Generate Academics Reports', desc: 'Compile transcripts summaries and grade cards drafts.', group: 'Analytics' },
      { key: 'academics.analytics', name: 'View Academics GPA Analytics', desc: 'Deep-dive analysis of class GPA curves and cohort statistics.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-enroll', name: 'Registrations Graph', desc: 'Realtime cohort student load.', requiredPermissions: ['academics.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'finance',
    name: 'Tuition, Fees & Payroll',
    icon: 'DollarSign',
    desc: 'Tuition accounts, billing pipelines and invoices.',
    category: 'Management',
    permissions: [
      { key: 'finance.view', name: 'View Tuition Billing Ledger', desc: 'Read-only access to invoice and collections summary.', group: 'Basic' },
      { key: 'finance.mark', name: 'Update Invoice Ledger', desc: 'Update payment status and post fees adjustments.', group: 'Basic' },
      { key: 'finance.edit', name: 'Modify Fee Structures', desc: 'Change price points and assign discount waivers.', group: 'Advanced' },
      { key: 'finance.delete', name: 'Delete Billing Transactions', desc: 'Delete invoice items or refund entries.', group: 'Advanced' },
      { key: 'finance.reports', name: 'Generate Financial Statements', desc: 'Export tax and billing journal summary sheets.', group: 'Analytics' },
      { key: 'finance.analytics', name: 'Analyze Collection Trends', desc: 'D3 overview of aging collections and payment methods.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-finance', name: 'Ledger Liquidity Meter', desc: 'Dynamic balance summary and Stripe channels.', requiredPermissions: ['finance.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'wellness',
    name: 'Student Health & Wellness',
    icon: 'HeartPulse',
    desc: 'Secure medical and mental wellness records.',
    category: 'Services',
    permissions: [
      { key: 'wellness.view', name: 'View Wellness Journals', desc: 'View individual wellness intakes logs.', group: 'Basic' },
      { key: 'wellness.mark', name: 'Compose Counselor Notes', desc: 'Write session reports and triage ratings.', group: 'Basic' },
      { key: 'wellness.edit', name: 'Update Welfare Registry', desc: 'Edit medical notes and alerts flags.', group: 'Advanced' },
      { key: 'wellness.delete', name: 'Purge Counselor Notes', desc: 'Wipe medical archives logs.', group: 'Advanced' },
      { key: 'wellness.reports', name: 'Compile Health Statistics', desc: 'Aggregate non-identifying health rosters.', group: 'Analytics' },
      { key: 'wellness.analytics', name: 'Analyze Wellness Trends', desc: 'Track mood index over time.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-wellness', name: 'Mood Balance Monitor', desc: 'Anonymized emotional health indexes.', requiredPermissions: ['wellness.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'ai-hub',
    name: 'Cognitive Core AI Assistant',
    icon: 'Bot',
    desc: 'Generative AI content builder & predictives.',
    category: 'AI',
    permissions: [
      { key: 'ai-hub.view', name: 'Access Advisor Console', desc: 'View lesson blueprints helper and draft generator.', group: 'Basic' },
      { key: 'ai-hub.mark', name: 'Run LLM Queries', desc: 'Invoke AI engines to populate custom rubrics.', group: 'Basic' },
      { key: 'ai-hub.edit', name: 'Configure LLM Parameters', desc: 'Update system instructions templates and context rules.', group: 'Advanced' },
      { key: 'ai-hub.delete', name: 'Wipe Prompt History', desc: 'Clear AI chat registers.', group: 'Advanced' },
      { key: 'ai-hub.reports', name: 'Compile Token Statistics', desc: 'View context cost metrics sheets.', group: 'Analytics' },
      { key: 'ai-hub.analytics', name: 'Predictive Attrition Matrix', desc: 'Analyze predictive pupil churn rates.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-aisummary', name: 'Dynamic Study Advisor', desc: 'Generative AI recommendation block.', requiredPermissions: ['ai-hub.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'departments',
    name: 'Curriculum & Resources',
    icon: 'Users',
    desc: 'Staff scheduling matrices.',
    category: 'Academic',
    permissions: [
      { key: 'departments.view', name: 'View Department Matrix', desc: 'Read scheduling allocations.', group: 'Basic' },
      { key: 'departments.mark', name: 'Assign Teaching Hours', desc: 'Map faculty to class hours.', group: 'Basic' },
      { key: 'departments.edit', name: 'Edit Staff Allocations', desc: 'Override instructor schedules.', group: 'Advanced' },
      { key: 'departments.delete', name: 'Remove Faculty Linkages', desc: 'Wipe department links.', group: 'Advanced' },
      { key: 'departments.reports', name: 'Compile Staff Hours Sheets', desc: 'Export teacher workload logs.', group: 'Analytics' },
      { key: 'departments.analytics', name: 'Analyze Resource Loads', desc: 'Compare department load factors.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'secops',
    name: 'System Logs & Diagnostics',
    icon: 'Shield',
    desc: 'Tenant metrics logs.',
    category: 'Platform',
    permissions: [
      { key: 'secops.view', name: 'View VPC Audit Trail', desc: 'Read immutable global operations log.', group: 'Basic' },
      { key: 'secops.mark', name: 'Flag Security Alerts', desc: 'Mark security records for review.', group: 'Basic' },
      { key: 'secops.edit', name: 'Modify SecOps Polices', desc: 'Update login rules and IP whitelist scopes.', group: 'Advanced' },
      { key: 'secops.delete', name: 'Wipe Session Archives', desc: 'Delete expired token files.', group: 'Advanced' },
      { key: 'secops.reports', name: 'Generate Compliance Audits', desc: 'Export SLA audit checklists.', group: 'Analytics' },
      { key: 'secops.analytics', name: 'Analyze Network Traffic', desc: 'Trace request geolocation profiles.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-audit', name: 'SaaS Container Sockets', desc: 'Audit compliance feed.', requiredPermissions: ['secops.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'erp-attendance',
    name: 'Attendance Management',
    icon: 'UserCheck',
    desc: 'Monitor physical student turnout, coordinate classroom tardiness metrics.',
    category: 'Academic',
    permissions: [
      { key: 'erp-attendance.view', name: 'View Attendance Records', desc: 'Read classroom turnout files.', group: 'Basic' },
      { key: 'erp-attendance.mark', name: 'Mark Student Turnout', desc: 'Mark check-in schedules.', group: 'Basic' },
      { key: 'erp-attendance.edit', name: 'Edit Attendance Parameters', desc: 'Alter grace periods rules.', group: 'Advanced' },
      { key: 'erp-attendance.delete', name: 'Wipe Attendance Records', desc: 'Clear attendance history.', group: 'Advanced' },
      { key: 'erp-attendance.reports', name: 'Generate Attendance Sheets', desc: 'Export monthly tardiness sheets.', group: 'Analytics' },
      { key: 'erp-attendance.analytics', name: 'View Attendance Analytics', desc: 'Analyze school-wide absence factors.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-leave',
    name: 'Leave Management',
    icon: 'ClipboardList',
    desc: 'Record employee sick leaves, review and authorize student sabbatical logs.',
    category: 'Services',
    permissions: [
      { key: 'erp-leave.view', name: 'View Leave Log', desc: 'Read staff and student leave files.', group: 'Basic' },
      { key: 'erp-leave.mark', name: 'Submit Leave Requests', desc: 'Register doctor notes.', group: 'Basic' },
      { key: 'erp-leave.edit', name: 'Authorize Leave Permits', desc: 'Approve pending leave requests.', group: 'Advanced' },
      { key: 'erp-leave.delete', name: 'Cancel Leave Bookings', desc: 'Revoke approved leave cards.', group: 'Advanced' },
      { key: 'erp-leave.reports', name: 'Export Leave Statements', desc: 'Generate payroll leave balance records.', group: 'Analytics' },
      { key: 'erp-leave.analytics', name: 'Analyze Leave Demographics', desc: 'Chart sick leave ratios.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-fee',
    name: 'Fee Management',
    icon: 'DollarSign',
    desc: 'Configure tuition ledger records, trigger automated billing cycles.',
    category: 'Management',
    permissions: [
      { key: 'erp-fee.view', name: 'View Invoice Records', desc: 'Read tuition ledger history.', group: 'Basic' },
      { key: 'erp-fee.mark', name: 'Collect Fee Payments', desc: 'Accept credit card payments.', group: 'Basic' },
      { key: 'erp-fee.edit', name: 'Set Payment Plans', desc: 'Assign recurring billing rules.', group: 'Advanced' },
      { key: 'erp-fee.delete', name: 'Void Unpaid Invoices', desc: 'Write off outstanding balances.', group: 'Advanced' },
      { key: 'erp-fee.reports', name: 'Generate Collection Reports', desc: 'Export billing journal sheets.', group: 'Analytics' },
      { key: 'erp-fee.analytics', name: 'Analyze Fee Receivables', desc: 'Graph collections velocity.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-curriculum',
    name: 'Curriculum Management',
    icon: 'BookOpen',
    desc: 'Analyze lesson plan alignments, trace state standards parameters.',
    category: 'Academic',
    permissions: [
      { key: 'erp-curriculum.view', name: 'View Lesson Plans', desc: 'Read course syllabus blueprints.', group: 'Basic' },
      { key: 'erp-curriculum.mark', name: 'Create Syllabus Units', desc: 'Write topic outlines.', group: 'Basic' },
      { key: 'erp-curriculum.edit', name: 'Approve Syllabus Blueprints', desc: 'Validate standards mappings.', group: 'Advanced' },
      { key: 'erp-curriculum.delete', name: 'Delete Course Blueprints', desc: 'Remove curriculum folders.', group: 'Advanced' },
      { key: 'erp-curriculum.reports', name: 'Export Standards Coverage', desc: 'Export learning logs.', group: 'Analytics' },
      { key: 'erp-curriculum.analytics', name: 'Analyze Syllabus Coverage', desc: 'Assess course completion rates.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-quiz',
    name: 'Quiz Management',
    icon: 'Award',
    desc: 'Interactive assessment portal, set parameters and timer limits.',
    category: 'Academic',
    permissions: [
      { key: 'erp-quiz.view', name: 'View Quiz Catalog', desc: 'Access active quiz questions.', group: 'Basic' },
      { key: 'erp-quiz.mark', name: 'Grade Submissions', desc: 'Grade quiz response keys.', group: 'Basic' },
      { key: 'erp-quiz.edit', name: 'Edit Quiz Question Bank', desc: 'Edit quiz questions and timers.', group: 'Advanced' },
      { key: 'erp-quiz.delete', name: 'Delete Quiz Records', desc: 'Purge evaluation records.', group: 'Advanced' },
      { key: 'erp-quiz.reports', name: 'Export Grade Distributions', desc: 'Export test score spreadsheets.', group: 'Analytics' },
      { key: 'erp-quiz.analytics', name: 'Analyze Assessment Reliability', desc: 'Calculate question difficulty rating.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-timetable',
    name: 'Timetable Management',
    icon: 'Clock',
    desc: 'Check room vacancies, structure weekly class curves.',
    category: 'Academic',
    permissions: [
      { key: 'erp-timetable.view', name: 'View Timetables', desc: 'Read room assignment grids.', group: 'Basic' },
      { key: 'erp-timetable.mark', name: 'Book Room Slots', desc: 'Allocate classroom vacancies.', group: 'Basic' },
      { key: 'erp-timetable.edit', name: 'Edit Schedule Constraints', desc: 'Update section weekly slots.', group: 'Advanced' },
      { key: 'erp-timetable.delete', name: 'Clear Schedule Grid', desc: 'Wipe schedule records.', group: 'Advanced' },
      { key: 'erp-timetable.reports', name: 'Export Schedule Rosters', desc: 'Generate weekly class printouts.', group: 'Analytics' },
      { key: 'erp-timetable.analytics', name: 'View Timetable Analytics', desc: 'Optimize building usage ratios.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-assignment',
    name: 'Assignment Management',
    icon: 'FileText',
    desc: 'Upload homework specifications, track turn-in ratios.',
    category: 'Academic',
    permissions: [
      { key: 'erp-assignment.view', name: 'View Homework Logs', desc: 'Read assignment files.', group: 'Basic' },
      { key: 'erp-assignment.mark', name: 'Submit Homework File', desc: 'Upload homework submission.', group: 'Basic' },
      { key: 'erp-assignment.edit', name: 'Edit Homework Specs', desc: 'Update homework descriptions.', group: 'Advanced' },
      { key: 'erp-assignment.delete', name: 'Purge Homework Files', desc: 'Remove assignment sheets.', group: 'Advanced' },
      { key: 'erp-assignment.reports', name: 'Export Submission Rates', desc: 'Track homework completion rates.', group: 'Analytics' },
      { key: 'erp-assignment.analytics', name: 'Analyze Homework Scores', desc: 'Graph homework scores averages.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-result',
    name: 'Result & Report card',
    icon: 'TrendingUp',
    desc: 'Compile progress report cards, evaluate section median GPA curves.',
    category: 'Academic',
    permissions: [
      { key: 'erp-result.view', name: 'View Report Cards', desc: 'Read transcript grade records.', group: 'Basic' },
      { key: 'erp-result.mark', name: 'Edit Subject Marks', desc: 'Enter student grades.', group: 'Basic' },
      { key: 'erp-result.edit', name: 'Authorize Report Cards', desc: 'Approve official report cards.', group: 'Advanced' },
      { key: 'erp-result.delete', name: 'Purge Transcript Records', desc: 'Delete student grades logs.', group: 'Advanced' },
      { key: 'erp-result.reports', name: 'Export Report Cards', desc: 'Generate printable report PDFs.', group: 'Analytics' },
      { key: 'erp-result.analytics', name: 'Analyze Grade Distributions', desc: 'View grade averages and median curves.', group: 'Analytics' }
    ],
    widgets: [
      { widgetKey: 'wid-grades', name: 'Class GPA Scatter', desc: 'Comparative grade marks visualizers.', requiredPermissions: ['erp-result.view'], allowedSizes: ['sm', 'md', 'lg'] }
    ]
  },
  {
    moduleKey: 'erp-communication',
    name: 'Communication System',
    icon: 'Mail',
    desc: 'Broadcast global operational text messages, SMS push warnings.',
    category: 'Services',
    permissions: [
      { key: 'erp-communication.view', name: 'View Message Log', desc: 'Read outgoing communication archives.', group: 'Basic' },
      { key: 'erp-communication.mark', name: 'Compose Broadcast SMS', desc: 'Draft new email/SMS notices.', group: 'Basic' },
      { key: 'erp-communication.edit', name: 'Approve Broadcast Outbox', desc: 'Verify messages before sending.', group: 'Advanced' },
      { key: 'erp-communication.delete', name: 'Purge Message Archives', desc: 'Delete historical message files.', group: 'Advanced' },
      { key: 'erp-communication.reports', name: 'Export Delivery Status', desc: 'Track message delivery status.', group: 'Analytics' },
      { key: 'erp-communication.analytics', name: 'Analyze Engagement Rates', desc: 'Graph notice click-through ratios.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-calendar',
    name: 'Academic Calendar',
    icon: 'Calendar',
    desc: 'Set holidays calendars, coordinate upcoming examinations schedules.',
    category: 'Platform',
    permissions: [
      { key: 'erp-calendar.view', name: 'View Calendar Events', desc: 'Access academic holiday logs.', group: 'Basic' },
      { key: 'erp-calendar.mark', name: 'Create Calendar Events', desc: 'Add exams and meetings.', group: 'Basic' },
      { key: 'erp-calendar.edit', name: 'Edit Calendar Parameters', desc: 'Reschedule term boundaries.', group: 'Advanced' },
      { key: 'erp-calendar.delete', name: 'Delete Calendar Events', desc: 'Remove events from logs.', group: 'Advanced' },
      { key: 'erp-calendar.reports', name: 'Export Calendar Grids', desc: 'Generate event list summaries.', group: 'Analytics' },
      { key: 'erp-calendar.analytics', name: 'Analyze Event Densities', desc: 'Identify scheduling bottlenecks.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-analytics',
    name: 'Analytics & Reporting',
    icon: 'Activity',
    desc: 'D3/SVG graphical overview of enrollment attrition curves, teacher capacities.',
    category: 'Services',
    permissions: [
      { key: 'erp-analytics.view', name: 'View Performance Reports', desc: 'Read school-wide grade averages.', group: 'Basic' },
      { key: 'erp-analytics.mark', name: 'Build Custom Visualizers', desc: 'Create custom charts.', group: 'Basic' },
      { key: 'erp-analytics.edit', name: 'Modify Analytics Schemas', desc: 'Update tracking indicators.', group: 'Advanced' },
      { key: 'erp-analytics.delete', name: 'Purge Analytics Logs', desc: 'Wipe telemetry data.', group: 'Advanced' },
      { key: 'erp-analytics.reports', name: 'Compile Enrollment Forecasts', desc: 'Export student retention reviews.', group: 'Analytics' },
      { key: 'erp-analytics.analytics', name: 'Deep-dive Predictive Charts', desc: 'Assess school financial runways.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-audio',
    name: 'Audio Learning System',
    icon: 'Volume2',
    desc: 'Listen to narrated summaries of core concepts, play sound lecture logs.',
    category: 'Academic',
    permissions: [
      { key: 'erp-audio.view', name: 'Browse Audio Library', desc: 'Listen to narrated study files.', group: 'Basic' },
      { key: 'erp-audio.mark', name: 'Upload Audio Lecture', desc: 'Add voice summaries.', group: 'Basic' },
      { key: 'erp-audio.edit', name: 'Edit Audio Track metadata', desc: 'Modify audio labels.', group: 'Advanced' },
      { key: 'erp-audio.delete', name: 'Purge Audio Tracks', desc: 'Wipe audio file archives.', group: 'Advanced' },
      { key: 'erp-audio.reports', name: 'Export Listening Logs', desc: 'Track pupil study minutes.', group: 'Analytics' },
      { key: 'erp-audio.analytics', name: 'Analyze Audio Engagement', desc: 'Graph audio retention percentages.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-parent',
    name: 'Parent Portal',
    icon: 'Users',
    desc: 'Multi-student parent monitoring view, invoice payments desk.',
    category: 'Services',
    permissions: [
      { key: 'erp-parent.view', name: 'Access Child Roster', desc: 'Read child grade reports.', group: 'Basic' },
      { key: 'erp-parent.mark', name: 'Sign Report Cards', desc: 'Authorize digital signature.', group: 'Basic' },
      { key: 'erp-parent.edit', name: 'Update Contact Detail', desc: 'Modify guardian profiles.', group: 'Advanced' },
      { key: 'erp-parent.delete', name: 'Wipe Child Linkages', desc: 'Remove relationship tags.', group: 'Advanced' },
      { key: 'erp-parent.reports', name: 'Export Child Reports', desc: 'Export child study metrics.', group: 'Analytics' },
      { key: 'erp-parent.analytics', name: 'Analyze Child Progress', desc: 'Chart grade progression comparisons.', group: 'Analytics' }
    ],
    widgets: []
  },
  {
    moduleKey: 'erp-ai-assistant',
    name: 'AI Assistant System',
    icon: 'Sparkles',
    desc: 'Consult the Cognitive Neural Net to formulate study objectives, draft parent emails.',
    category: 'AI',
    permissions: [
      { key: 'erp-ai-assistant.view', name: 'Open AI Assistant', desc: 'Consult cognitive bot.', group: 'Basic' },
      { key: 'erp-ai-assistant.mark', name: 'Submit AI Prompts', desc: 'Draft emails/rubrics.', group: 'Basic' },
      { key: 'erp-ai-assistant.edit', name: 'Customize Agent Prompt', desc: 'Edit system prompt bounds.', group: 'Advanced' },
      { key: 'erp-ai-assistant.delete', name: 'Purge AI Chat Sessions', desc: 'Wipe assistant history.', group: 'Advanced' },
      { key: 'erp-ai-assistant.reports', name: 'Export AI Session logs', desc: 'Review token audit files.', group: 'Analytics' },
      { key: 'erp-ai-assistant.analytics', name: 'Analyze AI Recommendations', desc: 'Chart agent response accuracy ratings.', group: 'Analytics' }
    ],
    widgets: []
  }
];

const buildInitialRolePermissions = () => {
  const initialPerms: Record<string, Record<string, { allowed: boolean; scope: string }>> = {};

  const rolesListKeys = ['r-admin', 'r-dephead', 'r-teacher', 'r-counselor', 'r-accountant', 'r-student', 'r-parent'];

  const defaultRoleModules: Record<string, string[]> = {
    'r-admin': [
      'academics', 'finance', 'wellness', 'ai-hub', 'departments', 'secops',
      'erp-attendance', 'erp-leave', 'erp-fee', 'erp-curriculum', 'erp-quiz',
      'erp-timetable', 'erp-assignment', 'erp-result', 'erp-communication',
      'erp-calendar', 'erp-analytics', 'erp-audio', 'erp-parent', 'erp-ai-assistant'
    ],
    'r-dephead': [
      'academics', 'ai-hub', 'departments',
      'erp-attendance', 'erp-leave', 'erp-curriculum', 'erp-quiz',
      'erp-timetable', 'erp-assignment', 'erp-result', 'erp-communication',
      'erp-calendar', 'erp-analytics', 'erp-audio', 'erp-ai-assistant'
    ],
    'r-teacher': [
      'academics', 'ai-hub',
      'erp-attendance', 'erp-leave', 'erp-curriculum', 'erp-quiz',
      'erp-timetable', 'erp-assignment', 'erp-result', 'erp-communication',
      'erp-calendar', 'erp-audio', 'erp-ai-assistant'
    ],
    'r-counselor': [
      'academics', 'wellness', 'ai-hub',
      'erp-ai-assistant'
    ],
    'r-accountant': [
      'finance', 'secops',
      'erp-fee', 'erp-ai-assistant'
    ],
    'r-student': [
      'academics', 'ai-hub',
      'erp-leave', 'erp-curriculum', 'erp-quiz',
      'erp-timetable', 'erp-assignment', 'erp-result',
      'erp-calendar', 'erp-audio', 'erp-ai-assistant'
    ],
    'r-parent': [
      'academics', 'finance',
      'erp-attendance', 'erp-timetable', 'erp-assignment', 'erp-result',
      'erp-communication', 'erp-calendar', 'erp-audio', 'erp-parent', 'erp-ai-assistant'
    ]
  };

  const defaultScopes: Record<string, string> = {
    'r-admin': 'Global',
    'r-dephead': 'Departmental',
    'r-teacher': 'Subject-specific',
    'r-counselor': 'Departmental',
    'r-accountant': 'Global',
    'r-student': 'Self',
    'r-parent': 'Self'
  };

  rolesListKeys.forEach(roleId => {
    initialPerms[roleId] = {};
    const scope = defaultScopes[roleId] || 'Self';
    const enabledModules = defaultRoleModules[roleId] || [];

    permissionModulesRegistry.forEach(mod => {
      const isEnabled = enabledModules.includes(mod.moduleKey);
      mod.permissions.forEach(perm => {
        const isAllowed = isEnabled && (
          perm.key.endsWith('.view') ||
          perm.key.endsWith('.reports') ||
          perm.key.endsWith('.analytics') ||
          (roleId === 'r-admin') ||
          (roleId === 'r-teacher' && perm.key.endsWith('.mark')) ||
          (roleId === 'r-dephead' && (perm.key.endsWith('.mark') || perm.key.endsWith('.edit')))
        );

        initialPerms[roleId][perm.key] = {
          allowed: isAllowed,
          scope: scope
        };
      });
    });
  });

  return initialPerms;
};

interface AppContextType {
  tenants: Tenant[];
  addTenant: (tenant: Tenant) => void;
  currentTenant: Tenant;
  setTenant: (tenantId: string) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  switchRole: (role: UserRole) => void;
  activeModuleId: ModuleId;
  setActiveModuleId: (id: ModuleId) => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: SystemNotification[];
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  clearNotifications: () => void;
  activeWidgets: WidgetInstance[];
  toggleWidget: (widgetId: string) => void;
  addToast: (title: string, message: string, type?: 'info' | 'success' | 'warn' | 'error') => void;
  toasts: Array<{ id: string; title: string; message: string; type: string }>;
  removeToast: (id: string) => void;
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  
  // Custom module-state records
  feeInvoices: FeeInvoice[];
  addFeeInvoice: (invoice: FeeInvoice) => void;
  wellnessRecords: StudentWellnessRecord[];
  addWellnessRecord: (record: StudentWellnessRecord) => void;
  curriculumResources: CurriculumResource[];
  addCurriculumResource: (resource: CurriculumResource) => void;
  updateResourceStatus: (id: string, status: 'draft' | 'under-review' | 'approved') => void;
  
  // 1.3 Portal modules & custom widgets global state accessibility
  roleModules: Record<string, string[]>;
  setRoleModules: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  roleWidgets: Record<string, string[]>;
  setRoleWidgets: React.Dispatch<React.SetStateAction<Record<string, string[]>>>;
  rolePermissions: Record<string, Record<string, { allowed: boolean; scope: string }>>;
  setRolePermissions: React.Dispatch<React.SetStateAction<Record<string, Record<string, { allowed: boolean; scope: string }>>>>;

  // Authentication visual states
  isAuthenticated: boolean;
  setIsAuthenticated: (val: boolean) => void;
  isTenantSelected: boolean;
  setIsTenantSelected: (val: boolean) => void;

  // Widget Customization & Layout Engine properties
  reorderWidget: (widgetId: string, direction: 'up' | 'down') => void;
  resizeWidget: (widgetId: string, size: 'sm' | 'md' | 'lg' | 'full') => void;
  saveLayout: (name: string) => void;
  loadLayout: (layoutId: string) => void;
  resetLayouts: () => void;
  savedLayouts: Array<{ id: string; name: string; widgetStates: WidgetInstance[] }>;
  deleteLayout: (layoutId: string) => void;
  liveTick: number;
  isLiveSimulationActive: boolean;
  setIsLiveSimulationActive: (active: boolean) => void;
  layoutColumns: number;
  setLayoutColumns: (cols: number) => void;
  layoutCompactMode: boolean;
  setLayoutCompactMode: (compact: boolean) => void;
  layoutBorderRadius: 'none' | 'md' | 'xl' | '2xl';
  setLayoutBorderRadius: (radius: 'none' | 'md' | 'xl' | '2xl') => void;
  crossRolePreview: UserRole | null;
  setCrossRolePreview: (role: UserRole | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider = ({ children }: { children: ReactNode }) => {
  const [tenants, setTenants] = useState<Tenant[]>(tenantsList);
  const [currentTenant, setCurrentTenant] = useState<Tenant>(tenantsList[0]);
  const [currentUser, setCurrentUserInternal] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isTenantSelected, setIsTenantSelected] = useState<boolean>(false);
  const [activeModuleId, setActiveModuleId] = useState<ModuleId>('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [notifications, setNotifications] = useState<SystemNotification[]>(systemNotificationsList);
  const [activeWidgets, setActiveWidgets] = useState<WidgetInstance[]>(availableDashboardWidgets);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const saved = localStorage.getItem('theme');
    return (saved === 'dark' || saved === 'light') ? saved : 'light';
  });
  const [toasts, setToasts] = useState<Array<{ id: string; title: string; message: string; type: string }>>([]);

  const [rolePermissions, setRolePermissions] = useState<Record<string, Record<string, { allowed: boolean; scope: string }>>>(buildInitialRolePermissions);
  const [roleModules, setRoleModules] = useState<Record<string, string[]>>({});
  const [roleWidgets, setRoleWidgets] = useState<Record<string, string[]>>({});

  useEffect(() => {
    const newRoleModules: Record<string, string[]> = {};
    const newRoleWidgets: Record<string, string[]> = {};

    const rolesListKeys = ['r-admin', 'r-dephead', 'r-teacher', 'r-counselor', 'r-accountant', 'r-student', 'r-parent'];

    rolesListKeys.forEach(roleId => {
      newRoleModules[roleId] = [];
      newRoleWidgets[roleId] = [];

      const rolePerms = rolePermissions[roleId] || {};

      permissionModulesRegistry.forEach(mod => {
        const isModuleEnabled = mod.permissions.some(perm => rolePerms[perm.key]?.allowed === true);
        if (isModuleEnabled) {
          newRoleModules[roleId].push(mod.moduleKey);
        }

        mod.widgets.forEach(wid => {
          const allPermissionsAllowed = wid.requiredPermissions.every(reqPerm => rolePerms[reqPerm]?.allowed === true);
          if (allPermissionsAllowed) {
            newRoleWidgets[roleId].push(wid.widgetKey);
          }
        });
      });
    });

    setRoleModules(newRoleModules);
    setRoleWidgets(newRoleWidgets);
  }, [rolePermissions]);

  const [feeInvoices, setFeeInvoices] = useState<FeeInvoice[]>(mockFeeInvoices);
  const [wellnessRecords, setWellnessRecords] = useState<StudentWellnessRecord[]>(mockWellnessRecords);
  const [curriculumResources, setCurriculumResources] = useState<CurriculumResource[]>(mockCurriculumResources);

  // Widget layout customization states
  const [savedLayouts, setSavedLayouts] = useState<Array<{ id: string; name: string; widgetStates: WidgetInstance[] }>>(() => {
    const cached = localStorage.getItem('saved_layouts');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed)) {
          // Robust verification to prevent undefined map failures from older schema formats or corrupted cash
          const valid = parsed.filter(item => item && typeof item === 'object' && Array.isArray(item.widgetStates));
          if (valid.length > 0) {
            return valid;
          }
        }
      } catch (e) {
        // use default
      }
    }
    return [
      {
        id: 'lay-balance',
        name: 'Default Balanced View',
        widgetStates: availableDashboardWidgets.map(w => ({ ...w }))
      },
      {
        id: 'lay-minimal',
        name: 'Compact Minimal Workspace',
        widgetStates: availableDashboardWidgets.map(w => ({
          ...w,
          size: 'sm' as const,
          config: { ...w.config, disabled: w.type === 'ai' }
        }))
      },
      {
        id: 'lay-ai-fastlane',
        name: 'AI Hub Co-Pilot',
        widgetStates: availableDashboardWidgets.map(w => ({
          ...w,
          size: w.type === 'ai' ? ('full' as const) : ('sm' as const)
        }))
      }
    ];
  });

  const [layoutColumns, setLayoutColumns] = useState<number>(12); // column footprint (out of 12 grid segments)
  const [layoutCompactMode, setLayoutCompactMode] = useState<boolean>(false);
  const [layoutBorderRadius, setLayoutBorderRadius] = useState<'none' | 'md' | 'xl' | '2xl'>('xl');
  const [crossRolePreview, setCrossRolePreview] = useState<UserRole | null>(null);

  // Live simulation tick setup
  const [liveTick, setLiveTick] = useState<number>(0);
  const [isLiveSimulationActive, setIsLiveSimulationActive] = useState<boolean>(true);

  useEffect(() => {
    localStorage.setItem('saved_layouts', JSON.stringify(savedLayouts));
  }, [savedLayouts]);

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Live update ticker ticker simulation
  useEffect(() => {
    if (!isLiveSimulationActive) return;
    const interval = setInterval(() => {
      setLiveTick(prev => prev + 1);
      
      // Periodically trigger a subtle mock dashboard notification to display dynamic nature
      if (Math.random() > 0.8) {
        // Randomly simulate a change
        addToast(
          'Telemetry Live stream Update',
          'Dynamic metric data tick synchronized with general Pacific ledger database successfully.',
          'success'
        );
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [isLiveSimulationActive]);

  // Sync state initially
  useEffect(() => {
    // By default, if the app loaded, let's set an initial user when logged in
    const defaultUser = systemUsersList.find(u => u.role === 'SchoolAdmin') || systemUsersList[0];
    setCurrentUserInternal(defaultUser);
  }, []);

  const setTenant = (tenantId: string) => {
    const fresh = tenants.find(t => t.id === tenantId);
    if (fresh) {
      setCurrentTenant(fresh);
      addToast('Tenant Switched', `Now operating under workspace: ${fresh.name}`, 'info');
    }
  };

  const addTenant = (tenant: Tenant) => {
    setTenants(prev => [...prev, tenant]);
    if (!tenantsList.some(t => t.id === tenant.id)) {
      tenantsList.push(tenant);
    }
  };

  const setCurrentUser = (user: User | null) => {
    setCurrentUserInternal(user);
    if (user) {
      setIsAuthenticated(true);
      setActiveModuleId('dashboard');
    } else {
      setIsAuthenticated(false);
    }
  };

  const switchRole = (role: UserRole) => {
    const matchingUser = systemUsersList.find(u => u.role === role);
    if (matchingUser) {
      setCurrentUserInternal(matchingUser);
      setActiveModuleId('dashboard');
      addToast('Identity Assumed', `Acting as ${matchingUser.name} (${role})`, 'success');
    }
  };

  const toggleWidget = (widgetId: string) => {
    setActiveWidgets(prev =>
      prev.map(w => {
        if (w.id === widgetId || w.widgetId === widgetId) {
          return {
            ...w,
            config: {
              ...w.config,
              disabled: !w.config.disabled,
            },
          };
        }
        return w;
      })
    );
    const widget = activeWidgets.find(w => w.id === widgetId || w.widgetId === widgetId);
    const isNowDisabled = widget ? !widget.config.disabled : false;
    addToast('Dashboard Configured', `${widget?.title || 'Widget'} has been ${isNowDisabled ? 'hidden' : 'displayed'}.`, 'info');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => (n.id === id ? { ...n, read: true } : n)));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    addToast('Success', 'All current notifications marked read.', 'info');
  };

  const clearNotifications = () => {
    setNotifications([]);
    addToast('Alert Center', 'Notifications bank cleared.', 'info');
  };

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  const addToast = (title: string, message: string, type: 'info' | 'success' | 'warn' | 'error' = 'info') => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
    setToasts(prev => [...prev, { id, title, message, type }]);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
      removeToast(id);
    }, 5000);
  };

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Custom data manipulations
  const addFeeInvoice = (invoice: FeeInvoice) => {
    setFeeInvoices(prev => [invoice, ...prev]);
    addToast('Ledger Entry Drafted', `Invoice ${invoice.id} for ${invoice.studentName} created.`, 'success');
  };

  const addWellnessRecord = (record: StudentWellnessRecord) => {
    setWellnessRecords(prev => [record, ...prev]);
    addToast('Record Logged', `Support tracking created for student ${record.studentName}.`, 'success');
  };

  const addCurriculumResource = (resource: CurriculumResource) => {
    setCurriculumResources(prev => [resource, ...prev]);
    addToast('Curriculum Indexed', `Resource listed: ${resource.topic}`, 'success');
  };

  const updateResourceStatus = (id: string, status: 'draft' | 'under-review' | 'approved') => {
    setCurriculumResources(prev =>
      prev.map(r => (r.id === id ? { ...r, status } : r))
    );
    addToast('Syllabus Audit Status Upgraded', `Resource transitioned to state: ${status}`, 'info');
  };

  const reorderWidget = (widgetId: string, direction: 'up' | 'down') => {
    setActiveWidgets(prev => {
      const index = prev.findIndex(w => w.id === widgetId || w.widgetId === widgetId);
      if (index === -1) return prev;
      const targetIndex = direction === 'up' ? index - 1 : index + 1;
      if (targetIndex < 0 || targetIndex >= prev.length) return prev;
      
      const nextWidgets = [...prev];
      const temp = nextWidgets[index];
      nextWidgets[index] = nextWidgets[targetIndex];
      nextWidgets[targetIndex] = temp;
      
      addToast('Layout Shuffled', `Moved "${temp.title}" ${direction === 'up' ? 'higher font-bold' : 'lower font-bold'} in visual position stack.`, 'success');
      return nextWidgets;
    });
  };

  const resizeWidget = (widgetId: string, size: 'sm' | 'md' | 'lg' | 'full') => {
    setActiveWidgets(prev =>
      prev.map(w => {
        if (w.id === widgetId || w.widgetId === widgetId) {
          addToast('Widget Resized', `Set footprint of "${w.title}" to ${size.toUpperCase()}.`, 'info');
          return { ...w, size };
        }
        return w;
      })
    );
  };

  const saveLayout = (name: string) => {
    const freshLayout = {
      id: `lay-${Date.now()}`,
      name,
      widgetStates: activeWidgets.map(w => ({ ...w }))
    };
    setSavedLayouts(prev => [freshLayout, ...prev]);
    addToast('Layout Saved Successfully', `Preset "${name}" registered into your persistent browser storage profiles.`, 'success');
  };

  const loadLayout = (layoutId: string) => {
    const blueprint = savedLayouts.find(l => l.id === layoutId);
    if (blueprint && Array.isArray(blueprint.widgetStates)) {
      setActiveWidgets(blueprint.widgetStates.map(w => ({ ...w })));
      addToast('Layout Preset Applied', `Loaded dashboard parameters from blueprint "${blueprint.name}".`, 'success');
    }
  };

  const deleteLayout = (layoutId: string) => {
    setSavedLayouts(prev => prev.filter(l => l.id !== layoutId));
    addToast('Preset Removed', 'Layout fingerprint removed from list.', 'info');
  };

  const resetLayouts = () => {
    setActiveWidgets(availableDashboardWidgets.map(w => ({ ...w })));
    addToast('Dashboard Reset Defaulted', 'All widgets resized, reordered, and enabled state reset successfully.', 'info');
  };

  return (
    <AppContext.Provider
      value={{
        tenants,
        addTenant,
        currentTenant,
        setTenant,
        currentUser,
        setCurrentUser,
        switchRole,
        activeModuleId,
        setActiveModuleId,
        sidebarCollapsed,
        setSidebarCollapsed,
        searchQuery,
        setSearchQuery,
        notifications,
        markNotificationRead,
        markAllNotificationsRead,
        clearNotifications,
        activeWidgets,
        toggleWidget,
        addToast,
        toasts,
        removeToast,
        theme,
        toggleTheme,
        
        feeInvoices,
        addFeeInvoice,
        wellnessRecords,
        addWellnessRecord,
        curriculumResources,
        addCurriculumResource,
        updateResourceStatus,
        
        roleModules,
        setRoleModules,
        roleWidgets,
        setRoleWidgets,
        rolePermissions,
        setRolePermissions,

        isAuthenticated,
        setIsAuthenticated,
        isTenantSelected,
        setIsTenantSelected,

        // Dashboard layout settings mappings
        reorderWidget,
        resizeWidget,
        saveLayout,
        loadLayout,
        resetLayouts,
        savedLayouts,
        deleteLayout,
        liveTick,
        isLiveSimulationActive,
        setIsLiveSimulationActive,
        layoutColumns,
        setLayoutColumns,
        layoutCompactMode,
        setLayoutCompactMode,
        layoutBorderRadius,
        setLayoutBorderRadius,
        crossRolePreview,
        setCrossRolePreview,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppState must be used inside an AppStateProvider');
  }
  return context;
};
