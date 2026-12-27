import type {ConnectionState, ProviderSession} from '@tensorpass/aiconnect';

export const scenarios = {
  guest:'Guest · 3 left',
  limit:'Guest limit reached',
  missing:'No Wallet',
  installed:'Wallet installed',
  pending:'Connecting',
  connected:'Connected',
  denied:'Access denied',
  closed:'Window closed',
  error:'Provider error',
};
export type Scenario = keyof typeof scenarios;

// Never hand a preview conversation to a live provider.
const offline:ProviderSession = {
  providerId:'preview', model:'example',
  async chat(){throw new Error('Preview is offline')}
};
export function previewState(key:Scenario, left:number, provider:string):ConnectionState {
  switch(key){
    case 'limit':return {status:'noWallet',free:{left:0,ended:'free_used'}};
    case 'missing':return {status:'noWallet'};
    case 'installed':return {status:'disconnected'};
    case 'pending':return {status:'connecting'};
    case 'connected':return {status:'connected',providerName:provider,session:offline};
    case 'closed':return {status:'error',reason:'closed',message:'Window closed'};
    case 'denied':return {status:'error',reason:'declined',message:'Access denied'};
    default:return {status:'noWallet',free:{left,session:offline}};
  }
}

// Fixed example for previewing a long answer without using guest credits.
export const exampleMatch = {
  question: "We are looking for a Product Designer to design mobile applications and AI-powered interfaces.\n\nRequirements:\n- Experience with mobile UX and interaction design\n- User research and usability testing\n- Interactive prototyping\n- Simplifying complex workflows\n- Collaboration with developers\n- Experience with design systems\n\nWhich projects demonstrate these skills?",
  answer: "Here's how the portfolio maps to your requirements, in order of relevance:\n\n**Smart scenarios (2024, shipped mobile feature)**\n- *Simplifying complex workflows*: translated technical automation logic into a guided When–Then flow with a clear review step before saving.\n- *Mobile UX and interaction design*: designed the end-to-end flow and mobile components for conditions, schedules and actions.\n\n**Weather integration for Yandex Maps (concept, not shipped)**\n- *User research and usability testing*: guided the project through the full Double Diamond — user interviews, competitor benchmarking, hypotheses, wireframes and usability testing with five participants.\n- *Interactive prototyping*: built a clickable prototype of weather layers, route hints and a time-aware route forecast.\n\n**Notifications (2024, shipped with measurable outcome)**\n- *Collaboration*: worked with stakeholders, the product owner and users (and with engineers on the push-notification workflow).\n- *Impact*: cut time to send payment reminders from 90–120 minutes to 12 minutes, validated with a clickable prototype before handoff.\n\n**Gaps to flag honestly:**\n- No explicit design-system experience appears in the portfolio. The closest evidence is the wall tablet project, where I defined the information architecture and designed modular dashboard components — but that's component design, not a documented design system.\n- Weather integration is a concept; shipped mobile work is covered by Smart scenarios and Notifications.\n- I wouldn't assume shipped iOS and Android experience beyond what these projects show.\n\nWould you like me to go deeper on any of these?",
  ids: ['smart-scenarios','weather-integration','notifications']
};
