import type { Project, ProjectImage } from '../types/project';
import transportCover from '../assets/projects/mini-transport-tycoon/gallery/cover.webp';
import { transportScreens } from './transportScreens';
import cover from '../assets/projects/viamora/gallery/cover.webp';
import home from '../assets/projects/viamora/gallery/home.webp';
import login from '../assets/projects/viamora/gallery/login.webp';
import account from '../assets/projects/viamora/gallery/create-account.webp';
import dashboard from '../assets/projects/viamora/gallery/user-dashboard.webp';
import createTrip from '../assets/projects/viamora/gallery/create-trip.webp';
import trip from '../assets/projects/viamora/gallery/trip-details.webp';
import preferences from '../assets/projects/viamora/gallery/preferences.webp';
import admin from '../assets/projects/viamora/gallery/admin-dashboard.webp';

function viamoraScreen(
  src: string,
  title: string,
  caption: string,
): ProjectImage {
  return { src, title, caption, width: 1684, height: 1190 };
}

export const projectCatalog = {
  viamora: {
    id: 'viamora',
    title: 'Viamora',
    category: 'Bachelor’s thesis',
    summary:
      'A trip planner that explains why a place fits your interests and helps you adjust a day’s itinerary when the forecast changes.',
    context:
      'I developed Viamora for my Computer Science BSc thesis at Eötvös Loránd University. It brings discovery, scheduling, and replanning into one traveler’s workspace.',
    technologies: [
      'React',
      'FastAPI',
      'PostgreSQL',
      'SQLAlchemy',
      'Alembic',
      'pytest',
    ],
    features: [
      'Save travel preferences and use them to explore ranked place recommendations.',
      'Organize stops by day, reorder them, and review routes and weather alongside the itinerary.',
      'Compare accommodation options, attach a stay to a trip, and ask the planner assistant about the itinerary.',
    ],
    architecture:
      'A React client calls FastAPI routes for trips, itinerary items, preferences, and places. The routes delegate to planning services. SQLAlchemy stores the trip records in PostgreSQL, and Alembic tracks schema changes.',
    decision:
      'Replanning has separate preview and apply steps. The service weighs factors such as weather, travel time, and the traveler’s preferred pace, so a change can be reviewed before it modifies the saved itinerary.',
    repository: 'https://github.com/Nihat001/Viamora',
    cover,
    images: [
      viamoraScreen(
        home,
        'Home',
        'The landing page introduces place discovery, weather-aware planning, and recommendations.',
      ),
      viamoraScreen(
        login,
        'Login',
        'Returning travelers sign in with their email and password to access saved trips.',
      ),
      viamoraScreen(
        account,
        'Create Account',
        'Registration collects a name, email address, and password.',
      ),
      viamoraScreen(
        dashboard,
        'User Dashboard',
        'The trip list links to saved plans, travel preferences, and the new-trip form.',
      ),
      viamoraScreen(
        createTrip,
        'Create Trip',
        'A new plan starts with a title, destination, and travel dates.',
      ),
      viamoraScreen(
        trip,
        'Trip Details',
        'The planner groups destination, dates, status, and budget in the trip overview.',
      ),
      viamoraScreen(
        preferences,
        'Preferences',
        'Travelers set their budget range and interests in a reusable travel profile.',
      ),
      viamoraScreen(
        admin,
        'Admin Dashboard',
        'The administrative overview summarizes users, trips, itinerary items, and chat sessions.',
      ),
    ],
  },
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
