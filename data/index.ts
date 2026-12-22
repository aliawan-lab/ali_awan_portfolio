export const navItems = [
  { name: "About", link: "#about" },
  { name: "Experience", link: "#experience" },
  { name: "Skills", link: "#skills" },
  { name: "Trajectory", link: "#locations" },
  { name: "Education", link: "#education" },
  { name: "Projects", link: "#projects" },
  { name: "Endorsements", link: "#testimonials" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title:
      "6+ years of professional experience in GIS, Geospatial Analytics, Infrastructure and Utility Mapping, delivering advanced geospatial solutions across Government and Consultancy projects in Pakistan and Saudi Arabia.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/b1.svg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Spatial Data Visualization",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Constantly Improving",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "GIS Project Management and Multidisciplinary Coordination",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "**Delivering Client Focused Infrastructure & Utility Mapping Through Advanced Programming and AI**",
    description: "The Inside Scoop",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export type ProjectCategory =
  | "All"
  | "GeoAI & Deep Learning"
  | "Hydrology & Hazards"
  | "Urban & Climate"
  | "Web GIS & Spatial Modeling";

export const projectCategories: ProjectCategory[] = [
  "All",
  "GeoAI & Deep Learning",
  "Hydrology & Hazards",
  "Urban & Climate",
  "Web GIS & Spatial Modeling",
];

export const projects = [
  
  {
    id: 12,
    title: "Pakistan Flood Monitoring Dashboard",
    des: "Contributed as a Database Administrator to a full-stack flood monitoring platform by managing PostgreSQL/PostGIS spatial databases supporting real-time WAPDA river telemetry and Sentinel-1 SAR data.",
    category: "Web GIS & Spatial Modeling" as ProjectCategory,
    featured: true,
    metrics: ["Database Administration", "PostGIS + GeoServer", "WAPDA Telemetry"],
    highlights: [
      "Managed PostgreSQL/PostGIS databases for storing, organizing and maintaining geospatial datasets and real-time flood monitoring information.",
      "Designed and maintained spatial database schemas, tables, spatial indexes and queries to support efficient geospatial data retrieval and analysis.",
      "Integrated WAPDA river gauge telemetry and Sentinel-1 SAR flood extent datasets into spatial database workflows.",
      "Maintained database performance, data consistency and reliable access to spatial information for flood monitoring and emergency response",
    ],
    img: "/projs/flood-dashboard.png",
    iconLists: ["/ArcGIS-Pro.png", "/geoserver.png"],
    link: "",
  },
  {
    id: 9,
    title: "Landslide Susceptibility Mapping, Azad Kashmir",
    des: "Used GeoAI and Deep Learning (U-Net, ResNet, ConvLSTM) with AHP/Fuzzy Logic spatial MCDA on geotechnical and multi-source Earth observation data. Executed repeat-pass InSAR time-series analysis to trace slope acceleration boundaries and quantify active landslide displacements.",
    category: "GeoAI & Deep Learning" as ProjectCategory,
    featured: true,
    metrics: ["InSAR Time-Series", "U-Net + ConvLSTM", "AHP / Fuzzy MCDA"],
    highlights: [
      "Combined deep learning architectures (U-Net, ResNet, ConvLSTM) with Analytic Hierarchy Process (AHP) and Fuzzy Logic multi-criteria decision analysis.",
      "Executed repeat-pass Interferometric SAR (InSAR) time-series processing to detect millimeter-scale surface deformation and trace slope acceleration boundaries.",
      "Fused lithological, structural, seismic, and hydrometeorological layers to produce high-resolution hazard zonation maps across Azad Kashmir.",
    ],
    img: "/projs/lanslide.png",
    iconLists: ["/python.png", "/gee.png", "/ArcGIS-Pro.png"],
    link: "",
  },
  //{ to be added lately
   // id: 1,
    //title: "Simulating Coastal Inundation Vulnerability and Impact Assessment",
    //des: "Evaluated vulnerability across coastal areas, communities, and critical infrastructure along the Indus River Delta using hydrodynamic simulation and multi-criteria spatial analysis.",
    //category: "Hydrology & Hazards" as ProjectCategory,
    //featured: true,
    //metrics: ["Grouped Project", "HEC-RAS 2D", "Coastal Vulnerability"],
    //highlights: [
      //"Simulated extreme storm surge and sea-level rise inundation scenarios across the Indus River Delta using 2D hydrodynamic modeling.",
      //"Quantified exposure of coastal settlements, agricultural land, and critical infrastructure using multi-temporal satellite imagery.",
      //"Published an interactive ArcGIS StoryMap communicating risk zones and adaptation priorities for decision-makers.",
    //],
    //img: "/projs/coastal.png",
    //iconLists: ["/hecRas.png", "/ArcGIS-Pro.png", "/gee.png"],
    //link: "https://storymaps.arcgis.com/stories/fa7b5148add54d0f9b3ad36bcce96835",
    //linkLabel: "View ArcGIS StoryMap",
  //},
  {
    id: 8,
    title: "Modelling Deforestation Trends & Socio-economic drivers (ANN)",
    des: "Landsat  imagery (2010–2020) for LULC classification and NDVI-based forest cover extraction, ANN-based LULC prediction using the MOLUSCE plugin to forecast 2030 forest cover dynamics, socio economic survey lead to identify most and least influential driver of deforestation.",
    category: "GeoAI & Deep Learning" as ProjectCategory,
    featured: false,
    metrics: ["89.6% Test Accuracy", "Molusce Plugin", "Landsat"],
    highlights: [
      "Landsat satellite imagery using supervised classification and temporal analysis to assess LULC changes, achieving 86.9% overall accuracy and a Kappa coefficient of 0.8505.",
      "Conducted a socio-economic survey among Abbottabad residents, identifying urbanization and agricultural expansion as the primary drivers of forest degradation and decline.",
      "Artificial Neural Network (ANN) through the MOLUSCE plugin to predict future LULC patterns for 2030 and assess potential forest-cover changes..",
    ],
    img: "/projs/forest.png",
    iconLists: ["/ArcGIS-Pro.png"],
    link: "https://storymaps.arcgis.com/stories/1c7e6b4d07724fd98a2ef9a397613519",
    linkLabel: "View ArcGIS Story Map",
  },
  {
    id: 15,
    title: "Himalayan Landscape Dynamics: LULC & LST Analysis (2002-2026)",
    des: "Analyzed twenty-four years of Himalayan landscape dynamics using SVM classification on Landsat imagery to map LULC changes against split-window algorithm retrieved LST. Modeled strong LST-NDVI correlations (R² up to 0.87) to quantify glacier decline (6.37%) and barren expansion (6.47%).",
    category: "Urban & Climate" as ProjectCategory,
    featured: false,
    metrics: ["24-Year Time Series", "R² = 0.87 LST-NDVI", "6.37% Glacier Decline"],
    highlights: [
      "Processed a 24-year multi-decadal Landsat archive (2002–2026) using Support Vector Machine (SVM) classification across rugged Himalayan terrain.",
      "Retrieved Land Surface Temperature via Split-Window algorithms and established strong negative LST–NDVI regression relationships (R² up to 0.87).",
      "Quantified a 6.37% retreat in glacial/snow cover and 6.47% expansion in barren land driven by regional warming.",
    ],
    img: "/projs/himalayan.png",
    iconLists: ["/python.png", "/gee.png"],
    link: "",
  },
  {
    id: 2,
    title: "Comparison of Machine Learning Classifiers",
    des: "Assessed multi-temporal landscape dynamics and their relationships with Land Surface Temperature (LST), topography and socio-economic growth indicators using remote sensing and GIS-based machine learning techniques in ArcGIS Pro.",
    category: "GeoAI & Deep Learning" as ProjectCategory,
    featured: false,
    metrics: ["· SVM ", "LULC & LST Dynamics",],
    highlights: [
      "Applied Random Trees and Support Vector Machine (SVM) classifiers for multi-temporal Land Use / Land Cover (LULC) mapping.",
      "Investigated relationships between urban expansion and Surface Urban Heat Island (SUHI) intensity.",
      "Evaluated classification accuracy using Overall Accuracy, Kappa coefficient.",
    ],
    img: "/projs/lst.png",
    iconLists: ["/ArcGIS-Pro.png",  "/qgis.png"],
  },
  /*{
    id: 5,
    title: "Deriving 10-Meter Land Surface Temperature",
    des: "Downscaled thermal imagery to 10m spatial resolution by fusing Sentinel-2 optical bands, SRTM elevation derivatives, and Landsat thermal data in Google Earth Engine.",
    category: "Urban & Climate" as ProjectCategory,
    featured: false,
    metrics: ["10m Spatial Resolution", "Sentinel-2 + Landsat", "Thermal Downscaling"],
    highlights: [
      "Developed a spatial-spectral thermal sharpening workflow in Google Earth Engine to downscale 30m/100m Landsat LST to 10m resolution.",
      "Used Sentinel-2 spectral indices (NDVI, NDBI, NDWI) and SRTM elevation/aspect as high-resolution explanatory predictors.",
      "Enabled fine-scale urban microclimate and agricultural thermal stress monitoring.",
    ],
    img: "/lst.jpg",
    iconLists: ["/ArcGIS-Pro.png", "/gee.png"],
    link: "https://github.com/",
    linkLabel: "View GEE Code on GitHub",
  },
  */
  {
    id: 13,
    title: "Badswat Glacier Debris Flow Hazard Assessment",
    des: "Modelled and simulated Badswat Glacier debris flow hazard assessment using the RAMMS numerical debris-flow model and 2D HEC-RAS unsteady flow routing.",
    category: "Hydrology & Hazards" as ProjectCategory,
    featured: false,
    metrics: ["RAMMS Debris Flow", "HEC-RAS 2D", "GLOF Hazard"],
    highlights: [
      "Simulated glacial lake outburst flood (GLOF) and debris-flow propagation in the Badswat watershed (Ishkoman Valley, Gilgit-Baltistan).",
      "Parameterized Voellmy-fluid friction coefficients in RAMMS alongside 2D unsteady hydrodynamic routing in HEC-RAS.",
      "Mapped flow depth, velocity, and impact pressure envelopes to delineate downstream community hazard zones.",
    ],
    img: "/projs/badswat.png",
    iconLists: ["/ras.png", "/ramms.webp"],
    link: "",
  },
  /*
  {
    id: 4,
    title: "Delimitation of Electoral Boundaries",
    des: "During inter-census periods: a hybrid spatial optimization approach integrating high-resolution remote sensing population proxies and census datasets.",
    category: "Web GIS & Spatial Modeling" as ProjectCategory,
    featured: false,
    metrics: ["Dasymetric Mapping", "Spatial Optimization", "Census + EO"],
    highlights: [
      "Designed a hybrid GIS workflow to update electoral constituency boundaries during inter-census intervals.",
      "Integrated high-resolution built-up settlement masks from satellite imagery with demographic growth models to disaggregate population density.",
      "Enforced contiguity, compactness, and population-equality constraints through automated spatial analysis.",
    ],
    img: "/projs/electoral.png",
    iconLists: ["/ArcGIS-Pro.png", "/gee.png", "/python.png", "/erdas.png"],
    link: "/NovemberUpdated.pdf",
    linkLabel: "Read Research Paper (PDF)",
  },
  */
  /*{
    id: 6,
    title: "Drought Mapping using Vegetation Condition Index",
    des: "Multi-temporal agricultural and meteorological drought severity assessment using Vegetation Condition Index (VCI) pipelines in Google Earth Engine and ArcGIS Pro.",
    category: "Urban & Climate" as ProjectCategory,
    featured: false,
    metrics: ["VCI Time-Series", "Drought Zonation", "GEE Pipeline"],
    highlights: [
      "Built an automated Google Earth Engine pipeline computing multi-year NDVI anomalies and Vegetation Condition Index (VCI).",
      "Classified seasonal drought severity into Extreme, Severe, Moderate, and Mild categories to support agricultural risk planning.",
      "Produced cartographic drought progression atlases in ArcGIS Pro.",
    ],
    img: "/projs/droughts.png",
    iconLists: ["/ArcGIS-Pro.png", "/gee.png"],
    link: "https://github.com/ahtshammustafa/GoogleEarthEngine/blob/main/droughtMapping",
    linkLabel: "View GEE Code on GitHub",
  },
  */
  //{
    //id: 3,
   // title: "Efficient Mapping of Flood Hazards via UAV & Aerial Imaging",
    //des: "Comprehensive evaluation of drone photogrammetry and aerial imaging techniques for high-resolution flood hazard mapping, highlighting state-of-the-art workflows and operational constraints.",
    //category: "Hydrology & Hazards" as ProjectCategory,
    //featured: false,
   // metrics: ["UAV Photogrammetry", "Centimeter DSM/DTM", "Flood Inundation"],
   // highlights: [
   //   "Evaluated Structure-from-Motion (SfM) drone photogrammetry for generating centimeter-accurate Digital Surface and Terrain Models in flood-prone corridors.",
    //  "Compared UAV-derived micro-topography against satellite DEMs for local hydraulic flood simulation accuracy.",
    //  "Documented operational best practices and sensor limitations for rapid post-disaster reconnaissance.",
    //],
   /// img: "/floods.jpg",
   // iconLists: ["/ArcGIS-Pro.png", "/gee.png", "/python.png"],
   // link: "https://github.com/aliawan-lab/FLOOD-HAZARD",
   // linkLabel: "View Repository",
  //},
  {
    id: 11,
    title: "Jhelum River Basin Flood Susceptibility Mapping",
    des: "Modelled flood susceptibility using ASTER GDEM data in ArcMap via an optimized geo-morphometric ranking approach, evaluating basin gradient, relief, bedrock geology, and sub-basin area to inform government risk reduction strategies.",
    category: "Hydrology & Hazards" as ProjectCategory,
    featured: false,
    metrics: ["Morphometric Ranking", "ASTER GDEM", "20+ Sub-Basins"],
    highlights: [
      "Delineated sub-basins and drainage networks across the Jhelum River catchment using ASTER GDEM.",
      "Computed linear, areal, and relief morphometric parameters (stream frequency, drainage density, ruggedness number, bifurcation ratio).",
      "Ranked sub-basins by flash-flood susceptibility to guide watershed prioritization and mitigation works.",
    ],
    img: "/projs/jhelum.png",
    iconLists: ["/ArcGIS-Pro.png"],
    link: "",
  },
  {
    id: 16,
    title: "Kohat City Urban LULC & LST Analysis (1998-2018)",
    des: "Analyzed LULC dynamics and LST for Kohat City using multi-temporal Landsat imagery, quantifying a 55% built-up expansion and a 4.6°C increase in mean LST, demonstrating the direct impact of urban growth on microclimate.",
    category: "Urban & Climate" as ProjectCategory,
    featured: false,
    metrics: ["+55% Built-Up Growth", "+4.6°C Mean LST", "20-Year Analysis"],
    highlights: [
      "Mapped two decades of urban expansion in Kohat City (1998–2018) using supervised classification of multi-temporal Landsat 5 TM and Landsat 8 OLI/TIRS imagery.",
      "Quantified a 55% increase in impervious built-up surfaces and a corresponding +4.6°C rise in mean Land Surface Temperature.",
      "Demonstrated the spatial coupling between vegetative loss and urban heat island intensification.",
    ],
    img: "/projs/kohat.png",
    iconLists: ["/gee.png", "/ArcGIS-Pro.png"],
    link: "/projs/kohat.png",
    linkLabel: "View Full Map Layout",
  },
  {
    id: 17,
    title: "Peshawar Groundwater Quality Assessment via Landsat 8 & Hyperspectral Data",
    des: "Evaluated the impact of urbanization and agricultural land-use change on Peshawar's groundwater by classifying multi-temporal Landsat images and analyzing 217 tube well samples across 7 parameters, correlating anthropogenic pollution with a 14% rise in methemoglobinemia and elevated UTI/peptic ulcer cases.",
    category: "Urban & Climate" as ProjectCategory,
    featured: false,
    metrics: ["217 Tube Well Samples", "7 Hydro-Parameters", "Environmental Health"],
    highlights: [
      "Interpolated spatial distributions of 7 physicochemical groundwater quality parameters across 217 tube well sampling stations in Peshawar.",
      "Integrated multi-temporal Landsat 8 LULC change trajectories to link urban/agricultural runoff with aquifer contamination plumes.",
      "Correlated nitrate and hardness anomalies with public health records, identifying a 14% rise in methemoglobinemia and waterborne illnesses.",
    ],
    img: "/projs/water-quality.png",
    iconLists: ["/ArcGIS-Pro.png", "/python.png"],
    link: "/projs/water-quality.png",
    linkLabel: "View Full Map Layout",
  },
  {
    id: 18,
    title: "Aedes Albopictus Distribution Modeling, Rawalpindi",
    des: "Constructed high-resolution bioclimatic and LULC datasets from satellite data to model Aedes albopictus mosquito distribution using the MaxEnt algorithm, identifying roadside green patches, winter temperatures, and household waste practices as primary risk factors.",
    category: "Web GIS & Spatial Modeling" as ProjectCategory,
    featured: false,
    metrics: ["MaxEnt Species Modeling", "Bioclimatic + EO", "Vector Risk Map"],
    highlights: [
      "Constructed high-resolution environmental, microclimatic, and LULC predictor rasters from multi-sensor satellite data across Rawalpindi.",
      "Trained Maximum Entropy (MaxEnt) ecological niche models to map habitat suitability for the dengue vector Aedes albopictus.",
      "Identified roadside vegetation patches, winter temperature minima, and solid waste clusters as primary ecological drivers via Jackknife variable importance.",
    ],
    img: "/projs/health.png",
    iconLists: ["/python.png"],
    link: "",
  },
];

export const testimonials = [

  {
    quote:
      "I supervised Muhammad Ali Awan during his Bachelor’s research in Forest Monitoring. He demonstrated professionalism, dedication and a strong interest in forestry and environmental conservation. His research-oriented mindset and enthusiasm for forest assessment and natural resource management were commendable. I am confident that his knowledge and commitment will make him a valuable contributor to the field of forestry and environmental sustainability.",
    name: "Dr. Sabeeka Malik",
    designation: "Professor Forestry & Agriculture",
    institution: "PMAS-Arid University Rawalpindi",
    relationship: "BS Report Supervisor",
    src: "/msabeeka.png",
    link: "https://new.uaar.edu.pk/fcfs/faculty_details.php?dept_id=11&fac_id=279",
  },
  {
    quote:
      "I had the privilege of supervising Muhammad Ali Awan during his Master’s research work. Collaborating with Ali Awan was rewarding, as his professionalism, responsiveness and dedication to research in machine learning (ANN) for landscape dynamics, along with his enthusiasm for remote sensing and GIS programming, make him an excellent addition to any team seeking rigorous analysis and innovation.",
    name: "Dr. Javed Iqbal",
    designation: "Professor & HoD RS/GIS",
    institution: "IGIS · NUST Islamabad",
    relationship: "MS Thesis Supervisor",
    src: "/drjaved.png",
    link: "https://igis.nust.edu.pk/faculty/javed-iqbal-1/",
  },
  {
    quote:
      "Having taught Muhammad Ali Awan in Advanced Remote Sensing and Urban Remote Sensing and co-supervised his research, I saw firsthand his exceptional analytical abilities and dedication. His technical skills in image processing and urban analysis were impressive, and he consistently demonstrated a strong commitment to producing high-quality work. Ali Awan would be a valuable asset to any research or professional team.",
    name: "Dr. Ejaz Hussain",
    designation: "Associate Dean & Professor",
    institution: "IGIS · NUST Islamabad",
    relationship: "MS Co-Supervisor & Professor",
    src: "/drejaz.png",
    link: "https://igis.nust.edu.pk/faculty/ejaz-hussain-1/",
  },
  {
    quote:
      "I had the pleasure of teaching Muhammad Ali Awan during his Master's studies, where his aptitude for Advanced Programming, Geodatabases, and Web GIS, combined with his critical thinking and practical application of complex concepts, set him apart as a top student. His drive to innovate in geospatial fields will make him a valuable asset in any professional or academic setting.",
    name: "Dr. Ali Tahir",
    designation: "Associate Professor & HoD",
    institution: "IGIS · NUST Islamabad",
    relationship: "Web GIS & Geodatabases Professor",
    src: "/drali.png",
    link: "https://igis.nust.edu.pk/faculty/muhammad-ali-tahir-1/",
  },
  {
    quote:
      "I have known Mr. Muhammad Ali Awan for over two years in a professional capacity during which he provided GIS and geospatial support for Environmental Impact Assessment (EIA) studies and environmental planning. He demonstrated strong technical proficiency in geospatial data integration, environmental constraint mapping and impact assessment. His ability to transform complex spatial information into clear maps and meaningful analytical outputs supported environmental evaluations and infrastructure planning. He has consistently shown technical competence, dedication and professionalism and I am confident he will continue to excel in his career.",
    name: "Amir Zaman",
    designation: "Environmental Manager",
    institution: "Leaf Global - Jeddah KSA",
    relationship: "Resident Engineer / Environmental Manager",
    src: "/amir.png",
    link: "https://www.linkedin.com/in/sardar-aamir-zaman-renvp-552714223/",
  },
];

export const companies = [
  {
    id: 1,
    name: "QGIS",
    img: "/qgis.png",
    nameImg: "/qgis.svg",
  },
  {
    id: 2,
    name: "ENVI",
    img: "/envi.png",
    nameImg: "/envi.svg",
  },
  {
    id: 3,
    name: "Google Earth Engine",
    img: "/gee.png",
    nameImg: "/gee.svg",
  },
  {
    id: 4,
    name: "AutoCAD",
    img: "/autocad.png",
    nameImg: "/ol.svg",
  },
  {
    id: 5,
    name: "ArcGIS Pro",
    img: "/ArcGIS-Pro.png",
    nameImg: "/arcgispro.svg",
  },
  {
    id: 6,
    name: "SQL Server",
    img: "/sql.png",
    nameImg: "/python.svg",
  },
  {
    id: 7,
    name: "SNAP",
    img: "/snap1.png",
    nameImg: "/js.svg",
  },
  {
    id: 8,
    name: "ERDAS Imagine",
    img: "/erdas.png",
    nameImg: "/erdas.svg",
  },
  {
    id: 9,
    name: "Global Mapper",
    img: "/gmp.png",
    nameImg: "/gmp.svg",
  },
  {
    id: 10,
    name: "GitHub",
    img: "/github.png",
    nameImg: "/leaflet.svg",
  },
  {
    id: 11,
    name: "Geodatabase",
    img: "/geodatabase.png",
    nameImg: "/geoserver.svg",
  },
  {
    id: 12,
    name: "ArcGIS Enterprise",
    img: "/arcgis-enterprise.png",
    nameImg: "/react.svg",
  },
  {
    id: 13,
    name: "Teams",
    img: "/teams.png",
    nameImg: "/nextname.svg",
  },
  {
    id: 14,
    name: "Excel",
    img: "/excel.png",
    nameImg: "/ras.svg",
  },
  {
    id: 15,
    name: "Word",
    img: "/word.png",
    nameImg: "/ramms.svg",
  },
  {
    id: 16,
    name: "Power Point",
    img: "/powerpoint.png",
    nameImg: "/cs.svg",
  },
];

export const MyEducation = [
  {
    id: 1,
    title: "MS Remote Sensing and GIS",
    subtitle: "(2020 - 2022)",
    desc: "National University of Sciences and Technology, Islamabad, Pakistan",
    className: "md:col-span-2",
    thumbnail: "/nust.png",
  },
  {
    id: 2,
    title: "BS Forestry",
    subtitle: "(2015 - 2019)",
    desc: "PMAS - Arid Agriculture University Rawalpindi, Pakistan",
    className: "md:col-span-2",
    thumbnail: "/pmas.png",
  },
  {
    id: 3,
    title: "Advanced SAR Analysis and AI Applications",
    subtitle: "(29 Oct 2023 - 29 Dec 2023)",
    desc: "Galaxy Space, Beijing, China",
    className: "md:col-span-2",
    thumbnail: "/galaxy.png",
  },
];

export const workExperience = [
  {
    id: 1,
    title: "GIS Manager ",
    subtitle: "Hanmi Global MENA – Riyadh, Saudi Arabia\n(September 2026 - Present)",
    desc: "Developing and Managing GIS database design, enterprise geodatabases and spatial data management for engineering and infrastructure projects. Delivering engineering, topographical, thematic and infrastructure mapping to support planning, design, construction and project monitoring. Integrating CAD–GIS and BIM–GIS data while maintaining coordinate accuracy, georeferencing, geometry and attribute integrity. Performing GIS data quality control and validation of contractor submissions while coordinating with clients, survey teams and engineering departments to ensure data compliance, resolve discrepancies and meet project standards. Producing standardized GIS deliverables, optimized spatial datasets and professional map visualizations aligned with client requirements and project objectives.",
    className: "md:col-span-2",
    thumbnail: "/hanmi.png",
  },
  {
    id: 2,
    title: "GIS Analyst",
    subtitle:
      "Leaf Global Environmental Services – Jeddah, Saudi Arabia\n(June 2024 - August 2026)",
    desc: "Integrated satellite imagery, field coordinates and multi-source spatial datasets into environmental baseline databases supporting EIA studies and environmental assessments. Performed environmental sensitivity, terrain and constraint modelling to identify protected habitats, hazardous terrain and restricted development zones. Conducted runoff modelling, habitat fragmentation analysis and MCDA-based site suitability assessments to optimize infrastructure routes. Analysed satellite imagery and historical LULC data to assess land-use change, vegetation health, urban expansion and long-term environmental impacts. Delivered validated spatial datasets, optimized geodatabases, publication-ready maps and interactive Web GIS applications while supporting regulatory compliance, client coordination and post-construction environmental monitoring.",
    className: "md:col-span-2",
    thumbnail: "/leaf.png",
  },
  {
    id: 3,
    title: "Senior GIS Analyst",
    subtitle: "Government of Pakistan (Ministry of Defense) – Islamabad, Pakistan\n(August 2021 - April 2024)",
    desc: " Administered enterprise GIS databases and server-integrated geodatabases for centralized spatial data management, map publishing and web-based GIS access. Conducted SAR backscatter analysis, terrain characterization, watershed assessment, land surface monitoring, object identification and satellite/UAV data processing for corridor mapping, geological surveys and 3D terrain visualization. Conducted numerical modelling for disaster management, photogrammetry, slope mapping, terrain analysis and infrastructure mapping using SPOT, Pleiades, PRSS, RADAR and LiDAR datasets.Converted CAD drawings into GIS layers, performed spatial data validation and quality control, prepared routing datasets and structured SQL Server databases for web mapping integration using Python, SQL Server and HTML. Applied machine learning, remote sensing and predictive spatial analysis for feature classification and change detection while preparing GIS reports and PowerPoint presentations for senior leadership and providing technical GIS training to junior personnel.  ",
    className: "md:col-span-2",
    thumbnail: "/gop.png",
  },
  {
    id: 4,
    title: "Assistant GIS Analyst (Urban Planner)",
    subtitle:
      "PropSure Digital Solution (Graana.com) – Islamabad, Pakistan\n(September 2020 - July 2021)",
    desc: "Performed urban GIS analysis, geospatial database management, spatial data processing, parcel mapping, attribute management and road network validation to support urban planning, infrastructure development, land-use assessment and Web GIS applications. Prepared and validated spatial datasets through georeferencing, image classification, topology checks, coordinate accuracy assessment and raster/vector processing. Integrated parcel boundaries, plot attributes and land-use information into interactive web maps while ensuring data integrity, accurate search and retrieval and reliable road network connectivity.",
    className: "md:col-span-2",
    thumbnail: "/prop.png",
  },
];

export const socialMedia = [
  {
    id: 1,
    name: "GitHub",
    img: "/git.svg",
    link: "https://github.com/aliawan-lab",
  },
  /*{
    id: 2,
    name: "X (Twitter)",
    img: "/twit.svg",
    link: "https://x.com/bc03f7b269d147f?s=11&t=7jhpUivqoOLT0mNXQlqZDg",
  },*/
  {
    id: 3,
    name: "LinkedIn",
    img: "/link.svg",
    link: "https://www.linkedin.com/in/muhammad-ali-awan-546960222",
  },
  /*{
    id: 4,
    name: "YouTube",
    img: "/yt.svg",
    //link: "https://www.youtube.com/channel/UCiLHDf1Bzj7nxHHDbgJlcng",
  },*/
];
