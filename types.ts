import React from 'react';

export enum ModuleType {
    NEXUS_BI = 'Nexus BI',
    PREDICTIVE_FLOW = 'Predictive Flow',
    CAMPAIGN_PILOT = 'Campaign Pilot',
    HORIZON_SCAN = 'Horizon Scan',
    DATA_NUCLEUS = 'Data Nucleus',
    NEURAL_FORGE = 'Neural Forge'
}

export interface NavItem {
    id: ModuleType;
    label: string;
    icon: React.ElementType;
    description: string;
}

export interface ChatMessage {
    id: string;
    role: 'user' | 'ai';
    text: string;
    timestamp: Date;
}

export interface TrendItem {
    trend: string;
    impact: string;
    probability: string;
}