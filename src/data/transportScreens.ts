import type { ProjectImage } from '../types/project';
import network from '../assets/projects/mini-transport-tycoon/gallery/operating-network.webp';
import menu from '../assets/projects/mini-transport-tycoon/gallery/main-menu.webp';
import map from '../assets/projects/mini-transport-tycoon/gallery/new-map.webp';
import roads from '../assets/projects/mini-transport-tycoon/gallery/road-network.webp';
import garage from '../assets/projects/mini-transport-tycoon/gallery/garage.webp';
import firstRoute from '../assets/projects/mini-transport-tycoon/gallery/first-route.webp';
import editor from '../assets/projects/mini-transport-tycoon/gallery/route-editor.webp';
import economy from '../assets/projects/mini-transport-tycoon/gallery/route-economy.webp';

export const transportScreens: readonly ProjectImage[] = [
  {
    src: network,
    width: 1919,
    height: 1016,
    title: 'Operating network',
    caption:
      'Trucks share a road network linking Warsaw with its mine, steel mill, and farm.',
  },
  {
    src: menu,
    width: 1185,
    height: 789,
    title: 'Main menu',
    caption:
      'The Paprika Transit title screen offers a new game or a return to a saved network.',
  },
  {
    src: map,
    width: 1916,
    height: 1033,
    title: 'Starting map',
    caption:
      'Before construction, the map shows Warsaw and its nearby industries. The minimap locates the visible area.',
  },
  {
    src: roads,
    width: 1919,
    height: 1029,
    title: 'Road construction',
    caption:
      'A branch road reaches the selected coal mine. The information panel lists what the facility produces.',
  },
  {
    src: garage,
    width: 1908,
    height: 1020,
    title: 'Vehicle garage',
    caption:
      'The garage lists a newly purchased truck, its load capacity, and controls for assigning a route.',
  },
  {
    src: firstRoute,
    width: 1918,
    height: 1030,
    title: 'First route',
    caption:
      'A truck is on the mine branch while the economy panel records running costs ahead of the first delivery.',
  },
  {
    src: editor,
    width: 1919,
    height: 1027,
    title: 'Route editor',
    caption:
      'The editor orders supply and demand stops for a circular route. The garage shows the selected truck’s current load.',
  },
  {
    src: economy,
    width: 1919,
    height: 1035,
    title: 'Route finances',
    caption:
      'The route ledger places deliveries, revenue, running costs, and net profit alongside the vehicle and its stops.',
  },
];
