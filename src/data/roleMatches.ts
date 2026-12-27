const mobile = /\b(mobile|ios|android|iphone)\b|мобильн/i;
const research = /research|usability|test.{0,35}users|user testing|исследован|тестирован/i;
const systems = /design systems?|component|дизайн[ -]?систем|компонент/i;
const handoff = /engineers?|developers?|handoff|разработчик/i;
const evidence = [
 {id:'smart-scenarios', rules:[mobile,systems,/automation|interaction design|автоматизац/i], reason:'Mobile components for conditions, schedules and actions in a smart home app.'},
 {id:'weather-integration', rules:[research,mobile,/prototyp|прототип/i], reason:'A mobile concept tested with five participants using an interactive prototype.'},
 {id:'notifications', rules:[handoff,/workflow|notifications|уведомлен|b2b|admin panel|business impact/i], reason:'Collaboration with engineers on targeted reminders reduced sending time to 12 minutes.'},
 {id:'wall-tablet', rules:[/tablet|dashboard|планшет|дашборд|intercom/i],reason:'A wall-mounted dashboard designed for shared controls and at-a-glance readability.'}
];

export function roleMatches(text:string){
 if(!/job description|ваканси|требования|обязанности|what you will do|who you are|responsibilities|requirements|we.re hiring|we are looking for/i.test(text)
    && !(text.length>150 && /designer|дизайнер/i.test(text)))return [];
 return evidence.map(item=>({...item,score:item.rules.filter(rule=>rule.test(text)).length}))
   .filter(item=>item.score>0).sort((a,b)=>b.score-a.score).slice(0,3);
}
