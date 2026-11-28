import { useMemo, useState } from 'react';
import manual from '../../docs/manual.md?raw';
import manualEn from '../../docs/manual.en.md?raw';
import manualIt from '../../docs/manual.it.md?raw';
import {useLanguage,translateText} from '../core/i18n';
import {ConnectivityDiagram,SuboptimalRoutesDiagram} from './CalculationHelp';
import '../calculation-help.css';
import '../exchange-export.css';
import '../help.css';

type HelpBlock = { type: 'h1' | 'h2' | 'h3' | 'p' | 'ol' | 'ul'; text?: string; items?: string[] };

function inlineText(text: string) {
  return text.replace(/\*\*/g, '').replace(/`([^`]+)`/g, '$1').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');
}

export function parseHelpDocument(source: string): HelpBlock[] {
  const blocks: HelpBlock[] = [];
  let list: HelpBlock | null = null;
  const finishList = () => { if (list) blocks.push(list); list = null; };
  for (const rawLine of source.split('\n')) {
    const line = rawLine.trim();
    if (!line) { finishList(); continue; }
    if (line.startsWith('### ')) { finishList(); blocks.push({ type: 'h3', text: inlineText(line.slice(4)) }); continue; }
    if (line.startsWith('# ')) { finishList(); blocks.push({ type: 'h1', text: inlineText(line.slice(2)) }); continue; }
    if (line.startsWith('## ')) { finishList(); blocks.push({ type: 'h2', text: inlineText(line.slice(3)) }); continue; }
    const ordered = line.match(/^\d+\.\s+(.+)$/);
    const unordered = line.match(/^-\s+(.+)$/);
    if (ordered || unordered) {
      const type = ordered ? 'ol' : 'ul';
      if (!list || list.type !== type) { finishList(); list = { type, items: [] }; }
      list.items?.push(inlineText((ordered ?? unordered)![1]));
      continue;
    }
    finishList();
    blocks.push({ type: 'p', text: inlineText(line) });
  }
  finishList();
  return blocks;
}

export function HelpControl() {
  const [open, setOpen] = useState(false),language=useLanguage(),en=language==='en',it=language==='it';
  const blocks = useMemo(() => parseHelpDocument(en?manualEn:it?manualIt:manual), [language]);
  return <>
    <button onClick={() => setOpen(true)}>Ayuda</button>
    {open && <section className="exchange-backdrop">
      <div className="exchange-dialog help-dialog" role="dialog" aria-modal="true" aria-label={en?'ViaSpania help manual':it?'Manuale di ViaSpania':translateText('Manual de ayuda de ViaSpania',language)}>
        <header><div className="help-header-brand"><img src="/viaspania-logo.svg" alt="" aria-hidden="true"/><b>{en?'Help':it?'Aiuto':translateText('Ayuda',language)}</b></div><button aria-label={en?'Close help':it?'Chiudi la guida':translateText('Cerrar ayuda',language)} onClick={() => setOpen(false)}>×</button></header>
        <div className="exchange-body help-body">{blocks.map((block, index) => {
          if (block.type === 'h1') return <h2 key={index}>{block.text}</h2>;
          if (block.type === 'h2') return <h3 key={index}>{block.text}</h3>;
          if (block.type === 'h3') {
            const heading=block.text??'';
            const connectivity=['Conectividad','Connectivity','Connettività'].includes(heading);
            const alternatives=['Alternativas subóptimas','Sub-optimal alternatives','Alternative subottimali'].includes(heading);
            return <div key={index}><h4>{heading}</h4>{connectivity&&<div className="help-connectivity-diagrams">{([4,8,16] as const).map(count=><figure key={count}><figcaption>{count} {translateText('vecinos',language)}</figcaption><ConnectivityDiagram count={count}/></figure>)}</div>}{alternatives&&<SuboptimalRoutesDiagram/>}</div>;
          }
          if (block.type === 'ol') return <ol key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ol>;
          if (block.type === 'ul') return <ul key={index}>{block.items?.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>;
          if (block.type === 'p') return <p key={index}>{block.text}</p>;
          return null;
        })}</div>
      </div>
    </section>}
  </>;
}
