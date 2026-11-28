import {useEffect} from 'react';
import {CALCULATION_MODE_HELP,MODEL_HELP,type CalculationHelpMode} from '../core/calculationHelp';
import {CALCULATION_MODE_HELP_EN,MODEL_HELP_EN,MODEL_FORMULAS_EN} from '../core/calculationHelp.en';
import {MODELS,TERRAIN_MULTIPLIER_APPLICABLE} from '../core/costModels';
import {useLanguage,translateText} from '../core/i18n';
import type {ModelId} from '../types';
import '../calculation-help.css';

type Props={mode:CalculationHelpMode;model?:never;onClose:()=>void}|{mode?:never;model:ModelId;onClose:()=>void;icContext?:'paths'|'off-path'};

export function ProfileHelp({model,onClose,icContext='paths'}:{model:ModelId;onClose:()=>void;icContext?:'paths'|'off-path'}){
  return <CalculationHelp model={model} onClose={onClose} icContext={icContext}/>;
}

export function SuboptimalRoutesHelp({mode,onClose}:{mode:'ruta'|'multirruta';onClose:()=>void}){
  const language=useLanguage();
  useEffect(()=>{const close=(event:KeyboardEvent)=>event.key==='Escape'&&onClose();window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[onClose]);
  const text=mode==='multirruta'
    ?'Muestra otras opciones para recorrer los puntos en el orden indicado. Son algo menos eficientes que el itinerario de menor coste, pero permiten comparar recorridos posibles.'
    :'Muestra otros recorridos posibles entre los puntos. Son algo menos eficientes que la ruta de menor coste, pero permiten ver otras opciones para desplazarse por la zona.';
  const searchText='Durante la búsqueda se penalizan las celdas ya recorridas para explorar un trazado distinto.';
  const separationText='las conexiones que tocan celdas de rutas anteriores multiplican su coste por 10 (baja), 33,3 (media) o 100 (alta). Cuanto mayor el multiplicador, más se evitan esos trazados. Solo se aplica durante la búsqueda; el coste final se calcula sin esta penalización.';
  return <section className="calculation-help-overlay" role="dialog" aria-modal="true" aria-labelledby="suboptimal-help-title">
    <div className="calculation-help-window"><header><div><h2 id="suboptimal-help-title">{translateText('Rutas subóptimas',language)}</h2></div><button type="button" aria-label={translateText('Cerrar ayuda de cálculos',language)} onClick={onClose}>×</button></header>
      <div className="calculation-help-body suboptimal-help-body"><section><p>{translateText(text,language)} {translateText(searchText,language)}</p><p><b>{translateText('Separación',language)}:</b> {translateText(separationText,language)}</p><SuboptimalRoutesDiagram/></section></div>
    </div>
  </section>;
}

export function CriticalSlopeHelp({onClose}:{onClose:()=>void}){
  const language=useLanguage();
  useEffect(()=>{const close=(event:KeyboardEvent)=>event.key==='Escape'&&onClose();window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[onClose]);
  const english=language==='en',italian=language==='it';
  const title=english?'Critical slope · vehicle':italian?'Pendenza critica · veicolo':'Pendiente crítica · vehículo';
  const intro=english?'This value is a reference for when a route may start favouring a longer, gentler path over a direct, steeper one. It is not the maximum slope a vehicle can climb.':italian?'Questo valore indica quando il modello può iniziare a preferire un percorso più lungo e meno ripido a uno diretto e più ripido. Non è la pendenza massima superabile da un veicolo.':'Este valor indica cuándo el modelo puede empezar a preferir una ruta más larga y suave frente a otra directa y más inclinada. No es la pendiente máxima que puede subir un vehículo.';
  const range=english?'The default is 10%. The model literature gives 8–16% as a typical range. The scenarios below are starting points for analysis, not engineering or safety limits.':italian?'Il valore predefinito è 10%. La letteratura del modello indica 8–16% come intervallo tipico. Gli scenari seguenti sono punti di partenza per l’analisi, non limiti ingegneristici o di sicurezza.':'El valor inicial es 10 %. La bibliografía del modelo da 8–16 % como intervalo habitual. Los escenarios siguientes son puntos de partida para el análisis, no límites de diseño ni de seguridad.';
  const effect=english?'At the selected critical slope, this formula doubles the cost relative to flat ground. A higher setting reduces the penalty applied to a given slope. Actual passability also depends on vehicle, surface, grade length and conditions.':italian?'Alla pendenza critica selezionata, la formula raddoppia il costo rispetto al terreno pianeggiante. Un valore più alto riduce la penalità applicata alla stessa pendenza. La percorribilità reale dipende anche dal veicolo, dal fondo, dalla lunghezza e dalle condizioni.':'En la pendiente crítica elegida, la fórmula duplica el coste respecto al terreno llano. Un valor más alto reduce la penalización aplicada a una misma pendiente. La transitabilidad real también depende del vehículo, el firme, la longitud de la rampa y las condiciones.';
  const scenarios=english?[
    ['General / unknown roads','10% · Keep the default when there is no specific evidence; compare with 8% and 16%.'],
    ['Mountain roads','12–16% · Explore a higher threshold where the study represents established mountain routes and gentler detours are less plausible.'],
    ['Forest roads · sustained grades','8–12% · A cautious starting range for routes used by loaded vehicles; test the actual vehicle and surface context.'],
    ['Forest roads · short steep pitches','12–16% · Consider only when short steep sections are part of the network; the model does not represent pitch length or direction.'],
  ]:italian?[
    ['Strade generiche o sconosciute','10% · Mantieni il valore predefinito se non ci sono dati specifici; confronta anche 8% e 16%.'],
    ['Strade di montagna','12–16% · Prova una soglia più alta quando lo studio rappresenta percorsi montani esistenti e le deviazioni più dolci sono meno plausibili.'],
    ['Strade forestali · pendenze sostenute','8–12% · Intervallo iniziale prudente per percorsi usati da veicoli carichi; considera il veicolo e il fondo reali.'],
    ['Strade forestali · brevi tratti ripidi','12–16% · Valutalo solo se la rete comprende brevi tratti ripidi; il modello non rappresenta la lunghezza o la direzione del tratto.'],
  ]:[
    ['Caminos genéricos o desconocidos','10 % · Mantén el valor inicial si no tienes datos específicos; compara también 8 % y 16 %.'],
    ['Caminos de montaña','12–16 % · Prueba un umbral más alto si el estudio representa rutas de montaña existentes y son menos plausibles los desvíos suaves.'],
    ['Caminos forestales · rampas sostenidas','8–12 % · Rango inicial prudente para rutas de vehículos cargados; considera el vehículo y el firme reales.'],
    ['Caminos forestales · tramos cortos muy inclinados','12–16 % · Considéralo solo si la red incluye tramos cortos empinados; el modelo no representa su longitud ni el sentido de circulación.'],
  ];
  const modelReference=english?'Herzog, I. (2014). “Slope-dependent cost functions.” In Least-cost Paths – Some Methodological Issues. Internet Archaeology, 36. DOI: 10.11141/ia.36.5.':italian?'Herzog, I. (2014). “Slope-dependent cost functions.” In Least-cost Paths – Some Methodological Issues. Internet Archaeology, 36. DOI: 10.11141/ia.36.5.':'Herzog, I. (2014). «Slope-dependent cost functions». En Least-cost Paths – Some Methodological Issues. Internet Archaeology, 36. DOI: 10.11141/ia.36.5.';
  const forestReference=english?'Fannin, R. J. & Lorbach, J. (2007). Forest Road Engineering in Mountainous Terrain. FAO.':italian?'Fannin, R. J. & Lorbach, J. (2007). Forest Road Engineering in Mountainous Terrain. FAO.':'Fannin, R. J. y Lorbach, J. (2007). Forest Road Engineering in Mountainous Terrain. FAO.';
  const albertiReference='Alberti, G. (2019). “movecost: An R package for calculating accumulated slope-dependent anisotropic cost-surfaces and least-cost paths.” SoftwareX, 10, 100331. DOI: 10.1016/j.softx.2019.100331.';
  return <section className="calculation-help-overlay" role="dialog" aria-modal="true" aria-labelledby="critical-slope-help-title"><div className="calculation-help-window"><header><div><h2 id="critical-slope-help-title">{title}</h2></div><button type="button" aria-label={translateText('Cerrar ayuda de cálculos',language)} onClick={onClose}>×</button></header><div className="calculation-help-body"><section className="calculation-model-help"><p>{intro}</p><p>{range}</p><ul>{scenarios.map(([scenario,value])=><li key={scenario}><b>{scenario}:</b> {value}</li>)}</ul><p>{effect}</p><p>{english?'For forest-road context, published maximum grades vary by road class, vehicle, direction and whether a grade is sustained or a short pitch; do not treat those maxima as this model parameter.':italian?'Per le strade forestali, i massimi pubblicati variano in base alla classe stradale, al veicolo, alla direzione e alla durata della pendenza; non interpretarli come valori di questo parametro.':'En caminos forestales, los máximos publicados varían según la clase de camino, el vehículo, el sentido y si la rampa es sostenida o corta; no los tomes como valores equivalentes a este parámetro.'}</p><h4>{english?'References':italian?'Riferimenti bibliografici':'Referencias bibliográficas'}</h4><p className="calculation-help-reference">{modelReference}</p><p className="calculation-help-reference">{forestReference}</p><p className="calculation-help-reference">{albertiReference}</p></section></div></div></section>;
}

export function SuboptimalRoutesDiagram(){
  const language=useLanguage();
  const grids=[{x:12,title:'Ruta de menor coste'},{x:278,title:'Nueva alternativa'}];
  const gridPoints=(offset:number)=>Array.from({length:4},(_,row)=>Array.from({length:6},(_,col)=>[offset+18+col*38,24+row*32] as const)).flat();
  const optimal=[[30,120],[68,88],[106,88],[144,56],[182,56],[220,24]];
  const alternative=[[296,120],[334,120],[372,88],[410,120],[448,88],[486,24]];
  const polyline=(points:readonly number[][])=>points.map(point=>point.join(',')).join(' ');
  return <figure className="suboptimal-routes-diagram"><svg viewBox="0 0 520 150" role="img" aria-label={translateText('Esquema de la ruta de menor coste y una alternativa',language)}>
    {grids.map(grid=><g key={grid.title} className="suboptimal-grid"><text x={grid.x+4} y="12">{translateText(grid.title,language)}</text>{gridPoints(grid.x).map(([x,y],index)=><circle key={index} cx={x} cy={y} r="2.2"/> )}</g>)}
    <polyline className="suboptimal-optimal-path" points={polyline(optimal)}/>
    <polyline className="suboptimal-previous-path" points={polyline(optimal.map(([x,y])=>[x+266,y]))}/>
    <polyline className="suboptimal-alternative-path" points={polyline(alternative)}/>
    {[optimal[0],optimal.at(-1)!,alternative[0],alternative.at(-1)!].map(([x,y],index)=><circle key={index} className="suboptimal-endpoint" cx={x} cy={y} r="5"/>)}
  </svg><figcaption><span><i className="suboptimal-legend-optimal"/>{translateText('Ruta de menor coste',language)}</span><span><i className="suboptimal-legend-used"/>{translateText('Ruta ya calculada',language)}</span><span><i className="suboptimal-legend-alternative"/>{translateText('Nueva alternativa',language)}</span></figcaption></figure>;
}

const CONNECTIVITY_TARGETS:Record<4|8|16,readonly [number,number][]>= {
  4:[[-1,0],[1,0],[0,-1],[0,1]],
  8:[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]],
  16:[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[-2,-1],[-1,-2],[1,-2],[2,-1],[-2,1],[-1,2],[1,2],[2,1]],
};

export function ConnectivityDiagram({count}:{count:4|8|16}){
  const step=26,origin=18,center=2;
  const xy=(x:number,y:number)=>[origin+(x+center)*step,origin+(y+center)*step];
  const [cx,cy]=xy(0,0);
  return <svg className="connectivity-diagram" viewBox="0 0 140 140" role="img" aria-label={`${count} ${translateText('vecinos',useLanguage())}`}>
    {[0,1,2,3,4].flatMap(y=>[0,1,2,3,4].map(x=>{const [px,py]=xy(x-center,y-center);return <rect key={`cell-${x}-${y}`} x={px-11} y={py-11} width="22" height="22"/>}))}
    {CONNECTIVITY_TARGETS[count].map(([dx,dy],index)=>{const [tx,ty]=xy(dx,dy);return <line key={`link-${index}`} x1={cx} y1={cy} x2={tx} y2={ty}/>})}
    {CONNECTIVITY_TARGETS[count].map(([dx,dy],index)=>{const [tx,ty]=xy(dx,dy);return <circle key={`target-${index}`} className="connectivity-target" cx={tx} cy={ty} r="4.5"/>})}
    <circle className="connectivity-origin" cx={cx} cy={cy} r="6"/>
  </svg>;
}

export function ConnectivityHelp({onClose}:{onClose:()=>void}){
  const language=useLanguage();
  useEffect(()=>{const close=(event:KeyboardEvent)=>event.key==='Escape'&&onClose();window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[onClose]);
  const options:[4|8|16,string,string][]=[
    [4,'4 vecinos · ortogonal','4 vecinos: movimientos cardinales, sin diagonales.'],
    [8,'8 vecinos · diagonal','8 vecinos: movimientos cardinales y diagonales inmediatas.'],
    [16,'16 vecinos · rutas más suaves','16 vecinos: añade conexiones extendidas para aumentar las direcciones posibles.'],
  ];
  return <section className="calculation-help-overlay" role="dialog" aria-modal="true" aria-labelledby="connectivity-help-title">
    <div className="calculation-help-window"><header><div><h2 id="connectivity-help-title">{translateText('Conectividad',language)}</h2></div><button type="button" aria-label={translateText('Cerrar ayuda de cálculos',language)} onClick={onClose}>×</button></header>
      <div className="calculation-help-body connectivity-help-body"><p>{translateText('El modelo digital del terreno se representa como una cuadrícula que puede contener millones de celdas, cada una con su propia elevación. Para calcular la ruta, el programa compara las celdas vecinas y estima el coste de avanzar a cada una según el relieve y el perfil elegido. La conectividad determina qué celdas puede considerar en cada paso, lo que cambia las direcciones disponibles y la forma del recorrido.',language)}</p><div className="connectivity-help-grid">{options.map(([count,title,description])=><section className="connectivity-help-card" key={count}><div><h3>{translateText(title,language)}</h3><p>{translateText(description,language)}</p></div><ConnectivityDiagram count={count}/></section>)}</div></div>
    </div>
  </section>;
}

export function CalculationHelp(props:Props){
  const {mode,model,onClose}=props;
  const language=useLanguage(),en=language==='en';
  useEffect(()=>{const close=(event:KeyboardEvent)=>event.key==='Escape'&&onClose();window.addEventListener('keydown',close);return()=>window.removeEventListener('keydown',close)},[onClose]);
  const calculation=mode?(en?CALCULATION_MODE_HELP_EN[mode]:CALCULATION_MODE_HELP[mode]):undefined;
  const profile=model?(en?{...MODEL_HELP[model],...MODEL_HELP_EN[model]}:MODEL_HELP[model]):undefined;
  const profileReferences=model?MODELS[model].citation.split(/(?<=\.) (?=(?:Alberti, G\.|Yokota, M\.|Vaissié, E\.) \(\d{4}\)\.)/u).map(reference=>reference.trim()):[];
  const icContext='icContext' in props ? props.icContext??'paths' : 'paths';
  const terrainApplies=Boolean(model&&TERRAIN_MULTIPLIER_APPLICABLE.has(model)&&!(model==='irmischer-clarke'&&icContext==='off-path'));
  return <section className="calculation-help-overlay" role="dialog" aria-modal="true" aria-labelledby="calculation-help-title">
    <div className="calculation-help-window">
      <header><div><small>{profile?(en?'Profile explained':translateText('Perfil explicado',language)):(en?'Calculation context help':translateText('Ayuda contextual de cálculos',language))}</small><h2 id="calculation-help-title">{calculation?.name??translateText(profile!.name)}</h2></div><button aria-label={profile?(en?'Close profile help':translateText('Cerrar ayuda del perfil',language)):(en?'Close calculation help':translateText('Cerrar ayuda de cálculos',language))} onClick={onClose}>×</button></header>
      <div className="calculation-help-body">
        {calculation&&<section><h3>{en?'What this mode calculates':translateText('Qué calcula este modo',language)}</h3><p>{calculation.summary}</p><ol>{calculation.process.map(item=><li key={item}>{item}</li>)}</ol><h4>{en?'Parameters you can change':translateText('Parámetros que puede modificar',language)}</h4><ul>{calculation.parameters.map(item=><li key={item}>{item}</li>)}</ul></section>}
        {profile&&model&&<section className="calculation-model-help">
          <div className="calculation-help-heading"><div><small>{translateText(profile.family)}</small><h3>{translateText(profile.name)}</h3></div><span>{profile.directional?(en?'Directional':translateText('Direccional',language)):(en?'Non-directional':translateText('No direccional',language))} · {profile.unit}</span></div>
          <p>{profile.purpose}</p><h4>{en?'Origin and authorship':translateText('Origen y autoría',language)}</h4><p>{profile.author}</p><h4>{en?'Formulation used by ViaSpania':translateText('Formulación utilizada por ViaSpania',language)}</h4><code>{en?MODEL_FORMULAS_EN[model]:profile.formula}</code><h4>{en?'Variables considered':translateText('Variables consideradas',language)}</h4><ul>{[...profile.variables,terrainApplies?'Opcionalmente, puede activar el multiplicador de dificultad del terreno; el efecto depende de la formulación de este perfil.':'El multiplicador de dificultad del terreno no afecta directamente a este perfil.'].map(item=><li key={item}>{translateText(item,language)}</li>)}</ul><h4>{en?'What can be changed in the application':translateText('Qué puede modificar en el programa',language)}</h4><ul>{profile.editable.map(item=><li key={item}>{item}</li>)}</ul><h4>{en?'Limitations':translateText('Limitaciones',language)}</h4><ul>{profile.limits.map(item=><li key={item}>{item}</li>)}</ul><h4>{en?'References':translateText('Referencias bibliográficas',language)}</h4>{profileReferences.map((reference,index)=><p className="calculation-help-reference" key={`${model}-reference-${index}`}>{reference}</p>)}
        </section>}
        {calculation&&<aside><b>{en?'Responsible interpretation':translateText('Interpretación responsable',language)}</b><p>{en?'The result is a mathematical optimum conditioned by the digital model and selected assumptions. It does not demonstrate that a path, right of way, safety or real passability exists.':translateText('El resultado es un óptimo matemático condicionado por el modelo digital y los supuestos elegidos. No demuestra que exista un camino, permiso de paso, seguridad o transitabilidad real.',language)}</p></aside>}
      </div>
    </div>
  </section>
}
