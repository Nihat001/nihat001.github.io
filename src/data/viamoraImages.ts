import type { ProjectImage } from '../types/project';
import recommendations from '../assets/projects/viamora/gallery/recommendations.webp';
import replanning from '../assets/projects/viamora/gallery/replanning.webp';
import routeMap from '../assets/projects/viamora/gallery/route-map.webp';
import dailyPlan from '../assets/projects/viamora/gallery/daily-plan.webp';
import assistantRequest from '../assets/projects/viamora/gallery/assistant-request.webp';
import assistantResult from '../assets/projects/viamora/gallery/assistant-result.webp';
import plannerOverview from '../assets/projects/viamora/gallery/planner-overview.webp';
import placeSearch from '../assets/projects/viamora/gallery/place-search.webp';
import staySelection from '../assets/projects/viamora/gallery/stay-selection.webp';
import travelProfile from '../assets/projects/viamora/gallery/travel-profile.webp';
import tripForm from '../assets/projects/viamora/gallery/trip-form.webp';
import tripList from '../assets/projects/viamora/gallery/trip-list.webp';
import landing from '../assets/projects/viamora/gallery/landing.webp';
import adminOverview from '../assets/projects/viamora/gallery/admin-overview.webp';
import adminRecords from '../assets/projects/viamora/gallery/admin-records.webp';

export const viamoraImages: readonly ProjectImage[] = [
  {
    src: recommendations,
    group: 'Decisions and routes',
    title: 'Ranked recommendations',
    width: 808,
    height: 888,
    caption:
      'Palau Güell has a score for each of six factors. The explanation ties its proximity and short visit to the selected day.',
  },
  {
    src: replanning,
    group: 'Decisions and routes',
    title: 'Weather conflict and alternatives',
    width: 822,
    height: 824,
    caption:
      'Rain puts a park visit at risk. The preview ranks an indoor replacement alongside moving the visit to another day.',
  },
  {
    src: routeMap,
    group: 'Decisions and routes',
    title: 'Ordered route on Google Maps',
    width: 800,
    height: 283,
    caption:
      'The map connects two Barcelona stops in itinerary order and shows Google’s walking directions and attribution.',
  },
  {
    src: dailyPlan,
    group: 'Decisions and routes',
    title: 'Forecast and travel time',
    width: 800,
    height: 828,
    caption:
      'A weather check sits beside each scheduled stop. Between the stops, the planner shows estimated driving time and distance.',
  },
  {
    src: assistantRequest,
    group: 'Planner assistant',
    title: 'A request to fill empty days',
    width: 802,
    height: 424,
    caption:
      'The traveler asks to fill the empty days. In this example the assistant reports adding three places to day five.',
  },
  {
    src: assistantResult,
    group: 'Planner assistant',
    title: 'The updated itinerary',
    width: 814,
    height: 879,
    caption:
      'The resulting day shows assistant-added stops, scheduled times and the reasons for the selections alongside a rain warning.',
  },
  {
    src: plannerOverview,
    group: 'Trip planning',
    title: 'Budget and scheduled time',
    width: 932,
    height: 771,
    caption:
      'The overview brings together the trip budget, estimated item costs, scheduled hours and the selected stay.',
  },
  {
    src: placeSearch,
    group: 'Trip planning',
    title: 'Place search',
    width: 452,
    height: 720,
    caption:
      'Attractions include their category, rating, street address and coordinates. A result can populate an itinerary item.',
  },
  {
    src: staySelection,
    group: 'Trip planning',
    title: 'Accommodation comparison',
    width: 405,
    height: 867,
    caption:
      'The prototype compares estimated stay costs and amenities. The selected hotel shown here comes from the mock-preview provider.',
  },
  {
    src: travelProfile,
    group: 'Trip planning',
    title: 'Travel preferences',
    width: 955,
    height: 792,
    caption:
      'Budget range, interests, pace, transport and indoor or outdoor preferences give the planner context.',
  },
  {
    src: tripForm,
    group: 'Trip planning',
    title: 'Create a trip',
    width: 814,
    height: 575,
    caption:
      'A traveler sets the destination, date range and budget before building the daily itinerary.',
  },
  {
    src: tripList,
    group: 'Trip planning',
    title: 'Trip dashboard',
    width: 954,
    height: 560,
    caption:
      'Saved trips show their planning status and link back to the corresponding workspace.',
  },
  {
    src: landing,
    group: 'Trip planning',
    title: 'Planner entry point',
    width: 927,
    height: 910,
    caption:
      'The landing screen links to the dashboard and trip creation, and introduces the planning tools.',
  },
  {
    src: adminOverview,
    group: 'Administration',
    title: 'Administration overview',
    width: 931,
    height: 812,
    caption:
      'The dashboard summarizes stored records and presents account roles and management controls. Identifying fields are redacted.',
  },
  {
    src: adminRecords,
    group: 'Administration',
    title: 'Trip and itinerary records',
    width: 830,
    height: 840,
    caption:
      'Administrators can inspect stored trips and individual itinerary items. Owner details and travel dates are redacted.',
  },
];
