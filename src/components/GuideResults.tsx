import {marked,type Token,type Tokens} from 'marked';
import type {ReactNode} from 'react';
import {ArrowDown,ArrowUpRight} from 'lucide-react';
import {Link} from 'react-router-dom';

const evidence: Record<string,[string,string]> = {
 'smart-scenarios':['Smart scenarios','Mobile UX · Triggers, schedules and device actions'],
 'weather-integration':['Yandex Maps · Concept','Research · Clickable prototype tested with five participants'],
 notifications:['Notifications','Workflow design · Reminder time cut from 90–120 to 12 minutes'],
 'wall-tablet':['Wall tablet','Dashboard design · Shared smart home controls']
};

export function Matches({ids,show,close}:{ids:string[];show?:(ids:string[])=>void;close:()=>void}){
 if(!ids.length)return null;
 const label=ids.length===1?'matching project':ids.length+' matching projects';
 return <div className="g-picks">
  {ids.map((id,i)=><Link className="g-pick" key={id} to={'/case/'+id} onClick={close}>
    <span aria-hidden="true">0{i+1}</span>
    <div>{evidence[id][0]}<small>{evidence[id][1]}</small></div><ArrowUpRight size={16}/>
  </Link>)}
  {show&&<button className="g-view" onClick={()=>show(ids)}>View {label}<ArrowDown size={16}/></button>}
 </div>
}

// Ignore model-provided URLs. Link only known case names to local routes.
const caseTitles:[RegExp,string][]=[
 [/^(?:\d+[.)]\s*)?smart (?:home )?scenarios\b/i,'smart-scenarios'],
 [/^(?:\d+[.)]\s*)?(?:weather (?:integration )?(?:for |in )?)?yandex maps\b/i,'weather-integration'],
 [/^(?:\d+[.)]\s*)?notifications\b/i,'notifications'],
 [/^(?:\d+[.)]\s*)?wall[ -](?:mounted[ -])?tablet\b/i,'wall-tablet']
];

export function Answer({value,close}:{value:string;close:()=>void}){
 function renderTokens(tokens:Token[]):ReactNode {
 return tokens.map((token,i)=>{
  const children=()=>renderTokens('tokens' in token?token.tokens??[]:[]);
  if(token.type==='heading'||token.type==='strong'||token.type==='link'){
   const id=caseTitles.find(([pattern])=>pattern.test(token.text.trim()))?.[1];
   if(id){
    const title=<Link to={'/case/'+id} className="g-case-title" onClick={close} key={i}>{token.text}<ArrowUpRight aria-hidden="true" size={16}/></Link>;
    return token.type==='heading'?<h3 key={i}>{title}</h3>:title;
   }
  }
  switch(token.type){
   case 'space':case 'def':return null;
   case 'heading':return <h3 key={i}>{children()}</h3>;
   case 'paragraph':return <p key={i}>{children()}</p>;
   case 'strong':return <strong key={i}>{children()}</strong>;
   case 'em':return <em key={i}>{children()}</em>;
   case 'del':return <del key={i}>{children()}</del>;
   case 'br':return <br key={i}/>;
   case 'hr':return <hr key={i}/>;
   case 'blockquote':return <blockquote key={i}>{children()}</blockquote>;
   case 'list':{
    const items=token.items.map((item:Tokens.ListItem,j:number)=><li key={j}>{renderTokens(item.tokens)}</li>);
    return token.ordered?<ol key={i} start={Number(token.start)||1}>{items}</ol>:<ul key={i}>{items}</ul>;
   }
   case 'table':return <div key={i} className="g-table"><table><tbody>
    {[token.header,...token.rows].map((row:Tokens.TableCell[],j)=><tr key={j}>{row.map((cell,k)=><td key={k}>{renderTokens(cell.tokens)}</td>)}</tr>)}
   </tbody></table></div>;
   case 'link':return <span key={i}>{children()}</span>;
   case 'text':return token.tokens?children():token.text;
   default:return 'text' in token?token.text:token.raw;
  }
 });
}

 return <div className="g-answer">{renderTokens(marked.lexer(value,{gfm:true,breaks:true}))}</div>
}

export function Question({value}:{value:string}){
 if(value.length<=160&&value.split('\n').length<=3)return <b className="g-prompt">{value}</b>;
 return <details className="g-prompt-long">
   <summary>Full question</summary>
   <p>{value}</p>
 </details>
}

export const failures:Record<string,string>={
 free_refused:'Guest access was declined. Use another connection to ask your question',
 free_busy:'Guest AI is busy. Try again later or use another connection',
 free_used:'No guest answers left',
 free_week_used:'Your weekly TensorPass allowance is used up. Try again next week or switch accounts',
 account_signed_out:'Your session ended. Sign in again to continue',
 account_key_invalid:'Check your API key in your account settings',
 account_no_credit:'Your provider balance is empty. Add credits or switch accounts',
 account_limit:'Your provider’s usage limit has been reached. Try again later or switch accounts',
 account_removed:'This account was removed. Choose another account in AI Wallet',
 wallet_locked:'Unlock AI Wallet in your browser, then try again',
 wallet_not_set_up:'Finish setting up AI Wallet, then reconnect',
 no_account:'Add an account in AI Wallet, then reconnect',
 wallet_stopped:'Open AI Wallet and reconnect',
 wallet_updated:'Reload this page to use the updated AI Wallet',
 site_not_connected:'Reconnect this site in AI Wallet',
 approval_needed:'Approve this site in AI Wallet to continue',
 conversation_too_long:'Try a shorter question or job description',
 provider_down:'The AI provider is temporarily unavailable. Try sending again later',
 provider_unreachable:'Couldn’t reach the AI provider. Check your connection and try again',
 provider_refused:'The provider declined this request. Try rephrasing your question',
 model_unavailable:'This model is unavailable. Choose another model with your provider',
 plan_inactive:'This plan is inactive. Check your plan or switch accounts',
 plan_budget_spent:'Your plan’s usage limit has been reached. Try again later or switch accounts',
 plan_level_not_included:'This model is outside your plan. Choose another model',
 answer_interrupted:'The answer was interrupted. Send your question again',
 site_busy:'The site is busy. Try again shortly',
 site_daily_limit:'This site has reached its daily AI limit. Try again tomorrow',
 site_tools_failed:'Project selection failed. Try a shorter question'
};
