import type { Project } from '../types/project';
import cover from '../assets/projects/viamora/gallery/recommendation-cover.webp';
import { viamoraImages } from './viamoraImages';

export const viamora = {
  id: 'viamora',
  title: 'Viamora',
  category: 'Bachelor’s thesis',
  summary:
    'An AI-assisted travel planner that explains its place recommendations and helps travelers adapt an itinerary when weather, timing or budget changes.',
  problem:
    'A highly rated park can still be a poor choice for a rainy afternoon between two distant stops. How can a planner explain that trade-off and let the traveler decide what to change?',
  context:
    'I developed Viamora as my Computer Science BSc thesis at Eötvös Loránd University. The prototype connects place discovery, a day-by-day itinerary and a conversational planner in one workspace.',
  technologies: [
    'React',
    'FastAPI',
    'PostgreSQL',
    'Vite',
    'SQLAlchemy',
    'Alembic',
    'Gemini',
    'pytest',
  ],
  features: [
    'Search places by text, inspect their coordinates and add them to an ordered route with travel estimates.',
    'Save travel preferences, compare estimated itinerary costs with the trip budget and attach a selected stay.',
    'Inspect a forecast conflict, compare ranked alternatives and apply a selected change.',
    'Ask the assistant to fill empty days with suggestions. The gallery pairs a captured request with the edited day.',
    'Manage persisted accounts, trips and itinerary records through the administrator view.',
  ],
  architecture:
    'The React client sends trip and session requests to FastAPI. Python services assemble the itinerary, call providers and enforce trip ownership. SQLAlchemy persists planner records in PostgreSQL, with schema changes managed by Alembic.',
  diagram: {
    kind: 'architecture',
    entry: 'React planner',
    gateway: 'FastAPI routes',
    paths: [
      {
        label: 'Planning',
        detail:
          'Recommendation and replanning services score places and preview alternatives.',
      },
      {
        label: 'Conversation',
        detail:
          'The chat service exchanges tool calls and results with Gemini. Backend handlers read or edit the active trip.',
      },
      {
        label: 'Provider data',
        detail:
          'Place, route, weather and stay services request geographic data, forecasts and hotel offers.',
      },
      {
        label: 'Storage',
        detail:
          'SQLAlchemy reads and writes trips, preferences, itinerary items and chat history in PostgreSQL.',
      },
    ],
  },
  decision:
    'The replanner checks weather exposure, schedule pressure, inefficient routes, budget pressure and stop order. A rainy park visit, for example, can prompt an indoor replacement or a move to another day. Applying a suggestion rebuilds the preview and checks its ID against the current itinerary. The extra calculation guards against applying a stale alternative.',
  notes: [
    {
      heading: 'How a place earns its rank',
      text: 'Python rules score interest, budget, weather, proximity, time and category fit. The service returns a breakdown and an explanation with the result. Without an explicit target day, it favors the lightest schedule. Given the same candidates and trip context, the rules are repeatable.',
    },
    {
      heading: 'From a request to an edit',
      text: 'The chat service sends trip context, recent messages and declared tools to Google Gemini’s generateContent API. The configurable model defaults to gemini-2.5-flash-lite. Gemini can request recommendation lookups and itinerary edits. The backend dispatches recognized calls in the user’s session and returns their results. The prompt asks for a clear request or confirmation before edits, and the tool loop is bounded.',
    },
    {
      heading: 'Provider integrations',
      text: 'Google Places supplies text search and place details. Google Routes estimates driving distance and duration between stops, while the React client builds a Google Maps Embed preview in itinerary order. OpenWeather geocoding and its five-day forecast supply weather context. Amadeus hotel search defaults to its test environment.',
    },
    {
      heading: 'Testing and prototype limits',
      text: 'The pytest suite exercises authentication, preference updates, trip generation, itinerary edits and ordering, cross-user access and admin authorization. Tests use a temporary SQLite database and substitute a weather fixture. Live calls require provider credentials. Forecast coverage is limited, hotel search can return generated mock-preview stays, and the repository identifies browser automation as future work.',
    },
  ],
  repository: 'https://github.com/Nihat001/Viamora',
  cover,
  images: viamoraImages,
} satisfies Project;
