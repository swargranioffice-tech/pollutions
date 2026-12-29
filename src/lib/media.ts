export type MediaKey =
  | 'heroWaterTreatment'
  | 'labTesting'
  | 'wasteRecycling'
  | 'airEmissions'
  | 'fieldEngineers';

export const MEDIA_ASSETS: Record<
  MediaKey,
  {
    src: string;
    alt: string;
    caption: string;
  }
> = {
  heroWaterTreatment: {
    src: '/src/assets/images/hero_water_treatment_1798574032863.jpg',
    alt: 'Aerial view of an industrial effluent and sewage water treatment facility with circular clarifier basins',
    caption: 'Industrial wastewater clarification and reclamation infrastructure',
  },
  labTesting: {
    src: '/src/assets/images/lab_testing_analysis_1798574040719.jpg',
    alt: 'Environmental engineer examining a water sample inside an analytical testing laboratory',
    caption: 'Analytical sampling and water quality parameter verification',
  },
  wasteRecycling: {
    src: '/src/assets/images/waste_recycling_facility_1798574032736.jpg',
    alt: 'Modern material recovery and industrial recycling facility with compacted recyclable bales and sorting conveyors',
    caption: 'Structured material recovery and recyclable stream segregation',
  },
  airEmissions: {
    src: '/src/assets/images/air_emissions_monitoring_1798574032453.jpg',
    alt: 'Industrial facility equipped with stainless steel stack emission filtration and ambient air monitoring stations',
    caption: 'Industrial stack filtration and ambient air quality monitoring',
  },
  fieldEngineers: {
    src: '/src/assets/images/environmental_consulting_site_1798574042172.jpg',
    alt: 'Environmental engineers wearing safety helmets inspecting a concrete water clarification basin on site',
    caption: 'On-site technical inspection and process documentation review',
  },
};
