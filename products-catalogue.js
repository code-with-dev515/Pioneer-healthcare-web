;(() => {

    const modal = document.getElementById("productModal")
    const modalContent = document.getElementById("modalContent")
    const productsGrid = document.getElementById("productsGrid")
    const closeButton = document.getElementById("modalClose")

    if (!modal || !modalContent || !productsGrid) return

    const imagePath = "https://sashahealthcare.com/wp-content/uploads/"

    const phoneNumber = "917073734854"

    const originalTitle = document.title

    let currentProduct = null
    let currentImage = 0
    let quantity = 1
    let gallery = []
    let touchStart = null
    let previousFocus = null

    const categoryDescriptions = {

        "ct-scan": {
            title: "Computed Tomography Systems",
            description: "Computed tomography systems provide cross-sectional imaging for diagnostic departments, hospitals and imaging centres.",
            features: [
                "Cross-sectional diagnostic imaging",
                "Image reconstruction capabilities",
                "Radiology workflow integration",
                "Configurable scanning protocols"
            ],
            requirements: "Confirm the installed detector configuration, X-ray tube usage, reconstruction software, electrical supply and room dimensions."
        },

        "mri": {
            title: "Magnetic Resonance Imaging",
            description: "MRI systems use magnetic fields and radiofrequency technology to produce detailed diagnostic images of internal anatomical structures.",
            features: [
                "Multi-planar imaging",
                "Soft tissue visualisation",
                "Specialised imaging coils",
                "Configurable examination protocols"
            ],
            requirements: "Confirm magnet specifications, coil availability, shielding requirements, cooling infrastructure and installation dimensions."
        },

        "cath-lab": {
            title: "Interventional Imaging Systems",
            description: "Cath lab systems support image-guided cardiovascular and interventional procedures through specialised X-ray imaging equipment.",
            features: [
                "Real-time imaging",
                "Interventional workflow support",
                "Patient positioning systems",
                "Digital image management"
            ],
            requirements: "Confirm detector size, mounting configuration, table specifications, room clearances and included imaging software."
        },

        "digital-xray": {
            title: "Digital Radiography Systems",
            description: "Digital radiography equipment supports diagnostic imaging through electronic image acquisition, processing and storage.",
            features: [
                "Digital image acquisition",
                "Radiography workstation integration",
                "Image processing options",
                "Diagnostic department workflow"
            ],
            requirements: "Confirm detector dimensions, generator power, workstation configuration and network connectivity."
        },

        "mammography": {
            title: "Breast Imaging Systems",
            description: "Mammography equipment is designed for dedicated breast imaging applications in screening and diagnostic environments.",
            features: [
                "Dedicated breast imaging",
                "Specialised positioning equipment",
                "Image review capabilities",
                "Clinical workflow integration"
            ],
            requirements: "Confirm available imaging modes, detector type, compression accessories and workstation configuration."
        },

        "pet-ct": {
            title: "PET-CT Imaging Systems",
            description: "PET-CT systems combine functional PET imaging with anatomical CT imaging within an integrated diagnostic platform.",
            features: [
                "Combined PET and CT imaging",
                "Image registration",
                "Cross-sectional visualisation",
                "Nuclear medicine workflow support"
            ],
            requirements: "Confirm PET detector configuration, CT specifications, reconstruction software and site preparation requirements."
        },

        "c-arm": {
            title: "C-Arm Imaging Equipment",
            description: "C-arm equipment provides fluoroscopic imaging for suitable surgical and interventional environments.",
            features: [
                "Fluoroscopic imaging",
                "Flexible positioning",
                "Procedure room integration",
                "Image display systems"
            ],
            requirements: "Confirm detector dimensions, movement range, generator capacity and monitor configuration."
        },

        "gamma-camera": {
            title: "Nuclear Medicine Equipment",
            description: "Gamma camera systems support nuclear medicine imaging through specialised radiation detection and image acquisition technology.",
            features: [
                "Nuclear medicine imaging",
                "Detector-based acquisition",
                "Image reconstruction",
                "Examination workflow integration"
            ],
            requirements: "Confirm detector specifications, collimators, acquisition software and available system configurations."
        },

        "ct-tubes": {
            title: "CT X-Ray Tubes",
            description: "CT X-ray tubes are replacement components for compatible computed tomography equipment.",
            features: [
                "Model-specific compatibility",
                "X-ray generation",
                "Replacement component options",
                "Technical compatibility assessment"
            ],
            requirements: "Provide your scanner model, existing tube part number and system serial number before confirming compatibility."
        }

    }

    const additionalImages = {

        "GE Discovery CT750 HD 64": [
            "2025/12/GE-Discovery-CT750-HD-64-2.png"
        ],

        "GE Optima CT660 64": [
            "2025/12/19.png"
        ],

        "GE Revolution ACTs 64": [
            "2025/12/GE-Revolution-ACTs-64-2.png"
        ],

        "GE Revolution Apex": [
            "2025/12/GE-Revolution-Apex.png",
            "2025/12/GE-Revolution-Apex-2.png"
        ],

        "GE Revolution EVO": [
            "2025/12/GE-Revolution-EVO-2-1.png"
        ],

        "GE Revolution HD": [
            "2025/12/GE-Revolution-HD-2.png"
        ],

        "Philips Access CT": [
            "2025/12/Philips-Access-CT.png",
            "2025/12/Philips-Access-CT-2.png"
        ],

        "GE Discovery MR750w 3T": [
            "2025/11/GE-Discovery-MR750w-3T.png",
            "2025/11/GE-Discovery-MR750w-3T-2.png"
        ],

        "GE Optima MR360 1.5T": [
            "2025/11/GE-Optima-MR360-1.5T-2.png"
        ],

        "GE Signa Architect 3T": [
            "2025/11/GE-Signa-Architect-3T-2.png"
        ],

        "GE Signa Artist 1.5T": [
            "2025/11/GE-Signa-Artist-1.5T-2.png"
        ],

        "GE Signa Explorer 1.5T": [
            "2025/11/GE-Signa-Explorer-1.5T-2.png"
        ],

        "GE Signa HDxt 1.5T": [
            "2025/11/GE-Signa-HDxt-1.5T-2.png"
        ],

        "GE Signa Pioneer 3T": [
            "2025/11/GE-Signa-Pioneer-3T-2.png"
        ],

        "GE Signa Premier 3T": [
            "2025/11/GE-Signa-Premier-3T-2.png"
        ],

        "GE Signa Voyager 1.5T": [
            "2025/11/GE-Signa-Voyager-1.5T-2.png"
        ],

        "Siemens Magnetom Aera 1.5T": [
            "2025/11/Untitled-design-2.png"
        ],

        "Siemens Magnetom Avanto 1.5T": [
            "2025/11/Magnetom-Avanto-1.5T-1.jpg"
        ],

        "Siemens Magnetom Essenza 1.5T": [
            "2025/11/greenfiled-1.jpg"
        ],

        "Philips Allura Xper FD10": [
            "2025/12/Philips-Allura-Xper-FD10-2.png"
        ],

        "Philips Allura Xper FD20": [
            "2025/12/16.png"
        ],

        "Philips Azurion 3": [
            "2025/12/Philips-Azurion-3-2.png"
        ],

        "Philips Azurion 7 B20/15": [
            "2025/12/Philips-Azurion-7-B2015.png",
            "2025/12/Philips-Azurion-7-B2015-2.png"
        ],

        "Siemens Artis One": [
            "2025/12/Siemens-Artis-One.png",
            "2025/12/Siemens-Artis-One-2.png"
        ],

        "Siemens Axiom Artis Series": [
            "2025/12/Siemens-Axiom-Artis-Series.png"
        ],

        "Philips Brilliance 64": [
            "2025/12/Philips-Brilliance-64-2.png"
        ],

        "Philips Brilliance iCT 256": [
            "2025/12/Philips-Brilliance-iCT-256-2.png"
        ],

        "Philips iCT 128": [
            "2025/12/Philips-iCT-128-2.png"
        ],

        "Philips Ingenuity 64": [
            "2025/12/Philips-Ingenuity-64-2.png"
        ],

        "Siemens Somatom Definition AS+": [
            "2025/12/Siemens-Somatom-Definition-AS-2.png"
        ],

        "Siemens Somatom go.All 64": [
            "2025/12/Siemens-Somatom-go.All-64-2.png"
        ],

        "Siemens Somatom go.Now": [
            "2025/12/Siemens-Somatom-go.Now-2.png"
        ],

        "Siemens Somatom go.Top": [
            "2025/12/Siemens-Somatom-go.Top-2.png"
        ],

        "Siemens Somatom go.Up": [
            "2025/12/Siemens-Somatom-go.Up_.png",
            "2025/12/Siemens-Somatom-go.Up-2.png"
        ],

        "Philips Achieva 1.5T": [
            "2025/11/Philips-Achieva-1.5T.png",
            "2025/11/Philips-Achieva-1.5T-2.png"
        ],

        "Philips Achieva TX 3T": [
            "2025/11/Philips-Achieva-TX-3T.png",
            "2025/11/Philips-Achieva-TX-3T-2.png"
        ],

        "Philips Ingenia 1.5T": [
            "2025/11/Philips-Ingenia-1.5T.png",
            "2025/11/Philips-Ingenia-1.5T-2.png"
        ],

        "Siemens Magnetom Amira 1.5T": [
            "2025/11/Siemens-Magnetom-Amira-1.5T-2.png"
        ],

        "Siemens Magnetom Prisma 3T": [
            "2025/11/Siemens-Magnetom-Prisma-3T.png"
        ],

        "Siemens Magnetom Sempra 1.5T": [
            "2025/11/Siemens-Magnetom-Sempra-1.5T-2.png"
        ],

        "Siemens Magnetom Skyra 3T": [
            "2025/11/Siemens-Magnetom-Skyra-3T-2.png"
        ],

        "Siemens Magnetom Sola 1.5T": [
            "2025/11/Siemens-Magnetom-Sola-1.5T.png",
            "2025/11/Siemens-Magnetom-Sola-1.5T-2.png"
        ],

        "Siemens Magnetom Trio 3T": [
            "2025/11/Siemens-Magnetom-Trio-3T-2.png"
        ],

        "Siemens Magnetom Verio 3T": [
            "2025/11/Siemens-Magnetom-Verio-3T-2.png"
        ],

        "Siemens Magnetom Vida 3T": [
            "2025/11/Siemens-Magnetom-Vida-3T-2.png"
        ],

        "Siemens Magnetom Symphony 1.5T": [
            "2025/11/Siemens-megnetom-symphony-1.5T.png"
        ]

    }

    const extraSpecs = {

        "Siemens Magnetom Skyra 3T": {
            "Field Strength": "3 Tesla",
            "Bore Diameter": "70 cm",
            "Technology": "Tim 4G",
            "Workflow": "Dot automation",
            "Gradient Amplitude": "Up to 45 mT/m",
            "Slew Rate": "Up to 200 T/m/s",
            "Coil Technology": "Tim 4G combinations",
            "Patient Table Capacity": "Up to 250 kg",
            "Noise Control": "Quiet Suite",
            "Magnet Cooling": "Zero boil-off design",
            "Energy Management": "Power-saving design",
            "Applications": "Neurology, MSK, cardiac, abdominal, oncology and vascular imaging"
        },

        "Siemens Magnetom Vida 3T": {
            "Technology": "BioMatrix",
            "Gradient System": "Up to 45 mT/m",
            "Slew Rate": "Up to 200 T/m/s",
            "Coil Technology": "Tim 4G",
            "Table Capacity": "Up to 250 kg",
            "Noise Reduction": "Quiet Suite",
            "Applications": "Neuro, spine, MSK, cardiac and abdominal imaging"
        },

        "Siemens Magnetom Prisma 3T": {
            "Gradient System": "XR 80/200",
            "Gradient Amplitude": "80 mT/m",
            "Slew Rate": "200 T/m/s",
            "Technology": "Tim 4G",
            "Table Capacity": "Up to 250 kg",
            "Applications": "Neuro, fMRI, DTI, cardiac and research imaging"
        },

        "Siemens Magnetom Aera 1.5T": {
            "Patient Table Capacity": "Up to 250 kg"
        },

        "Siemens Magnetom Avanto 1.5T": {
            "Patient Table Capacity": "Up to 200 kg"
        },

        "Siemens Magnetom Essenza 1.5T": {
            "RF Channels": "8 or 16 channels",
            "Coil Elements": "Up to 46 depending on configuration"
        },

        "Siemens Magnetom Amira 1.5T": {
            "Coil Technology": "Tim 4G",
            "Coil Elements": "Up to 96",
            "Receiver Channels": "16 or 24"
        },

        "Siemens Magnetom Sola 1.5T": {
            "Technology": "BioMatrix",
            "Coil System": "Tim 4G",
            "Acceleration": "Turbo Suite",
            "Table Capacity": "Up to 250 kg",
            "Noise Reduction": "Quiet Suite"
        },

        "Siemens Magnetom Trio 3T": {
            "Technology": "Tim",
            "Coil System": "Multi-channel coils",
            "Patient Table Capacity": "Up to 250 kg",
            "Helium Management": "Zero boil-off system"
        },

        "Siemens Magnetom Verio 3T": {
            "Technology": "Tim",
            "Coil System": "Tim-compatible coils",
            "Patient Table Capacity": "Up to 250 kg",
            "Helium Management": "Zero boil-off system"
        },

        "Siemens Magnetom Harmony 1.5T": {
            "Magnet Type": "Superconducting",
            "Bore Diameter": "60 cm",
            "Table Capacity": "Approx. 180 kg",
            "Gradient Strength": "Up to 30 mT/m"
        },

        "Siemens Magnetom Sempra 1.5T": {
            "Table Capacity": "Approx. 200 kg"
        },

        "Siemens Magnetom Symphony 1.5T": {
            "Platform": "syngo",
            "Gradient Strength": "Up to 30 mT/m",
            "Coil System": "Integrated coil combinations"
        },

        "Philips Ingenia 1.5T": {
            "Technology": "dStream",
            "Bore Size": "70 cm",
            "RF Channels": "16–32 depending on configuration",
            "Gradient Strength": "Up to 45 mT/m",
            "Table Capacity": "Approx. 250 kg"
        },

        "Philips Achieva 1.5T": {
            "Magnet Type": "Superconducting",
            "Bore Size": "60 cm",
            "RF Channels": "8–16",
            "Table Capacity": "Approx. 200–250 kg",
            "Field of View": "Up to 50 cm",
            "Imaging Modes": "T1, T2, FLAIR, DWI, MRA, fMRI, MRCP"
        },

        "Philips Achieva TX 3T": {
            "Technology": "MultiTransmit RF",
            "Bore Size": "60 cm",
            "Coil Options": "Multi-channel coils",
            "Magnet Type": "Superconducting"
        },

        "Philips Gyroscan 1.5T": {
            "Bore Size": "60 cm",
            "RF Channels": "8–16",
            "Gradient Strength": "Up to approximately 30 mT/m",
            "Patient Table Capacity": "Approx. 200–250 kg"
        },

        "GE Signa Voyager 1.5T": {
            "Coil Technology": "AIR Technology",
            "Table Capacity": "Up to 250 kg",
            "Noise Reduction": "Acoustic noise reduction",
            "Workflow": "Automated protocols"
        },

        "GE Signa HDxt 1.5T": {
            "Gradient Amplitude": "Up to 33 mT/m",
            "Slew Rate": "120 T/m/s",
            "Table Capacity": "Up to 227 kg",
            "Technology": "OpTix digital RF, ASSET"
        },

        "GE Signa Excite 1.5T": {
            "Technology": "EXCITE",
            "Bore Size": "60 cm",
            "Patient Table Capacity": "Up to 227 kg",
            "Coil System": "Specialty and multi-purpose coils"
        },

        "GE Signa Explorer 1.5T": {
            "Coil Technology": "GE Flex Coils",
            "Patient Table Capacity": "Up to 227 kg"
        },

        "GE Optima MR360 1.5T": {
            "RF Technology": "OpTix digital RF",
            "Table Capacity": "Approx. 227–250 kg",
            "Coil System": "Flexible GE coils"
        },

        "GE Brivo MR355 1.5T": {
            "Bore Diameter": "70 cm",
            "Gradient Strength": "23 mT/m",
            "RF Coils": "Multi-channel"
        },

        "GE BrightSpeed 16": {
            "Table Weight Capacity": "Approx. 450 lbs",
            "Image Reconstruction": "3D and multiplanar",
            "Dose Management": "Automatic mA modulation",
            "Applications": "Neuro, chest, abdominal, angiography and trauma imaging"
        },

        "GE BrightSpeed 32": {
            "Slices": "32 slices",
            "Detector Type": "Multi-row detector"
        },

        "GE Discovery CT750 HD 64": {
            "Slices": "64 slices",
            "Reconstruction Technology": "ASiR / Veo",
            "Tube Capacity": "6.3 MHU depending on configuration"
        },

        "GE LightSpeed 16": {
            "Slices": "16 slices",
            "Gantry Bore": "70 cm",
            "Rotation Speed": "0.5–0.7 seconds",
            "Generator Power": "40–60 kW depending on configuration",
            "Table Capacity": "Approx. 204 kg",
            "Reconstruction": "2D, 3D, MPR, volume rendering"
        },

        "GE LightSpeed Pro 16": {
            "Slices": "16 slices",
            "Detector Type": "Multi-row detector"
        },

        "GE LightSpeed Ultra 32": {
            "Slices": "32 slices",
            "Rotation Speed": "As low as 0.5 seconds",
            "Gantry Bore": "70 cm",
            "Generator Power": "40–60 kW",
            "Table Capacity": "Approx. 204 kg"
        },

        "GE LightSpeed VCT 64": {
            "Table Capacity": "Approx. 204 kg",
            "Reconstruction": "2D, 3D, MPR, volume rendering",
            "Dose Management": "Automatic mA modulation"
        },

        "GE Optima CT520": {
            "Table Capacity": "Approx. 204 kg",
            "Dose Management": "Automatic mA modulation"
        },

        "GE Optima CT660 64": {
            "Slices": "64 slices",
            "Dose Reduction": "ASiR / SmartDose"
        },

        "GE Revolution EVO": {
            "Reconstruction": "ASiR-V",
            "Table Capacity": "Up to 227 kg"
        },

        "GE Revolution HD": {
            "Table Capacity": "Approx. 227 kg"
        },

        "Philips Access CT": {
            "Gantry Aperture": "Approx. 70 cm",
            "Rotation Time": "As low as 0.5 seconds"
        },

        "Philips Brilliance 16": {
            "Slices": "16 slices",
            "Detector Type": "Multi-row detector"
        },

        "Philips Brilliance 64": {
            "Slices": "64 slices",
            "Detector Type": "Solid-state detector"
        },

        "Philips Brilliance iCT 256": {
            "Slices": "256 slices"
        },

        "Philips iCT 128": {
            "Slices": "128 slices",
            "Reconstruction": "Iterative reconstruction",
            "Table Capacity": "Approx. 205–227 kg"
        },

        "Philips iCT Elite": {
            "Slices": "256 slices",
            "Detector Rows": "128 × 0.625 mm",
            "Coverage": "80 mm"
        },

        "Philips Ingenuity 64": {
            "Slices": "64 slices",
            "Reconstruction": "iDose4, MAR"
        },

        "Philips Ingenuity Core 32": {
            "Slices": "32 slices"
        },

        "Philips Ingenuity CT 128": {
            "Slices": "128 slices",
            "Generator": "High-frequency generator"
        },

        "Philips MX 16": {
            "Slices": "16 slices"
        },

        "Siemens Somatom Definition AS 64": {
            "Slices": "64 slices",
            "Dose Management": "CARE Dose4D",
            "Table Capacity": "Up to 227 kg",
            "Workflow": "FAST CARE"
        },

        "Siemens Somatom Definition AS+": {
            "Tube Voltage": "70–140 kV",
            "Dose Management": "CARE Dose4D, IRIS, SAFIRE"
        },

        "Siemens Somatom Definition Edge": {
            "Tube Voltage": "70–140 kV",
            "Dose Management": "SAFIRE, CARE Dose4D",
            "Workflow": "FAST automation"
        },

        "Siemens Somatom go.All 64": {
            "Slices": "64 slices",
            "Tube Voltage": "70–130 kV",
            "Table Capacity": "Approx. 227 kg",
            "Dose Management": "Tin Filter, CARE Dose4D, DoseGO"
        },

        "Siemens Somatom go.Now": {
            "Slices": "32 slices",
            "Tube Voltage": "70–130 kV",
            "Table Capacity": "Approx. 227 kg",
            "Field of View": "Up to 500 mm"
        },

        "Siemens Somatom go.Top": {
            "Tube Voltage": "70–130 kV",
            "Table Capacity": "Approx. 227 kg",
            "Workflow": "Tablet-based operation"
        },

        "Siemens Somatom go.Up": {
            "Gantry Aperture": "70 cm",
            "Tube Voltage": "70–130 kV",
            "Tube Current": "Up to 345 mA",
            "Detector Technology": "Stellar detector",
            "Field of View": "Up to 500 mm",
            "Table Capacity": "Approx. 227 kg"
        },

        "GE Innova 2100": {
            "Detector": "20 cm flat panel"
        },

        "GE Innova 3100": {
            "Detector Size": "30 × 30 cm"
        },

        "Philips Allura Xper FD10": {
            "System Type": "Single-plane interventional X-ray",
            "Imaging Modes": "Fluoroscopy, DSA, cine, roadmapping"
        },

        "Philips Allura Xper FD20": {
            "Imaging Modes": "Fluoroscopy, DSA, roadmap, cine",
            "X-Ray Generator": "High-output generator"
        },

        "Philips Azurion 3": {
            "Imaging Technology": "Flat detector",
            "Table": "Floating",
            "Connectivity": "Patient data management"
        },

        "Philips Azurion 5": {
            "System Type": "Image-guided therapy",
            "Imaging Modes": "2D, fluoroscopy, roadmap, DSA",
            "Connectivity": "PACS, RIS/HIS"
        },

        "Philips Azurion 7 B20/15": {
            "Geometry": "Biplane",
            "Frontal Detector": "20 inches",
            "Lateral Detector": "15 inches"
        },

        "Philips Azurion 7 M12": {
            "Geometry": "Monoplane",
            "Detector": "12 inches",
            "Mount Options": "Ceiling or floor"
        },

        "Siemens Artis One": {
            "System Family": "Angiography",
            "Edition X Stand": "Multiaxis floor mount"
        },

        "Siemens Artis Q": {
            "System Family": "Angiography",
            "Configurations": "Floor, ceiling or biplane"
        },

        "Siemens Artis Zee": {
            "C-Arm Depth": "92.5 cm",
            "Table Rotation": "120°",
            "Patient Coverage": "185 cm",
            "Lift Speed": "4 cm/s"
        },

        "Allengers MARS 4.2": {
            "Technology": "Digital radiography",
            "Detector": "Flat-panel detector",
            "Generator Power": "32–50 kW options",
            "Connectivity": "DICOM, PACS, RIS"
        },

        "GE Definium 5000": {
            "Technology": "Digital radiography",
            "Detector": "Flat-panel detector",
            "Connectivity": "PACS / RIS"
        },

        "GE Definium 8000 Series": {
            "Technology": "Digital radiography",
            "Detector": "Flat-panel digital detector",
            "Connectivity": "DICOM"
        },

        "Siemens Multix Fusion": {
            "Load Capacity": "Approx. 300 kg depending on configuration",
            "Connectivity": "DICOM"
        },

        "GE Senographe DS": {
            "Detector": "CsI / a-Si",
            "Pixel Pitch": "100 μm",
            "Field of View": "23 × 19.2 cm"
        },

        "GE Senographe Essential": {
            "Detector": "CsI / a-Si",
            "Pixel Pitch": "100 μm",
            "Field of View": "24 × 30.7 cm"
        },

        "GE Senographe Pristina": {
            "Detector": "Flat-panel digital detector",
            "Connectivity": "DICOM, PACS, RIS, HIS",
            "Imaging Options": "Screening, diagnostic and optional tomosynthesis"
        },

        "Siemens Mammomat Novation DR": {
            "Detector": "Amorphous selenium",
            "Active Area": "24 × 29 cm",
            "Mode": "Full-field digital"
        },

        "Siemens Biograph 16": {
            "Slices": "16 slices",
            "Opening": "70 cm"
        },

        "Siemens PET-CT 16 slice": {
            "Slices": "16 slices"
        },

        "Siemens Symbia Intevo Excel": {
            "Tunnel Diameter": "70 cm",
            "Tunnel Length": "89 cm",
            "Generator": "40 kW",
            "Voltage Options": "80 / 110 / 130 kV",
            "Energy Window": "35–588 keV"
        },

        "Siemens Symbia Evo": {
            "Detector Area": "53.3 × 38.7 cm",
            "Crystal Thickness": "3/8 or 5/8 inch",
            "Energy Window": "35–588 keV"
        }

    }

    const replacementImages = {

        "GE Revolution Apex":
            "2025/12/GE-Revolution-Apex.png",

        "Philips Access CT":
            "2025/12/Philips-Access-CT.png",

        "Philips Azurion 7 B20/15":
            "2025/12/Philips-Azurion-7-B2015.png",

        "Siemens Artis One":
            "2025/12/Siemens-Artis-One.png",

        "Siemens Artis Q Ceiling":
            "2025/12/Siemens-Artis-Q-Ceiling.png",

        "Siemens Axiom Artis Series":
            "2025/12/Siemens-Axiom-Artis-Series-2-1.png",

        "Allengers MARS 4.2":
            "2025/12/Allengers-MARS-4.2.png",

        "Allengers portable x ray":
            "2025/12/Allengers-portable-x-ray.png",

        "GE Definium 5000":
            "2025/12/GE-Definium-5000.png",

        "GE Definium 8000 Series":
            "2025/12/GE-Definium-8000-Series.png",

        "GE Alpha RT":
            "2025/12/GE-Alpha-RT.png",

        "Philips Ingenuity CT 128":
            "2025/12/Philips-Ingenuity-CT-128.png",

        "Siemens Somatom go.Up":
            "2025/12/Siemens-Somatom-go.Up_.png",

        "Philips Achieva 1.5T":
            "2025/11/Philips-Achieva-1.5T.png",

        "Philips Achieva TX 3T":
            "2025/11/Philips-Achieva-TX-3T.png",

        "Philips Gyroscan 1.5T":
            "2025/11/Philips-Gyroscan-1.5T.png",

        "Philips Ingenia 1.5T":
            "2025/11/Philips-Ingenia-1.5T.png",

        "Siemens Magnetom Harmony 1.5T":
            "2025/11/Siemens-Magnetom-Harmony-1.5T.png",

        "Siemens Magnetom Sola 1.5T":
            "2025/11/Siemens-Magnetom-Sola-1.5T.png"

    }

    function normalize(value) {
        return String(value)
            .toLowerCase()
            .replaceAll("+", "plus")
            .replace(/[^a-z0-9]/g, "")
    }

    function findData(object, name) {

        const key = Object.keys(object).find(
            item => normalize(item) === normalize(name)
        )

        return key ? object[key] : null

    }

    function escapeHTML(value) {

        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;")

    }

    function createSlug(name) {

        return name
            .toLowerCase()
            .replaceAll("+", " plus ")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/^-|-$/g, "")

    }

    products.forEach(product => {

        const images = findData(additionalImages, product.name) || []

        const specifications = findData(extraSpecs, product.name) || {}

        const newImage = findData(replacementImages, product.name)

        if (newImage) {
            product.img = imagePath + newImage
            product.generic = false
        }

        product.gallery = [
            ...new Set([
                product.img,
                ...(product.gallery || []),
                ...images.map(image => imagePath + image)
            ].filter(Boolean))
        ]

        const existingSpecs = { ...(product.spec || {}) }

        Object.entries(specifications).forEach(([key, value]) => {

            const existingKey = Object.keys(existingSpecs).find(
                item => normalize(item) === normalize(key)
            )

            if (existingKey) {
                delete existingSpecs[existingKey]
            }

            existingSpecs[key] = value

        })

        product.spec = existingSpecs

        if (normalize(product.name) === normalize("Siemens Magnetom Skyra 3T")) {
            product.spec = { ...specifications }
        }

        if (normalize(product.name) === normalize("Philips Azurion 3")) {
            delete product.spec["Table Load Capacity"]
        }

        if (normalize(product.name) === normalize("Siemens Magnetom Sempra 1.5T")) {
            delete product.spec["Bore Diameter"]
        }

        product.slug = createSlug(product.name)

    })

    function getCategory(product) {

        return categories[product.cat] || product.cat || "Medical Equipment"

    }

    function getCategoryInfo(product) {

        return categoryDescriptions[product.cat] || {
            title: "Medical Equipment",
            description: "Medical equipment for healthcare institutions and diagnostic facilities.",
            features: [],
            requirements: "Request the complete technical datasheet and available configuration."
        }

    }

    function getRelatedProducts(product) {

        return products
            .filter(item =>
                item !== product &&
                item.cat === product.cat
            )
            .sort((a, b) => {

                const brandA = a.brand === product.brand ? 1 : 0
                const brandB = b.brand === product.brand ? 1 : 0

                return brandB - brandA

            })
            .slice(0, 4)

    }

    function getDescription(product) {

        if (product.description) {
            return product.description
        }

        if (normalize(product.name) === normalize("Siemens Magnetom Skyra 3T")) {

            return "The Siemens MAGNETOM Skyra is a 3 Tesla MRI platform with a 70 cm bore. Its Tim 4G coil architecture and Dot workflow tools support a range of magnetic resonance examinations. Available coils, software packages and gradient configurations should be confirmed for the individual system."

        }

        const info = getCategoryInfo(product)

        const specifications = Object.entries(product.spec || {})
            .slice(0, 3)
            .map(([key, value]) => `${key}: ${value}`)
            .join(". ")

        return `${product.name} belongs to the ${info.title} category. ${info.description} ${specifications ? specifications + "." : ""}`

    }

    function updateImage(index) {

        if (!gallery.length) return

        currentImage = (index + gallery.length) % gallery.length

        const stage = modalContent.querySelector(".pd-stage")
        const mainImage = modalContent.querySelector(".pd-main-image")
        const counter = modalContent.querySelector(".pd-counter")
        const zoomButton = modalContent.querySelector(".pd-zoom")
        const fallback = modalContent.querySelector(".pd-image-error")

        if (!stage || !mainImage) return

        stage.classList.remove("zoomed")
        stage.classList.add("loading")

        mainImage.hidden = false

        if (fallback) {
            fallback.hidden = true
        }

        if (zoomButton) {
            zoomButton.setAttribute("aria-pressed", "false")
            zoomButton.innerHTML = '<i class="fa-solid fa-magnifying-glass-plus"></i>'
        }

        mainImage.onload = () => {

            stage.classList.remove("loading")

            mainImage.classList.remove("pd-image-enter")

            void mainImage.offsetWidth

            mainImage.classList.add("pd-image-enter")

        }

        mainImage.onerror = () => {

            stage.classList.remove("loading")
            mainImage.hidden = true

            if (fallback) {
                fallback.hidden = false
            }

        }

        mainImage.src = gallery[currentImage]

        mainImage.alt = `${currentProduct.name} view ${currentImage + 1}`

        if (counter) {
            counter.textContent = `${currentImage + 1} / ${gallery.length}`
        }

        modalContent.querySelectorAll(".pd-thumbnail").forEach((button, i) => {

            const active = i === currentImage

            button.classList.toggle("active", active)

            button.setAttribute("aria-pressed", String(active))

            if (active) {

                const parent = button.parentElement

                parent.scrollTo({
                    left: button.offsetLeft - parent.clientWidth / 2 + button.offsetWidth / 2,
                    behavior: "smooth"
                })

            }

        })

    }

    function toggleZoom() {

        const stage = modalContent.querySelector(".pd-stage")
        const button = modalContent.querySelector(".pd-zoom")
        const image = modalContent.querySelector(".pd-main-image")

        if (!stage || !image || image.hidden) return

        const zoomed = stage.classList.toggle("zoomed")

        if (button) {

            button.setAttribute("aria-pressed", String(zoomed))

            button.innerHTML = zoomed
                ? '<i class="fa-solid fa-magnifying-glass-minus"></i>'
                : '<i class="fa-solid fa-magnifying-glass-plus"></i>'

        }

        if (!zoomed) {
            image.style.transformOrigin = "center"
        }

    }

    function updateQuantity(value) {

        quantity = Math.max(1, Math.min(99, value))

        const output = modalContent.querySelector("#pdQuantity")
        const minus = modalContent.querySelector("[data-minus]")
        const plus = modalContent.querySelector("[data-plus]")
        const whatsapp = modalContent.querySelector("#pdWhatsApp")

        if (output) {
            output.textContent = quantity
        }

        if (minus) {
            minus.disabled = quantity <= 1
        }

        if (plus) {
            plus.disabled = quantity >= 99
        }

        const message = `Hello Pioneer Methodical Pvt Ltd,

I am interested in the following equipment.

Product: ${currentProduct.name}
Brand: ${currentProduct.brand}
Category: ${getCategory(currentProduct)}
Quantity: ${quantity}

Please share the quotation, actual equipment photos, complete specifications, availability, installation details and warranty information.`

        if (whatsapp) {
            whatsapp.href = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`
        }

    }

    function createSpecifications(product) {

        const specs = Object.entries(product.spec || {})
            .filter(([key, value]) => key && value !== null && value !== "")

        if (!specs.length) {

            return `
                <div class="pd-empty-spec">
                    <i class="fa-solid fa-file-lines"></i>
                    <h3>Technical Datasheet</h3>
                    <p>
                        Please contact our team for the verified
                        technical specifications of this model.
                    </p>
                </div>
            `

        }

        return `
            <div class="pd-table-wrapper">
                <table class="pd-table">
                    <thead>
                        <tr>
                            <th scope="col">Specification</th>
                            <th scope="col">Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${specs.map(([key, value]) => `
                            <tr>
                                <th scope="row">${escapeHTML(key)}</th>
                                <td>${escapeHTML(value)}</td>
                            </tr>
                        `).join("")}
                    </tbody>
                </table>
            </div>
        `

    }

    function createRelatedProducts(product) {

        const related = getRelatedProducts(product)

        if (!related.length) return ""

        return `
            <section class="pd-related">

                <div class="pd-container">

                    <div class="pd-section-heading">

                        <span class="pd-eyebrow">
                            EXPLORE MORE
                        </span>

                        <h2>
                            Related <span>Products</span>
                        </h2>

                    </div>

                    <div class="pd-related-grid">

                        ${related.map(item => `

                            <button
                                type="button"
                                class="pd-related-card"
                                data-related="${products.indexOf(item)}"
                            >

                                <div class="pd-related-image">

                                    <img
                                        src="${escapeHTML(item.img)}"
                                        alt="${escapeHTML(item.name)}"
                                        loading="lazy"
                                    >

                                    <span class="pd-related-brand">
                                        ${escapeHTML(item.brand)}
                                    </span>

                                </div>

                                <div class="pd-related-info">

                                    <small>
                                        ${escapeHTML(getCategory(item))}
                                    </small>

                                    <strong>
                                        ${escapeHTML(item.name)}
                                    </strong>

                                    <span class="pd-related-link">
                                        View Details
                                        <i class="fa-solid fa-arrow-right"></i>
                                    </span>

                                </div>

                            </button>

                        `).join("")}

                    </div>

                </div>

            </section>
        `

    }

    function openProduct(product, changeURL = true) {

        if (!product) return

        if (!modal.open) {
            previousFocus = document.activeElement
        }

        currentProduct = product
        currentImage = 0
        quantity = 1

        gallery = product.gallery?.length
            ? product.gallery
            : [product.img].filter(Boolean)

        const info = getCategoryInfo(product)

        const highlights = Object.entries(product.spec || {})
            .slice(0, 4)

        modal.classList.add("pd-view")

        modalContent.innerHTML = `

            <div class="pd-topbar">

                <div class="pd-container pd-topbar-inner">

                    <button type="button" class="pd-back" data-back>

                        <i class="fa-solid fa-arrow-left"></i>

                        All Products

                    </button>

                    <span class="pd-breadcrumb-divider">
                        <i class="fa-solid fa-chevron-right"></i>
                    </span>

                    <span class="pd-breadcrumb-category">
                        ${escapeHTML(getCategory(product))}
                    </span>

                    <span class="pd-breadcrumb-divider">
                        <i class="fa-solid fa-chevron-right"></i>
                    </span>

                    <span class="pd-breadcrumb-name">
                        ${escapeHTML(product.name)}
                    </span>

                </div>

            </div>

            <section class="pd-overview">

                <div class="pd-container pd-overview-grid">

                    <div class="pd-gallery">

                        <div class="pd-stage">

                            <div class="pd-loader"></div>

                            <img
                                class="pd-main-image"
                                alt="${escapeHTML(product.name)}"
                            >

                            <div class="pd-image-error" hidden>

                                <i class="fa-regular fa-image"></i>

                                <span>Image unavailable</span>

                            </div>

                            <span class="pd-image-brand">
                                ${escapeHTML(product.brand)}
                            </span>

                            <button
                                type="button"
                                class="pd-zoom"
                                aria-label="Zoom image"
                                aria-pressed="false"
                                data-zoom
                            >
                                <i class="fa-solid fa-magnifying-glass-plus"></i>
                            </button>

                            ${gallery.length > 1 ? `

                                <button
                                    type="button"
                                    class="pd-gallery-arrow pd-prev"
                                    aria-label="Previous image"
                                    data-prev
                                >
                                    <i class="fa-solid fa-chevron-left"></i>
                                </button>

                                <button
                                    type="button"
                                    class="pd-gallery-arrow pd-next"
                                    aria-label="Next image"
                                    data-next
                                >
                                    <i class="fa-solid fa-chevron-right"></i>
                                </button>

                                <span class="pd-counter"></span>

                            ` : ""}

                        </div>

                        ${gallery.length > 1 ? `

                            <div class="pd-thumbnails">

                                ${gallery.map((image, index) => `

                                    <button
                                        type="button"
                                        class="pd-thumbnail"
                                        data-image="${index}"
                                        aria-label="View image ${index + 1}"
                                    >

                                        <img
                                            src="${escapeHTML(image)}"
                                            alt=""
                                        >

                                    </button>

                                `).join("")}

                            </div>

                        ` : ""}

                        <p class="pd-image-note">

                            <i class="fa-solid fa-circle-info"></i>

                            ${product.generic
                                ? "Category reference image. Contact us for actual model photographs."
                                : "Reference image. Actual equipment configuration may vary."
                            }

                        </p>

                    </div>

                    <div class="pd-information">

                        <div class="pd-category-label">

                            <span></span>

                            ${escapeHTML(getCategory(product))}

                        </div>

                        <h1 id="modalTitle">
                            ${escapeHTML(product.name)}
                        </h1>

                        <div class="pd-brand-row">

                            <span>
                                <i class="fa-solid fa-industry"></i>
                                ${escapeHTML(product.brand)}
                            </span>

                            <span>
                                <i class="fa-solid fa-layer-group"></i>
                                ${escapeHTML(getCategory(product))}
                            </span>

                        </div>

                        <p class="pd-short-description">
                            ${escapeHTML(getDescription(product))}
                        </p>

                        ${highlights.length ? `

                            <div class="pd-highlights">

                                ${highlights.map(([key, value]) => `

                                    <div class="pd-highlight">

                                        <i class="fa-solid fa-circle-check"></i>

                                        <div>
                                            <small>${escapeHTML(key)}</small>
                                            <strong>${escapeHTML(value)}</strong>
                                        </div>

                                    </div>

                                `).join("")}

                            </div>

                        ` : ""}

                        <div class="pd-price">

                            <div>

                                <small>Equipment Price</small>

                                <strong>Price on Request</strong>

                            </div>

                            <i class="fa-solid fa-file-invoice-dollar"></i>

                        </div>

                        <div class="pd-quantity-row">

                            <span>Quantity</span>

                            <div class="pd-quantity">

                                <button
                                    type="button"
                                    data-minus
                                    aria-label="Decrease quantity"
                                >
                                    <i class="fa-solid fa-minus"></i>
                                </button>

                                <output id="pdQuantity" aria-live="polite">
                                    1
                                </output>

                                <button
                                    type="button"
                                    data-plus
                                    aria-label="Increase quantity"
                                >
                                    <i class="fa-solid fa-plus"></i>
                                </button>

                            </div>

                        </div>

                        <div class="pd-action-buttons">

                            <a
                                id="pdWhatsApp"
                                class="pd-whatsapp"
                                target="_blank"
                                rel="noopener noreferrer"
                            >

                                <i class="fa-brands fa-whatsapp"></i>

                                Get Best Quote

                                <i class="fa-solid fa-arrow-right"></i>

                            </a>

                            <a
                                href="tel:+917073734854"
                                class="pd-call"
                            >

                                <i class="fa-solid fa-phone"></i>

                                Call Now

                            </a>

                        </div>

                        <div class="pd-contact-note">

                            <i class="fa-solid fa-headset"></i>

                            <div>

                                <small>Product enquiries</small>

                                <a href="tel:+917073734854">
                                    +91 70737 34854
                                </a>

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            <section class="pd-details">

                <div class="pd-container">

                    <div class="pd-tabs">

                        <button
                            type="button"
                            class="pd-tab active"
                            data-tab="description"
                            aria-pressed="true"
                        >
                            <i class="fa-solid fa-align-left"></i>
                            Description
                        </button>

                        <button
                            type="button"
                            class="pd-tab"
                            data-tab="specifications"
                            aria-pressed="false"
                        >
                            <i class="fa-solid fa-list-check"></i>
                            Specifications
                        </button>

                        <button
                            type="button"
                            class="pd-tab"
                            data-tab="features"
                            aria-pressed="false"
                        >
                            <i class="fa-solid fa-layer-group"></i>
                            Features
                        </button>

                    </div>

                    <div class="pd-panel active" data-panel="description">

                        <div class="pd-section-heading">

                            <span class="pd-eyebrow">
                                PRODUCT OVERVIEW
                            </span>

                            <h2>
                                Product <span>Description</span>
                            </h2>

                        </div>

                        <p>${escapeHTML(getDescription(product))}</p>

                        <p>${escapeHTML(info.requirements)}</p>

                        <div class="pd-description-box">

                            <i class="fa-solid fa-circle-info"></i>

                            <p>
                                Please confirm the equipment condition,
                                installed software, included accessories,
                                installation requirements and warranty
                                before placing an order.
                            </p>

                        </div>

                    </div>

                    <div class="pd-panel" data-panel="specifications" hidden>

                        <div class="pd-section-heading">

                            <span class="pd-eyebrow">
                                TECHNICAL INFORMATION
                            </span>

                            <h2>
                                Technical <span>Specifications</span>
                            </h2>

                        </div>

                        ${createSpecifications(product)}

                        <p class="pd-spec-note">
                            Specifications are provided for reference.
                            Available options may vary by manufacturing
                            year and equipment configuration.
                        </p>

                    </div>

                    <div class="pd-panel" data-panel="features" hidden>

                        <div class="pd-section-heading">

                            <span class="pd-eyebrow">
                                EQUIPMENT CATEGORY
                            </span>

                            <h2>
                                Key <span>Features</span>
                            </h2>

                        </div>

                        <p>
                            Typical category capabilities are listed below.
                            Confirm the options included with your chosen unit.
                        </p>

                        <div class="pd-feature-grid">

                            ${info.features.map((feature, index) => `

                                <div class="pd-feature">

                                    <span>
                                        ${String(index + 1).padStart(2, "0")}
                                    </span>

                                    <h3>${escapeHTML(feature)}</h3>

                                </div>

                            `).join("")}

                        </div>

                    </div>

                </div>

            </section>

            ${createRelatedProducts(product)}

            <section class="pd-enquiry">

                <div class="pd-container pd-enquiry-inner">

                    <div>

                        <span>CONTACT PIONEER</span>

                        <h2>Need more information?</h2>

                        <p>
                            Discuss your equipment requirements with our team.
                        </p>

                    </div>

                    <a href="tel:+917073734854">

                        <i class="fa-solid fa-phone"></i>

                        +91 70737 34854

                    </a>

                </div>

            </section>

        `

        if (!modal.open) {
            modal.showModal()
        }

        modal.scrollTop = 0

        updateImage(0)
        updateQuantity(1)

        document.body.classList.add("pd-open")

        document.title = `${product.name} | Pioneer Methodical Pvt Ltd`

        closeButton?.focus({ preventScroll: true })

        if (changeURL) {

            const url = new URL(window.location.href)

            const alreadyOpen = url.searchParams.has("model")

            url.searchParams.set("model", product.slug)

            try {

                if (alreadyOpen) {

                    history.replaceState(
                        history.state,
                        "",
                        url
                    )

                } else {

                    history.pushState(
                        { pioneerProduct: true },
                        "",
                        url
                    )

                }

            } catch {}

        }

    }

    function switchTab(tabName) {

        modalContent.querySelectorAll(".pd-tab").forEach(button => {

            const active = button.dataset.tab === tabName

            button.classList.toggle("active", active)

            button.setAttribute("aria-pressed", String(active))

        })

        modalContent.querySelectorAll(".pd-panel").forEach(panel => {

            const active = panel.dataset.panel === tabName

            panel.classList.toggle("active", active)

            panel.hidden = !active

        })

    }

    productsGrid.addEventListener("click", event => {

        const target = event.target.closest(
            ".details-btn, .product-photo, .product-info h3"
        )

        if (!target) return

        const card = target.closest(".product-card")

        const button = card?.querySelector("[data-product]")

        if (!button) return

        const index = Number(button.dataset.product)

        if (!Number.isInteger(index) || !products[index]) return

        event.preventDefault()

        event.stopImmediatePropagation()

        openProduct(products[index])

    }, true)

    modalContent.addEventListener("click", event => {

        const target = event.target

        const thumbnail = target.closest("[data-image]")

        const related = target.closest("[data-related]")

        const tab = target.closest("[data-tab]")

        if (target.closest("[data-back]")) {
            modal.close()
            return
        }

        if (target.closest("[data-prev]")) {
            updateImage(currentImage - 1)
            return
        }

        if (target.closest("[data-next]")) {
            updateImage(currentImage + 1)
            return
        }

        if (target.closest("[data-zoom]") || target.closest(".pd-main-image")) {
            toggleZoom()
            return
        }

        if (thumbnail) {
            updateImage(Number(thumbnail.dataset.image))
            return
        }

        if (target.closest("[data-minus]")) {
            updateQuantity(quantity - 1)
            return
        }

        if (target.closest("[data-plus]")) {
            updateQuantity(quantity + 1)
            return
        }

        if (related) {
            openProduct(products[Number(related.dataset.related)])
            return
        }

        if (tab) {
            switchTab(tab.dataset.tab)
        }

    })

    modalContent.addEventListener("mousemove", event => {

        const stage = event.target.closest(".pd-stage.zoomed")

        if (!stage) return

        const image = stage.querySelector(".pd-main-image")

        const rect = stage.getBoundingClientRect()

        const x = ((event.clientX - rect.left) / rect.width) * 100

        const y = ((event.clientY - rect.top) / rect.height) * 100

        image.style.transformOrigin = `${x}% ${y}%`

    })

    modalContent.addEventListener("touchstart", event => {

        const stage = event.target.closest(".pd-stage")

        if (!stage || stage.classList.contains("zoomed")) {
            touchStart = null
            return
        }

        touchStart = event.touches[0].clientX

    }, { passive: true })

    modalContent.addEventListener("touchend", event => {

        if (touchStart === null || gallery.length < 2) return

        const difference = event.changedTouches[0].clientX - touchStart

        if (Math.abs(difference) > 55) {

            updateImage(
                currentImage + (difference < 0 ? 1 : -1)
            )

        }

        touchStart = null

    }, { passive: true })

    modal.addEventListener("keydown", event => {

        if (!modal.classList.contains("pd-view")) return

        if (event.key === "ArrowRight" && gallery.length > 1) {
            event.preventDefault()
            updateImage(currentImage + 1)
        }

        if (event.key === "ArrowLeft" && gallery.length > 1) {
            event.preventDefault()
            updateImage(currentImage - 1)
        }

    })

    modalContent.addEventListener("error", event => {

        const image = event.target

        if (image.tagName !== "IMG") return

        if (image.classList.contains("pd-main-image")) return

        if (image.closest(".pd-thumbnail")) {

            image.closest(".pd-thumbnail").hidden = true

        } else if (image.closest(".pd-related-image")) {

            image.hidden = true

            const parent = image.closest(".pd-related-image")

            parent.classList.add("pd-no-image")

        }

    }, true)

    closeButton?.addEventListener("click", () => {

        if (modal.open) {
            modal.close()
        }

    })

    modal.addEventListener("close", () => {

        document.body.classList.remove("pd-open")

        document.title = originalTitle

        const url = new URL(window.location.href)

        if (url.searchParams.has("model")) {

            if (history.state?.pioneerProduct) {

                history.back()

            } else {

                url.searchParams.delete("model")

                try {
                    history.replaceState(history.state, "", url)
                } catch {}

            }

        }

        previousFocus?.focus({ preventScroll: true })

    })

    function loadProductFromURL() {

        const url = new URL(window.location.href)

        const model = url.searchParams.get("model")

        if (!model) {

            if (modal.open && modal.classList.contains("pd-view")) {
                modal.close()
            }

            return

        }

        const product = products.find(item => item.slug === model)

        if (product) {
            openProduct(product, false)
        }

    }

    window.addEventListener("popstate", loadProductFromURL)

    if (document.readyState === "loading") {

        document.addEventListener("DOMContentLoaded", loadProductFromURL)

    } else {

        loadProductFromURL()

    }

})()