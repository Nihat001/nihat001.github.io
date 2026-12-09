import type { Project } from '../types/project';
import transportCover from '../assets/projects/mini-transport-tycoon/gallery/cover.webp';
import { transportScreens } from './transportScreens';
import { viamora } from './viamora';

export const projectCatalog = {
  viamora,
  'mini-transport-tycoon': {
    id: 'mini-transport-tycoon',
    title: 'Mini Transport Tycoon',
    category: 'University team project',
    summary:
      'An isometric transport simulation where buses and trucks turn a player-built road network into passenger and freight routes.',
    context:
      'I worked on Paprika Transit, the game in this repository, as part of a Software Technology team at Eötvös Loránd University.',
    technologies: ['Java 17', 'JavaFX', 'Maven', 'JUnit 5'],
    features: [
      'Build roads, bridges, stops, and garages on a procedurally generated map.',
      'Assign buses and trucks to routes and balance delivery income against running costs.',
      'Save the map, vehicles, routes, and finances and restore them in a later session.',
    ],
    architecture:
      'JavaFX renders the map and minimap. The model holds tiles, vehicles, and finances. A simulation engine advances vehicles along their routes, while services generate maps, calculate costs, and save game state.',
    decision:
      'Vehicle routing uses A* over the four cardinal neighbors. Terrain speed affects traversal cost, and a destination stop is reachable even when its own tile has no road.',
    repository: 'https://github.com/Nihat001/mini-transport-tycoon',
    cover: transportCover,
    diagram: {
      kind: 'route',
      labels: ['Origin stop', 'Road network', 'Destination'],
      description:
        'A schematic route between two stops follows connected road tiles in right-angle steps.',
    },
    images: transportScreens,
  },
  aether: {
    id: 'aether',
    title: 'Aether',
    category: 'Individual university project',
    summary:
      'An air quality service that connects Dutch sensor readings with historical measurements, maps, and pollutant charts.',
    context:
      'I developed Aether as an individual university project to explore air quality across the Netherlands.',
    technologies: ['Python', 'FastAPI', 'pandas', 'Plotly'],
    features: [
      'Accept PM2.5, PM10, nitrogen dioxide, and ozone readings from configured sensor IDs.',
      'Map the latest readings and explore a sensor’s pollutant history over time.',
      'Compare provincial pollutant distributions by year and month.',
    ],
    architecture:
      'FastAPI routes call a SensorManager that validates incoming readings and saves them to local JSON. Historical CSV data is cleaned with pandas. Plotly produces the maps and charts served as HTML.',
    decision:
      'A sensor may have no new reading when the service starts. The map uses its latest historical observation in that case, then switches to incoming data once it is available.',
    repository: 'https://github.com/Nihat001/aether-project',
    diagram: {
      kind: 'pipeline',
      labels: ['Readings', 'SensorManager', 'Map / charts'],
      description:
        'Configured sensor readings pass through SensorManager before becoming maps and charts.',
    },
    images: [],
  },
} satisfies Record<string, Project>;

export const projects: readonly Project[] = Object.values(projectCatalog);
