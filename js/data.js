//* =====================================================================
  DATA = {
  org: { name: "BluffWatch", instagram: "bluffwatch", contact: "lucalamoureux@gmail.com" },

  // Add a record per measurement/survey. Numeric `value` + `units` feeds the chart.
  // { id, title, surveyDate:"YYYY-MM-DD", publicationDate, locationId, method, measurementType,
  //   value:null|number, units, sourceUrl, notes, status:"latest"|"historical" }
  surveys: [],

  // Only add coordinates once verified from survey records or authoritative sources.
  // { id, name, lat, lng, description, verified:true, surveyIds:[] }
  locations: [
    { id: "beacons-beach", name: "Beacon’s Beach, Encinitas", lat: null, lng: null, verified: true, description: "A beach with a public access trail on an intermittently moving complex landslide. Landslides closed the beach trail in May 2022. It was one of the instrumented sites in Scripps’ four-year coastal cliff research. Studied during that research, not an official hazard designation.", sourceUrl: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses", surveyIds: [] },
    { id: "san-elijo-state-beach", name: "San Elijo State Beach, Encinitas", lat: null, lng: null, verified: true, description: "A beach with eroding cliffs, a cliff-top campground, park facilities and public access points. Three of the five cliff collapses tracked in the Scripps study occurred here. Studied during that research, not an official hazard designation.", sourceUrl: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses", surveyIds: [] },
    { id: "del-mar-railway-corridor", name: "Railway Corridor, Del Mar", lat: null, lng: null, verified: true, description: "A critical coastal rail corridor overlooking a beach below unstable bluffs. Two of the five collapses tracked in the Scripps study occurred in Del Mar, including an April 21, 2024 failure. Studied during that research, not an official hazard designation.", sourceUrl: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses", surveyIds: [] }
  ],

  // { headline, date:"YYYY-MM-DD", summary, category, source, sourceUrl, locationId }
  updates: [
    { headline: "Feature: Exploring Scripps Coastal Bluff Monitoring", date: "2026-12-15", summary: "How scientists measure a changing coastline: LiDAR, ground-based sensors, and research at Beacon’s Beach, San Elijo State Beach and Del Mar.", category: "Feature", source: "BluffWatch", internal: "#monitoring" }
  ],

  // Add a verified, credited photograph of an Encinitas bluff (data: URI or embedded file).
  heroImage: { src: "", alt: "", credit: "" },
  // Opening slideshow: add credited bluff photographs here, e.g. {src:"data:... or hosted file", alt:"...", credit:"..."}.
  heroSlides: [
    { src: "assets/images/bluff-1.jpg", alt: "DESCRIBE PHOTO 1 (what is in the picture)", credit: "Photo: YOUR NAME" },
    { src: "assets/images/bluff-2.jpg", alt: "DESCRIBE PHOTO 2 (what is in the picture)", credit: "Photo: YOUR NAME" },
    { src: "assets/images/bluff-3.jpg", alt: "DESCRIBE PHOTO 3 (what is in the picture)", credit: "Photo: YOUR NAME" },
    { src: "assets/images/bluff-4.jpg", alt: "DESCRIBE PHOTO 4 (what is in the picture)", credit: "Photo: YOUR NAME" }
  ],
  // Optional credited photos for the homepage story sections and an optional full-width band.

  // Articles. Add a new object to publish another article; it appears on Monitoring and is linked as #article-<id>.
  articles: [{
    id: "scripps-monitoring", kicker: "RESEARCH FEATURE · SCRIPPS INSTITUTION OF OCEANOGRAPHY", title: "Exploring Scripps Coastal Bluff Monitoring", dek: "How scientists measure a changing coastline", byline: "BluffWatch", date: "2026-12-15",
    body: [
      { p: "California’s coastline is constantly changing. Waves reshape beaches, rainfall affects the stability of coastal bluffs, and gradual erosion alters the landscape over time. Understanding these processes requires more than occasional observations. Scientists need consistent measurements that reveal how the coastline changes across different locations and timescales." },
      { p: "Researchers at the Coastal Processes Group at UC San Diego’s Scripps Institution of Oceanography study these changes through coastal monitoring programs that combine advanced imaging technology, field measurements, and geophysical sensors." },
      { p: "Their research provides an important example of how coastal science can help communities better understand the landscapes around them." },
      { h: "Why monitor coastal bluffs?" },
      { p: "Coastal bluffs are shaped by interacting environmental processes. Waves can erode material near the base of a cliff, while rainfall and groundwater can influence the stability of the material above." },
      { p: "Although some changes occur gradually, bluff failures can also happen relatively suddenly. Understanding how and when these changes occur is an important part of coastal research." },
      { p: "Scripps researchers study these processes to better understand erosion patterns, identify changes in cliff structure, and investigate whether measurable ground movement can provide information about potential failures." },
      { p: "Monitoring is particularly important in developed coastal areas, where bluffs exist near public access points, roads, railways, and other infrastructure." },
      { img: "art-scripps-1", alt: "Eroding bluffs with cliff-top infrastructure" },
      { h: "How does Scripps monitor the coastline?" },
      { p: "Scripps researchers use several complementary technologies to observe coastal change." },
      { h3: "LiDAR: Mapping the shape of the coastline" },
      { p: "LiDAR stands for Light Detection and Ranging. It is a remote-sensing technology that uses laser pulses to measure distances and create detailed three-dimensional representations of the Earth’s surface." },
      { p: "As the laser pulses return to the instrument, the measurements can be processed into a point cloud: a collection of individual spatial measurements representing the surface of a beach or cliff." },
      { p: "By comparing LiDAR surveys collected at different times, researchers can identify changes in coastal elevation and surface shape." },
      { p: "Scripps has used truck-mounted mobile LiDAR systems and aerial LiDAR surveys to investigate coastal change. These approaches allow researchers to observe different sections of the coastline at different spatial scales." },
      { img: "art-scripps-2", alt: "Truck-mounted LiDAR system on a beach" },
      { h3: "Ground-based sensors: Measuring movement" },
      { p: "While LiDAR provides detailed information about surface shape, ground-based sensors can measure movement and deformation at specific locations." },
      { p: "In its San Diego County coastal cliff research, Scripps researchers used instruments including:" },
      { ul: [["Tiltmeters", "Measure small changes in the angle or tilt of the ground."], ["Extensometers", "Measure changes in distance or extension across the ground."], ["Seismometers", "Record ground motion."], ["GPS monuments", "Help measure changes in the position of the cliff top."], ["Wave pressure sensors", "Measure the intensity of waves reaching the base of cliffs."]] },
      { p: "These measurements allow researchers to investigate how cliffs behave before, during, and after periods of instability." },
      { h: "Monitoring in Encinitas and North County" },
      { p: "Scripps research has included several locations along the North County San Diego coastline." },
      { p: "Among the locations discussed in its coastal cliff research are:" },
      { loc: ["Beacon’s Beach, Encinitas", "Scripps researchers have studied the complex landslide conditions near the public access trail at Beacon’s Beach. The site has been part of efforts to investigate ground movement and coastal bluff behavior."] },
      { loc: ["San Elijo State Beach, Encinitas", "Researchers have used this location to investigate coastal cliff deformation and failure. It was one of the instrumented sites included in Scripps’ four-year coastal landslide research effort."] },
      { loc: ["Del Mar", "Scripps has also conducted monitoring at the Railway Corridor and other coastal bluff locations in Del Mar, investigating ground movement and the conditions associated with cliff failures."] },
      { p: "These locations provide examples of how coastal monitoring can be applied to different bluff environments." },
      { img: "art-scripps-3", alt: "Bluffs at Beacon’s Beach or San Elijo State Beach" },
      { h: "What has the research revealed?" },
      { p: "In July 2026, Scripps published an update describing findings from a four-year coastal cliff monitoring effort." },
      { p: "Researchers reported that ground-based sensors detected movement several hours to days before five observed cliff failures: two in Del Mar and three at San Elijo State Beach." },
      { p: "The findings demonstrate the potential value of continuous ground monitoring for understanding cliff deformation and investigating possible early-warning approaches." },
      { p: "However, detecting movement does not automatically mean that a fully operational public warning system exists. The Scripps report emphasized that additional work is needed to establish procedures through which monitoring information could lead to actionable warnings by responsible authorities." },
      { note: "The research is an important step toward understanding how coastal bluff behavior can be monitored, but it does not mean every coastal bluff failure can currently be predicted." },
      { h: "Expanding coastal monitoring through aerial surveys" },
      { p: "Scripps also uses aircraft-based monitoring to study larger sections of California’s coastline." },
      { p: "In a December 2026 update, researchers described how aerial surveys are being used to investigate the effects of the 2026 El Niño on beaches and coastal cliffs." },
      { p: "The aircraft carries an imaging system that can collect several types of information, including LiDAR, hyperspectral imagery, infrared imagery, and visible photographs." },
      { p: "Scripps researchers have conducted aerial LiDAR surveys twice a year since 2023. The measurements can help scientists examine cliff retreat, shoreline retreat, and changes in beach volume." },
      { p: "The first aerial LiDAR flight associated with the 2026 El Niño study was completed in October 2026, with another flight planned for spring 2027." },
      { p: "By comparing measurements over time, researchers hope to better understand how the coastline responds to changing waves, rainfall, and elevated water levels." },
      { img: "art-scripps-4", alt: "Survey aircraft used for aerial LiDAR" },
      { h: "Why this research matters to Encinitas" },
      { p: "Coastal monitoring helps turn observations of a changing landscape into measurable scientific information." },
      { p: "For communities such as Encinitas, research conducted by Scripps provides insight into the processes affecting nearby beaches and bluffs. Repeated surveys and ground measurements help researchers examine how coastal environments change over time." },
      { p: "These observations can also contribute to broader discussions about coastal planning, infrastructure, public access, and safety." },
      { p: "Understanding the science is an important first step toward understanding the coastline." },
      { hu: "Continuing to explore the data" },
      { p: "Our initiative aims to make published coastal research and monitoring information more accessible to the Encinitas community." },
      { p: "By organizing research, explaining monitoring technologies, and connecting scientific publications with local coastal locations, we hope to help residents better understand the processes shaping their coastline." },
      { note: "This project is an independent, student-led educational initiative. It is not affiliated with or operated by Scripps Institution of Oceanography, and it does not provide official hazard assessments or emergency warnings." }
    ],
    sources: [
      { cite: "Scripps Institution of Oceanography (July 9, 2026).", title: "New Report Outlines Potential to Predict Coastal Cliff Collapses", url: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses" },
      { cite: "Scripps Institution of Oceanography (December 4, 2026).", title: "UC San Diego Is Tracking El Niño From Above", url: "https://scripps.ucsd.edu/news/uc-san-diego-tracking-el-nino-above" },
      { cite: "Cook et al. (2026). Journal of Geophysical Research: Earth Surface.", title: "Real-Time Ground Deformation Records of Coastal Cliff Failures in San Diego County, California", url: "https://doi.org/10.1029/2025JF008562" },
      { cite: "Scripps Coastal Processes Group.", title: "Coastal Processes Group", url: "https://siocpg.ucsd.edu/" }
    ]
  }],
  photos: { monitoring: {src:"",alt:"",credit:""}, science: {src:"",alt:"",credit:""}, community: {src:"",alt:"",credit:""}, band: {src:"",alt:"",credit:""} },

  featured: { text: "In a four-year Scripps study of north San Diego County cliffs, in-ground sensors detected cliff movement hours to days before each of five tracked collapses. Researchers say more work is needed before this could become an actionable public warning system.", source: "Scripps Institution of Oceanography, July 9, 2026", url: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses" },

  // Official safety links (homepage-level; confirm deep links before launch)
  safety: [
    { title: "City of Encinitas", org: "City of Encinitas", desc: "Official city notices, beach access and closure information.", url: "https://www.encinitasca.gov/" },
    { title: "California Coastal Commission", org: "State of California", desc: "Coastal access and coastal hazards policy.", url: "https://www.coastal.ca.gov/" },
    { title: "National Weather Service San Diego", org: "NOAA", desc: "Surf, tide and weather warnings.", url: "https://www.weather.gov/sgx/" }
  ],

  // Sources directory. Add date when known.
  sources: [
    { title: "Scripps Institution of Oceanography", org: "UC San Diego", date: "", desc: "Primary home for Scripps coastal research. Locate the Encinitas bluff survey reports here.", url: "https://scripps.ucsd.edu/", group: "Scripps & UC San Diego" },
    { title: "UC San Diego", org: "UC San Diego", date: "", desc: "University home page for related research programs.", url: "https://ucsd.edu/", group: "Scripps & UC San Diego" },
    { title: "New report outlines potential to predict coastal cliff collapses", org: "Scripps Institution of Oceanography / UC San Diego", date: "", desc: "Scripps report on lidar mapping and in-ground sensors at north San Diego County cliffs.", url: "https://today.ucsd.edu/story/new-report-outlines-potential-to-predict-coastal-cliff-collapses", group: "Scripps & UC San Diego" },
    { title: "Scripps receives $25 million to lead new coastal cliff research", org: "Scripps Institution of Oceanography", date: "", desc: "Describes Scripps lidar surveys of San Diego County cliffs and the research goals.", url: "https://scripps.ucsd.edu/news/scripps-receives-25-million-lead-new-coastal-cliff-research", group: "Scripps & UC San Diego" },
    { title: "New statewide lidar study identifies hotspots for California coastal cliff retreat", org: "UC San Diego", date: "", desc: "Statewide airborne lidar study led by Scripps researchers.", url: "https://today.ucsd.edu/story/new-statewide-lidar-study-identifies-hotspots-for-california-coastal-cliff-retreat", group: "Scripps & UC San Diego" },
    { title: "New Report Outlines Potential to Predict Coastal Cliff Collapses", org: "Scripps Institution of Oceanography", date: "July 9, 2026", desc: "Scripps report on in-ground sensors and lidar at north San Diego County cliffs.", url: "https://scripps.ucsd.edu/news/new-report-outlines-potential-predict-coastal-cliff-collapses", group: "Scripps & UC San Diego" },
    { title: "UC San Diego Is Tracking El Niño From Above", org: "Scripps Institution of Oceanography", date: "December 4, 2026", desc: "Aerial lidar surveys of California cliffs and beaches during the 2026 El Niño.", url: "https://scripps.ucsd.edu/news/uc-san-diego-tracking-el-nino-above", group: "Scripps & UC San Diego" },
    { title: "Real-Time Ground Deformation Records of Coastal Cliff Failures in San Diego County, California", org: "Cook et al., Journal of Geophysical Research: Earth Surface", date: "2026", desc: "Peer-reviewed paper on ground deformation measured before cliff failures.", url: "https://doi.org/10.1029/2025JF008562", group: "Scripps & UC San Diego" },
    { title: "Scripps Coastal Processes Group", org: "Scripps Institution of Oceanography", date: "", desc: "Research group studying coastal cliffs and beaches.", url: "https://siocpg.ucsd.edu/", group: "Scripps & UC San Diego" },
    { title: "California Geological Survey", org: "California Dept. of Conservation", date: "", desc: "State geologic maps and coastal hazard information.", url: "https://www.conservation.ca.gov/cgs", group: "Government" },
    { title: "California Coastal Commission", org: "State of California", date: "", desc: "Coastal policy and public access.", url: "https://www.coastal.ca.gov/", group: "Government" },
    { title: "NOAA", org: "NOAA", date: "", desc: "National coastal, tide and weather data.", url: "https://www.noaa.gov/", group: "Government" },
    { title: "City of Encinitas", org: "City of Encinitas", date: "", desc: "Local official information.", url: "https://www.encinitasca.gov/", group: "Government" }
  ],

  techniques: [
    ["LiDAR (airborne)", "Elevation of the ground surface.", "A laser on an aircraft times pulses reflected from the surface to build a 3D point cloud.", "Aircraft, laser scanner, GPS and inertial unit.", "Bluff shape and volume change between repeat flights."],
    ["Terrestrial laser scanning", "Detailed 3D shape of a bluff face.", "A tripod or vehicle-mounted scanner records millions of laser points from the ground.", "Ground laser scanner and survey control.", "Small changes in the bluff face, including ones too small for aerial methods."],
    ["Photogrammetry", "3D shape from overlapping photographs.", "Software matches features across photos to reconstruct surface geometry.", "Camera, often on a drone, plus ground control points.", "Low-cost repeat models and before/after comparison."],
    ["GPS surveying", "Precise position of points such as the bluff edge.", "Satellite positioning with correction gives centimeter-scale coordinates.", "GNSS receivers.", "Retreat of the bluff edge and accurate reference control."],
    ["Aerial imagery", "Visible appearance of the coast.", "Overhead photographs taken at different dates are aligned and compared.", "Aircraft or satellite cameras.", "Long-term change, including before archived surveys."],
    ["Repeat topographic surveys", "Change between survey dates.", "The same area is measured with the same method; later surfaces are subtracted from earlier ones.", "Any of the methods above.", "Where, and by how much, material was lost or gained."]
  ]
};