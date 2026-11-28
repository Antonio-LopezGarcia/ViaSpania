// @vitest-environment jsdom
import {cleanup,fireEvent,render,screen,within} from '@testing-library/react';
import {afterEach,expect,it,vi} from 'vitest';
import {MovementOptions} from './MovementOptions';
import {MODELS} from '../core/costModels';
import type {ModelId} from '../types';
afterEach(cleanup);
const defaults={model:'tobler' as const,onModel:vi.fn(),onComparisonModels:vi.fn(),connectivity:8 as const,onConnectivity:vi.fn(),rankEnabled:false,onRankEnabled:vi.fn(),rankCount:3,onRankCount:vi.fn(),rankPenalty:0.01,onRankPenalty:vi.fn(),criticalSlope:10,onCriticalSlope:vi.fn(),ardigoSpeed:1.2,onArdigoSpeed:vi.fn(),icSex:'male' as const,onIcSex:vi.fn(),icContext:'paths' as const,onIcContext:vi.fn()};
it('ofrece todos los perfiles y las tres conectividades en el panel',()=>{
 render(<MovementOptions {...defaults}/>);
 expect(screen.getByRole('region',{name:'Opciones de desplazamiento'})).toBeTruthy();
 expect((screen.getByLabelText('Perfil de desplazamiento') as HTMLSelectElement).options.length).toBe(Object.keys(MODELS).length);
 expect((screen.getByLabelText('Conectividad') as HTMLSelectElement).options.length).toBe(3);
 expect(screen.queryByLabelText(/Pendiente crítica/)).toBeNull();
 expect(screen.queryByLabelText(/Velocidad Ardigò/)).toBeNull();
 fireEvent.click(screen.getByLabelText('Calcular rutas subóptimas'));
 expect(defaults.onRankEnabled).toHaveBeenCalledWith(true);
});
it('abre la ayuda contextual de alternativas en el modo correspondiente',()=>{
 const {rerender}=render(<MovementOptions {...defaults} alternativesHelpMode="ruta"/>);
 fireEvent.click(screen.getByRole('button',{name:'Ayuda sobre rutas subóptimas'}));
 expect(screen.getByRole('heading',{name:'Rutas subóptimas'})).toBeTruthy();
 expect(screen.getByText(/otros recorridos posibles entre los puntos/)).toBeTruthy();
 expect(screen.queryByText(/Interpretación responsable|Parámetros que puede modificar/)).toBeNull();
 expect(screen.queryByText('Ayuda contextual de cálculos')).toBeNull();
 expect(screen.getByRole('img',{name:'Esquema de la ruta de menor coste y una alternativa'})).toBeTruthy();
 expect(screen.getByText(/se penalizan las celdas ya recorridas para explorar un trazado distinto/)).toBeTruthy();
 expect(screen.getByText(/multiplican su coste por 10 \(baja\), 33,3 \(media\) o 100 \(alta\)/)).toBeTruthy();
 fireEvent.click(screen.getByRole('button',{name:'Cerrar ayuda de cálculos'}));
 rerender(<MovementOptions {...defaults} alternativesHelpMode="multirruta"/>);
 fireEvent.click(screen.getByRole('button',{name:'Ayuda sobre rutas subóptimas'}));
 expect(screen.getByRole('heading',{name:'Rutas subóptimas'})).toBeTruthy();
 expect(screen.getByText(/recorrer los puntos en el orden indicado/)).toBeTruthy();
});
it('muestra diagramas con 4, 8 y 16 conexiones desde la celda central',()=>{
 const {container}=render(<MovementOptions {...defaults}/>);
 fireEvent.click(screen.getByRole('button',{name:'Ayuda sobre conectividad'}));
 expect(screen.getByRole('heading',{name:'Conectividad'})).toBeTruthy();
 expect(screen.getByText(/cuadrícula que puede contener millones de celdas/)).toBeTruthy();
 const diagrams=[...container.querySelectorAll('.connectivity-diagram')];
 expect(diagrams).toHaveLength(3);
 expect(diagrams.map(diagram=>diagram.querySelectorAll('line').length)).toEqual([4,8,16]);
 expect(screen.getByText('16 vecinos: añade conexiones extendidas para aumentar las direcciones posibles.')).toBeTruthy();
});
it('solo muestra las opciones específicas de Irmischer–Clarke y las oculta al cambiar de perfil',()=>{
 const {rerender}=render(<MovementOptions {...defaults} model="irmischer-clarke"/>);
 expect(screen.getByLabelText('Sexo/modelo')).toBeTruthy();expect(screen.getByLabelText('Contexto de desplazamiento')).toBeTruthy();
 fireEvent.change(screen.getByLabelText('Sexo/modelo'),{target:{value:'female'}});expect(defaults.onIcSex).toHaveBeenCalledWith('female');
 fireEvent.change(screen.getByLabelText('Contexto de desplazamiento'),{target:{value:'off-path'}});expect(defaults.onIcContext).toHaveBeenCalledWith('off-path');
 rerender(<MovementOptions {...defaults}/>);expect(screen.queryByLabelText('Sexo/modelo')).toBeNull();expect(screen.queryByLabelText('Contexto de desplazamiento')).toBeNull();
});
it('ordena las alternativas antes de pendiente y velocidad y aplica la separación',()=>{
 render(<MovementOptions {...defaults} rankEnabled comparisonModels={['wheeled','ardigo']}/>);
 const names=screen.getAllByRole('spinbutton').map(element=>(element as HTMLInputElement).labels?.[0].textContent);
 expect(names).toEqual(['Número de rutas subóptimas','Pendiente crítica · vehículo%','Velocidad Ardigòm/s']);
 fireEvent.change(screen.getByLabelText('Separación'),{target:{value:'0.03'}});
 expect(defaults.onRankPenalty).toHaveBeenCalledWith(0.03);
});
it('en comparación ignora el perfil individual y muestra solo opciones de perfiles seleccionados',()=>{
 const {rerender}=render(<MovementOptions {...defaults} model="ardigo" comparisonModels={['tobler']}/>);
 expect(screen.queryByLabelText(/Velocidad Ardigò/)).toBeNull();
 rerender(<MovementOptions {...defaults} model="wheeled" comparisonModels={[]}/>);
 expect(screen.queryByLabelText(/Pendiente crítica/)).toBeNull();
 rerender(<MovementOptions {...defaults} comparisonModels={Object.keys(MODELS) as ModelId[]}/>);
 expect(screen.getByLabelText(/Velocidad Ardigò/)).toBeTruthy();
 expect(screen.getByLabelText(/Pendiente crítica/)).toBeTruthy();
 expect(screen.getByLabelText('Sexo/modelo')).toBeTruthy();
 expect(screen.getByLabelText('Contexto de desplazamiento')).toBeTruthy();
 fireEvent.change(screen.getByLabelText('Sexo/modelo'),{target:{value:'female'}});
 fireEvent.change(screen.getByLabelText('Contexto de desplazamiento'),{target:{value:'off-path'}});
 expect(defaults.onIcSex).toHaveBeenCalledWith('female');
 expect(defaults.onIcContext).toHaveBeenCalledWith('off-path');
 rerender(<MovementOptions {...defaults} comparisonModels={['wheeled','ardigo']}/>);
 expect(screen.queryByLabelText('Sexo/modelo')).toBeNull();
 expect(screen.queryByLabelText('Contexto de desplazamiento')).toBeNull();
});
it('aplica las tres velocidades y limita el valor configurable a 0,2–15 m/s',()=>{
 const onArdigoSpeed=vi.fn();render(<MovementOptions {...defaults} model="ardigo" onArdigoSpeed={onArdigoSpeed}/>);
 for(const name of [/Caminar/,/Correr/,/Bicicleta/])fireEvent.click(screen.getByRole('button',{name}));
 fireEvent.change(screen.getByLabelText(/Velocidad Ardigò/),{target:{value:'20'}});
 fireEvent.change(screen.getByLabelText(/Velocidad Ardigò/),{target:{value:'0.1'}});
 expect(onArdigoSpeed.mock.calls.map(call=>call[0])).toEqual([1.2,3,5.5,15,0.2]);
});

it('omite las rutas subóptimas en los modos de superficie aunque estén activadas en otro modo',()=>{
 render(<MovementOptions {...defaults} allowAlternatives={false} rankEnabled/>);
 expect(screen.queryByLabelText('Calcular rutas subóptimas')).toBeNull();
 expect(screen.queryByLabelText('Número de rutas subóptimas')).toBeNull();
 expect(screen.getByLabelText('Conectividad')).toBeTruthy();
});

it('abre la ayuda del perfil seleccionado junto al selector',()=>{
 const {rerender}=render(<MovementOptions {...defaults}/>);
 fireEvent.click(screen.getByRole('button',{name:'Ayuda del perfil de desplazamiento'}));
 expect(screen.getByRole('dialog')).toBeTruthy();
 expect(screen.getByText(/Waldo R. Tobler/)).toBeTruthy();
 rerender(<MovementOptions {...defaults} model="ardigo"/>);
 expect(within(screen.getByRole('dialog')).getByText(/entre 0,2 y 15/)).toBeTruthy();
 expect(screen.queryByText(/Waldo R. Tobler/)).toBeNull();
 fireEvent.keyDown(window,{key:'Escape'});
 expect(screen.queryByRole('dialog')).toBeNull();
});
it('abre la ayuda individual en la comparación sin cambiar la selección',()=>{
 const onComparisonModels=vi.fn();render(<MovementOptions {...defaults} comparisonModels={['tobler','ardigo']} onComparisonModels={onComparisonModels}/>);
 fireEvent.click(screen.getByRole('button',{name:'Ayuda del perfil de desplazamiento: Ardigò',hidden:true}));
 expect(within(screen.getByRole('dialog')).getByText(/entre 0,2 y 15/)).toBeTruthy();expect(onComparisonModels).not.toHaveBeenCalled();
});
