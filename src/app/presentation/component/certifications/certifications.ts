import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { ScrollRevealDirective } from '../../directive/scroll-reveal.directive';
import { TranslatePipe } from '../../../i18n/translate.pipe';
import { CertEntry } from '../../../domain/interfaces/i-cert-entry.interface';
import { LanguageEntry } from '../../../domain/interfaces/i-language-entry.interface';

@Component({
  selector: 'app-certifications',
  imports: [MatIconModule, ScrollRevealDirective, TranslatePipe],
  templateUrl: './certifications.html',
  styleUrl: './certifications.scss',
})
export class CertificationsComponent {
  marketCerts: CertEntry[] = [
    { id: 'awsCloudAssociate', name: 'AWS Cloud Associate', inProgress: true },
    {
      id: 'angularL2CD',
      name: 'Level 3 - Senior Angular Developer - Certificates.dev',
      inProgress: true,
    },

    {
      id: 'angularL2CD',
      name: 'Mid-Level Angular Developer - Certificates.dev',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'spring',
      name: 'Spring Certified Professional 2024 — 2V0-72.22',
      year: '2026',
      inProgress: false,
    },
    { id: 'awsCloudPractitioner', name: 'AWS Cloud Practitioner', year: '2026', inProgress: false },
    {
      id: 'angularL1CD',
      name: 'Junior Angular Developer - Certificates.dev',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'oracle808',
      name: 'Oracle Certified Associate, Java SE 8 Programmer — 1Z0-808',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'oracle811',
      name: 'Oracle Java Certified Foundations Associate — 1Z0-811',
      year: '2026',
      inProgress: false,
    },

    { id: 'az900', name: 'Microsoft Azure Fundamentals — AZ-900', year: '2023', inProgress: false },
  ];

  aiCerts: CertEntry[] = [
    {
      id: 'anthropic1',
      name: 'Anthropic Academy Claude Certified Associate – Foundations',
      inProgress: true,
    },
    { id: 'gh300', name: 'GitHub GH-300', inProgress: true },
    {
      id: 'OpenAIFoundations',
      name: 'AI Foundations by OpenAI Academy',
      year: '2026',
      inProgress: false,
    },
    { id: 'ActivateAI', name: 'ACTIVATE AI Foundation Badge', year: '2026', inProgress: false },
    { id: 'agenticFullStack', name: 'Agentic Java Developer', year: '2026', inProgress: false },
    {
      id: 'aiConcepts',
      name: 'Introduction to generative AI concepts, Microsoft',
      year: '2025',
      inProgress: false,
    },
    {
      id: 'angularBasicHR',
      name: 'Introduction to machine learning concepts, Microsoft',
      year: '2025',
      inProgress: false,
    },
    {
      id: 'javascriptIntermediateHR',
      name: 'Introduction to AI concepts, Microsoft',
      year: '2025',
      inProgress: false,
    },
  ];
  freeCerts: CertEntry[] = [
    {
      id: 'angularIntermediateHR',
      name: 'Angular (Intermidiate) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'angularBasicHR',
      name: 'Angular (Basic) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'javascriptIntermediateHR',
      name: 'Javascript (Intermediate) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'javascriptBasicHR',
      name: 'Javascript (Basic) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'javaBasicHR',
      name: 'Java (Basic) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'cssBasicHR',
      name: 'CSS (Basic) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'SQLBasicHR',
      name: 'SQL (Basic) Developer - Hacker Rank',
      year: '2026',
      inProgress: false,
    },
  ];
  industryCerts: CertEntry[] = [
    {
      id: 'cardsL2',
      name: 'Capgemini L2 Industry Certification - Global Banking, Capgemini',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'cardsL1',
      name: 'Level 1: Beginners Modules for Cards, Next',
      year: '2026',
      inProgress: false,
    },
    {
      id: 'banking1',
      name: 'Capgemini L1 Industry Certification - Global Banking, Capgemini',
      year: '2026',
      inProgress: false,
    },
    { id: 'aspiring', name: 'Aspiring Architecture — L0', year: '2025', inProgress: false },
  ];

  languages: LanguageEntry[] = [
    { name: 'Portuguese', level: 'Native', flag: '🇧🇷' },
    { name: 'English', level: 'B2', flag: '🇺🇸' },
    { name: 'Spanish', level: 'A1', flag: '🇪🇸' },
  ];
}
