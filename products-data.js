const categories = {

    "ct-scan": "CT Scan Machines",

    "mri": "MRI Machines",

    "cath-lab": "Cath Lab Systems",

    "digital-xray": "Digital X-Ray",

    "mammography": "Mammography",

    "pet-ct": "PET CT Machines",

    "c-arm": "C-Arm Machines",

    "gamma-camera": "Gamma Cameras",

    "ct-tubes": "CT Scan Tubes"

};

const imageBase = "https://sashahealthcare.com/wp-content/uploads/";

const categoryImages = {

    "ct-scan": "2025/01/ct-scan.jpg",

    "mri": "2025/01/mri-magnetom-vida.jpg",

    "cath-lab": "2025/06/Cathlab1-1.jpg",

    "digital-xray": "2025/01/Digital-x-ray-1-1.jpg",

    "mammography": "2025/01/sashahealthcare-Mammography_enhanced-scaled.png",

    "pet-ct": "2025/01/sashahealthcare-Siemens-Pet-CT-1024x683.jpg",

    "c-arm": "2025/01/Siemens-5E.jpg",

    "gamma-camera": "2025/07/Symbia-Intevo-Bold.jpg",

    "ct-tubes": "2025/01/Dura-202-Siemens.jpg"

};

const products = [];

function addProduct(category, brand, name, image, specifications = {}) {

    products.push({

        id: products.length + 1,

        cat: category,

        brand: brand,

        name: name,

        img: imageBase + (image || categoryImages[category]),

        generic: !image,

        spec: specifications

    });

}

function addCT(brand, name, image, slices, specifications = {}) {

    const details = {};

    if (slices) {
        details["Number of Slices"] = slices + " Slice";
    }

    addProduct("ct-scan", brand, name, image, {

        ...details,

        ...specifications

    });

}

function addMRI(brand, name, image, field, specifications = {}) {

    addProduct("mri", brand, name, image, {

        "Magnetic Field Strength": field,

        ...specifications

    });

}

addCT(
    "GE",
    "GE BrightSpeed 16",
    "2025/12/GE-BrightSpeed-16-1.png",
    16,
    {
        "Detector": "HiLight Matrix Detector",
        "Gantry Bore": "70 cm",
        "Generator Power": "50 kW",
        "Rotation Time": "0.8 sec"
    }
);

addCT(
    "GE",
    "GE BrightSpeed 32",
    null,
    32
);

addCT(
    "GE",
    "GE Discovery CT750 HD 64",
    "2025/12/GE-Discovery-CT750-HD-64.png",
    64,
    {
        "Detector": "Gemstone HD Detector",
        "Rotation Time": "0.35 - 0.40 sec"
    }
);

addCT(
    "GE",
    "GE LightSpeed 16",
    "2025/01/sashahealthcare-12.jpg",
    16
);

addCT(
    "GE",
    "GE LightSpeed Pro 16",
    null,
    16
);

addCT(
    "GE",
    "GE LightSpeed Ultra 32",
    null,
    32
);

addCT(
    "GE",
    "GE LightSpeed VCT 64",
    "2025/12/GE-LightSpeed-VCT-64.png",
    64,
    {
        "Detector": "GE Volume CT Detector",
        "Rotation Time": "0.35 - 0.40 sec",
        "Gantry Bore": "70 cm",
        "Generator Power": "Up to 80 kW depending on configuration"
    }
);

addCT(
    "GE",
    "GE Optima CT520",
    "2025/12/20.png",
    16,
    {
        "Detector": "GE Optima Detector",
        "Rotation Time": "0.5 - 0.8 sec",
        "Gantry Bore": "70 cm",
        "Generator Power": "40 - 50 kW"
    }
);

addCT(
    "GE",
    "GE Optima CT660 64",
    "2025/12/18.png",
    64,
    {
        "Detector": "Solid State Detector",
        "Gantry Bore": "Approx. 70 cm",
        "Rotation Time": "Up to 0.35 sec"
    }
);

addCT(
    "GE",
    "GE Revolution ACTs 64",
    "2025/12/GE-Revolution-ACTs-64.png",
    64,
    {
        "Detector": "High Efficiency CT Detector"
    }
);

addCT(
    "GE",
    "GE Revolution Apex",
    null,
    null,
    {
        "Detector": "HD Imaging Detector",
        "Slice Performance": "Up to 256 depending on configuration"
    }
);

addCT(
    "GE",
    "GE Revolution EVO",
    "2025/12/GE-Revolution-EVO-1.png",
    null,
    {
        "Detector": "High Resolution Detector",
        "Rotation Time": "Up to 0.35 sec"
    }
);

addCT(
    "GE",
    "GE Revolution HD",
    "2025/12/GE-Revolution-HDGE-Revolution-HD.png",
    null,
    {
        "Detector": "HD Detector",
        "Rotation Time": "Up to 0.35 sec"
    }
);

addCT(
    "Philips",
    "Philips Access CT",
    null,
    null
);

addCT(
    "Philips",
    "Philips Brilliance 16",
    null,
    16
);

addCT(
    "Philips",
    "Philips Brilliance 64",
    "2025/12/Philips-Brilliance-64.png",
    64,
    {
        "Gantry Aperture": "70 cm",
        "Gantry Tilt": "±30°",
        "Rotation Time": "0.4 - 0.75 sec",
        "Table Capacity": "Approx. 205 kg"
    }
);

addCT(
    "Philips",
    "Philips Brilliance iCT 256",
    "2025/12/Philips-Brilliance-iCT-256.png",
    256,
    {
        "Gantry Aperture": "70 cm",
        "Gantry Tilt": "±30°",
        "Rotation Time": "0.27 - 0.33 sec",
        "Table Capacity": "Approx. 205 - 227 kg"
    }
);

addCT(
    "Philips",
    "Philips iCT 128",
    "2025/12/Philips-iCT-128.png",
    128,
    {
        "Gantry Aperture": "70 cm",
        "Gantry Tilt": "±30°",
        "Rotation Time": "Approx. 0.27 - 0.33 sec",
        "Detector": "Wide Detector"
    }
);

addCT(
    "Philips",
    "Philips iCT Elite",
    null,
    null
);

addCT(
    "Philips",
    "Philips Ingenuity 64",
    "2025/12/Philips-Ingenuity-64.png",
    64,
    {
        "Gantry Aperture": "70 cm",
        "Gantry Tilt": "±30°",
        "Rotation Time": "Approx. 0.33 - 0.4 sec",
        "Table Capacity": "Approx. 205 kg"
    }
);

addCT(
    "Philips",
    "Philips Ingenuity Core 32",
    null,
    32
);

addCT(
    "Philips",
    "Philips Ingenuity CT 128",
    null,
    128,
    {
        "Gantry Aperture": "Approx. 70 cm",
        "Rotation Time": "0.27 - 0.35 sec depending on model",
        "Table Capacity": "205 - 227 kg depending on configuration",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Philips",
    "Philips MX 16",
    "2025/12/Philips-MX16.png",
    16,
    {
        "Gantry Aperture": "Approx. 70 cm",
        "Table Capacity": "Up to 205 kg",
        "Rotation Time": "0.5 - 0.75 sec",
        "Detector": "Multi Row Detector"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Definition AS 64",
    "2025/11/Siemens-Somatom-Definition-AS-64.png",
    64,
    {
        "Gantry Aperture": "78 cm",
        "Detector": "High Resolution Detector",
        "Rotation Time": "Approx. 0.33 - 0.37 sec",
        "Generator Power": "Up to 80 kW depending on model"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Definition AS+",
    "2025/12/Siemens-Somatom-Definition-AS.png",
    null,
    {
        "Gantry Aperture": "78 cm",
        "Rotation Time": "0.30 - 0.33 sec",
        "Detector": "Stellar or Adaptive Detector",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Definition Edge",
    "2025/12/Siemens-Somatom-Definition-Edge.png",
    null,
    {
        "Gantry Aperture": "78 cm",
        "Rotation Time": "0.28 - 0.33 sec",
        "Detector": "Stellar Edge Detector",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Definition Flash",
    "2025/12/22.png",
    null,
    {
        "Gantry Aperture": "78 cm",
        "Rotation Time": "As low as 0.28 sec",
        "Detector": "Dual Detector System",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Emotion 16",
    "2025/11/Siemens-Somatom-Emotion-16.png",
    16,
    {
        "Gantry Aperture": "70 cm",
        "Rotation Time": "As low as 0.6 sec",
        "Detector": "Solid State Detector"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom go.All 64",
    "2025/12/Siemens-Somatom-go.All-64.png",
    64,
    {
        "Gantry Aperture": "70 cm",
        "Rotation Time": "0.33 - 0.5 sec",
        "Detector": "Stellar Detector",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom go.Now",
    "2025/12/Siemens-Somatom-go.Now_.png",
    32,
    {
        "Gantry Aperture": "70 cm",
        "Rotation Time": "Up to 0.8 sec",
        "Detector": "Stellar Detector"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom go.Top",
    "2025/12/24.png",
    null,
    {
        "Gantry Aperture": "70 cm",
        "Rotation Time": "0.33 - 0.5 sec",
        "Detector": "Stellar Detector",
        "Field of View": "Up to 500 mm"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom go.Up",
    null,
    null
);

addCT(
    "Siemens",
    "Siemens Somatom Scope 16",
    null,
    16,
    {
        "Gantry Aperture": "70 cm",
        "Rotation Time": "Approx. 0.6 - 0.8 sec"
    }
);

addCT(
    "Siemens",
    "Siemens Somatom Sensation 64",
    "2025/07/Siemens-Sensation-64-Slice-Ct-Scanner-3.jpg",
    64
);

addCT(
    "Siemens",
    "Siemens SOMATOM Emotion Duo",
    "2025/01/Siemens-Emotion-Duo.jpg",
    2
);

addCT(
    "Siemens",
    "Siemens Sensation 16",
    null,
    16
);

addCT(
    "Siemens",
    "Siemens SOMATOM Definition AS 128",
    "2025/01/Siemens-Somatom-definition-AS-128-1.jpg",
    128
);

addCT(
    "GE",
    "GE Revolution ACTs 32",
    "2025/01/revolution-32-slice-1.jpg",
    32
);

addCT(
    "GE",
    "GE Lightspeed 4 Plus",
    null,
    4
);

addMRI(
    "GE",
    "GE Brivo MR355 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "GE",
    "GE Discovery MR750 3T",
    "2025/11/GE-Discovery-MR750-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Gradient Strength": "50 mT/m"
    }
);

addMRI(
    "GE",
    "GE Discovery MR750w 3T",
    "2025/07/4.jpg",
    "3 Tesla"
);

addMRI(
    "GE",
    "GE Optima MR360 1.5T",
    "2025/11/GE-Optima-MR360-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 - 70 cm depending on configuration",
        "Gradient Strength": "Up to 33 mT/m"
    }
);

addMRI(
    "GE",
    "GE Signa Architect 3T",
    "2025/11/GE-Signa-Architect-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore",
        "Gradient Strength": "50 mT/m"
    }
);

addMRI(
    "GE",
    "GE Signa Artist 1.5T",
    "2025/11/GE-Signa-Artist-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore",
        "Gradient Strength": "33 mT/m"
    }
);

addMRI(
    "GE",
    "GE Signa Excite 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "GE",
    "GE Signa Explorer 1.5T",
    "2025/11/GE-Signa-Explorer-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Gradient Strength": "Up to 33 mT/m",
        "Slew Rate": "120 T/m/s"
    }
);

addMRI(
    "GE",
    "GE Signa HDxt 1.5T",
    "2025/11/GE-Signa-HDxt-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm"
    }
);

addMRI(
    "GE",
    "GE Signa HDxt 3T",
    "2023/08/GE-Signa-HDxT-3.0T-MRI%E2%80%8B.jpg",
    "3 Tesla"
);

addMRI(
    "GE",
    "GE Signa Pioneer 3T",
    "2025/11/GE-Signa-Pioneer-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore",
        "Gradient Strength": "50 mT/m"
    }
);

addMRI(
    "GE",
    "GE Signa Premier 3T",
    "2025/11/GE-Signa-Premier-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore",
        "Gradient Strength": "80 mT/m"
    }
);

addMRI(
    "GE",
    "GE Signa Voyager 1.5T",
    "2025/11/GE-Signa-Voyager-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Aera 1.5T",
    "2025/11/Magnetom-Aera-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Magnet Type": "Superconducting",
        "Gradient Strength": "Up to 45 mT/m depending on model",
        "Field of View": "Up to 50 cm"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Avanto 1.5T",
    "2025/11/Magnetom-Avanto-1.5T.jpg",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Magnet Type": "Superconducting",
        "Gradient Strength": "Up to 33 mT/m",
        "Field of View": "Up to 50 cm"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Essenza 1.5T",
    "2025/11/siemens-magnetom-essenza-1-5-t-mri-machine-500x500-1.webp",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Magnet Type": "Superconducting",
        "Gradient Strength": "Up to 33 mT/m",
        "Field of View": "Up to 50 cm"
    }
);

addMRI(
    "Philips",
    "Philips Achieva 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "Philips",
    "Philips Achieva 3T",
    "2025/11/Philips-Achieva-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Gradient Strength": "Up to 80 mT/m depending on model",
        "Field of View": "Up to 55 cm"
    }
);

addMRI(
    "Philips",
    "Philips Achieva TX 3T",
    null,
    "3 Tesla"
);

addMRI(
    "Philips",
    "Philips Gyroscan 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "Philips",
    "Philips Ingenia 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "Philips",
    "Philips Ingenia 3T",
    "2025/11/Philips-Ingenia-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Gradient Strength": "Up to 80 mT/m depending on model",
        "Field of View": "Up to 55 cm"
    }
);

addMRI(
    "Philips",
    "Philips Ingenia Elition 3T",
    null,
    "3 Tesla"
);

addMRI(
    "Philips",
    "Philips Intera 1.5T",
    "2025/11/Philips-Intera-1.5T-2.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Gradient Strength": "Up to 30 mT/m",
        "Field of View": "Up to 50 cm"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Amira 1.5T",
    "2025/11/Siemens-Magnetom-Amira-1.5T.png",
    "1.5 Tesla",
    {
        "Bore Diameter": "60 cm",
        "Gradient Strength": "33 mT/m"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom C 0.35T",
    "2025/11/Siemens-Magnetom-C-0.35-T.png",
    "0.35 Tesla"
);

addMRI(
    "Siemens",
    "Siemens Magnetom Harmony 1.5T",
    null,
    "1.5 Tesla"
);

addMRI(
    "Siemens",
    "Siemens Magnetom Open 0.35T",
    null,
    "0.35 Tesla"
);

addMRI(
    "Siemens",
    "Siemens Magnetom Prisma 3T",
    "2025/11/Siemens-Magnetom-Prisma-3T-2.png",
    "3 Tesla",
    {
        "Bore Diameter": "60 cm"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Sempra 1.5T",
    "2025/11/Siemens-Magnetom-Sempra-1.5T.png",
    "1.5 Tesla",
    {
        "Magnet Type": "Superconducting",
        "Gradient Strength": "Up to 33 mT/m"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Skyra 3T",
    "2025/11/Siemens-Magnetom-Skyra-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Gradient Strength": "Up to 45 mT/m",
        "Slew Rate": "200 T/m/s"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Sola 1.5T",
    null,
    "1.5 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Gradient Strength": "Up to 33 mT/m",
        "Slew Rate": "125 T/m/s"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Trio 3T",
    "2025/11/Siemens-Magnetom-Trio-3T.png",
    "3 Tesla",
    {
        "Gradient Strength": "Up to 45 mT/m",
        "Slew Rate": "200 T/m/s"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Verio 3T",
    "2025/11/Siemens-Magnetom-Verio-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Gradient Strength": "Up to 45 mT/m",
        "Slew Rate": "200 T/m/s"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Vida 3T",
    "2025/11/Siemens-Magnetom-Vida-3T.png",
    "3 Tesla",
    {
        "Bore Diameter": "70 cm",
        "Bore Type": "Wide Bore"
    }
);

addMRI(
    "Siemens",
    "Siemens Magnetom Symphony 1.5T",
    "2025/11/Siemens-Magnetom-Symphony-1.5T.png",
    "1.5 Tesla"
);

addMRI(
    "Siemens",
    "Siemens Magnetom Espree 1.5T",
    "2023/08/Siemens-Espree-1.5T-MRI-System-495x400-1-1.jpg",
    "1.5 Tesla"
);

addMRI(
    "GE",
    "GE Signa 750W 3T",
    "2025/07/1.jpg",
    "3 Tesla"
);

addMRI(
    "GE",
    "GE Signa HDxt 3T [23x]",
    "2025/07/Untitled-design.jpg",
    "3 Tesla"
);

addMRI(
    "GE",
    "GE Signa HDxt 1.5T [23x]",
    "2025/07/Untitled-design.jpg",
    "1.5 Tesla"
);

addMRI(
    "GE",
    "GE Signa HDxt 1.5T [16x]",
    "2025/07/Untitled-design.jpg",
    "1.5 Tesla"
);

addProduct(
    "cath-lab",
    "GE",
    "GE IGS 5",
    null,
    {
        "Detector": "Digital Flat Panel",
        "Detector Size": "21 - 31 cm depending on model"
    }
);

addProduct(
    "cath-lab",
    "GE",
    "GE Innova 2100",
    null
);

addProduct(
    "cath-lab",
    "GE",
    "GE Innova 3100",
    null
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Allura Xper FD10",
    "2025/12/Philips-Allura-Xper-FD10.png",
    {
        "Detector": "Flat Detector",
        "Panel Size": "10 inch",
        "Generator": "High Frequency X-Ray Generator"
    }
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Allura Xper FD20",
    "2025/12/17.png",
    {
        "Detector": "Digital Flat Panel",
        "Panel Size": "20 inch class depending on configuration"
    }
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Azurion 3",
    "2025/12/Philips-Azurion-3.png",
    {
        "Table": "Floating Patient Table"
    }
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Azurion 5",
    "2025/12/Philips-Azurion-5.png",
    {
        "Detector": "High Resolution Flat Panel"
    }
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Azurion 7 B20/15",
    null
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Azurion 7 M12",
    null
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis One",
    null
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Q",
    null
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Q Ceiling",
    null,
    {
        "Mounting": "Ceiling Mounted"
    }
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Zee",
    "2025/12/Siemens-Artis-Zee.png"
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Zee Ceiling",
    "2025/12/Siemens-Artis-Zee-Ceiling.png",
    {
        "Mounting": "Ceiling Mounted"
    }
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Zee Floor Eco",
    null,
    {
        "Mounting": "Floor Mounted"
    }
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Axiom Artis Series",
    null
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis U",
    "2025/01/Siemens-Artis-U.jpg"
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Axiom Artis dFC",
    "2025/01/Siemens-Artis-DFC.jpg"
);

addProduct(
    "cath-lab",
    "Philips",
    "Philips Allura FD20",
    "2025/01/Allura-FC.png"
);

addProduct(
    "cath-lab",
    "Siemens",
    "Siemens Artis Icon",
    "2025/06/Cathlab1-1.jpg",
    {
        "Image Area": "358.40 × 430.08 mm"
    }
);

addProduct(
    "digital-xray",
    "Allengers",
    "Allengers MARS 4.2",
    null
);

addProduct(
    "digital-xray",
    "Allengers",
    "Allengers Mobile X-Ray",
    null,
    {
        "Machine Type": "Mobile"
    }
);

addProduct(
    "digital-xray",
    "Allengers",
    "Allengers Portable X-Ray",
    null,
    {
        "Machine Type": "Portable"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE AMX 700 Series",
    "2025/12/GE-AMX-700-Series.png",
    {
        "Detector": "Digital Flat Panel",
        "Generator": "High Frequency X-Ray Generator"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE AMX IV",
    "2025/12/GE-AMX-IV.png",
    {
        "Generator": "High Frequency Generator"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE Definium 5000",
    null
);

addProduct(
    "digital-xray",
    "GE",
    "GE Definium 6000",
    "2025/12/GE-Definium-6000.png",
    {
        "Detector": "Digital Flat Panel",
        "Detector Size": "14 × 17 or 17 × 17 inch",
        "Generator": "High Frequency Generator"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE Definium 8000 Series",
    null
);

addProduct(
    "digital-xray",
    "GE",
    "GE Discovery XR656",
    "2025/12/GE-Discovery-XR656.png",
    {
        "Detector": "Digital Flat Panel",
        "Detector Size": "14 × 17 or 17 × 17 inch",
        "Detector Material": "Cesium Iodide"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE Discovery XR656 Plus",
    "2025/12/GE-Discovery-XR656-Plus.png",
    {
        "Detector": "Digital Flat Panel",
        "Detector Material": "Cesium Iodide",
        "Detector Size": "14 × 17 or 17 × 17 inch"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE Optima XR220",
    "2025/12/GE-Optima-XR220.png",
    {
        "Detector": "Digital Flat Panel",
        "Generator": "High Frequency Generator"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE Optima XR240amx",
    "2025/12/GE-Optima-XR240amx.png",
    {
        "Detector": "Digital Flat Panel",
        "Detector Size": "14 × 17 or 17 × 17 inch",
        "Generator": "High Frequency X-Ray Generator"
    }
);

addProduct(
    "digital-xray",
    "Siemens",
    "Siemens Mobilett Mira Max",
    "2025/12/Siemens-Mobilett-Mira-Max.png",
    {
        "Detector": "Wireless Flat Panel",
        "Detector Options": "Multiple MAX Detector Sizes"
    }
);

addProduct(
    "digital-xray",
    "Siemens",
    "Siemens Multix Fusion",
    "2025/12/Siemens-Multix-Fusion.png",
    {
        "Generator": "High Frequency Generator",
        "Detector": "Digital Flat Panel",
        "Detector Size": "35 × 43 or 43 × 43 cm"
    }
);

addProduct(
    "digital-xray",
    "Siemens",
    "Siemens Ysio Max",
    "2025/12/Siemens-Ysio-Max.png",
    {
        "Detector": "High Resolution Flat Panel",
        "Compatibility": "Multiple MAX Detectors"
    }
);

addProduct(
    "digital-xray",
    "LG",
    "LG 14HQ901G",
    "2025/01/Digital-X-Ray-Detector.jpg",
    {
        "Image Area": "358.40 × 430.08 mm",
        "Pixel Resolution": "2560 × 3072 pixels",
        "Component": "Digital Detector"
    }
);

addProduct(
    "digital-xray",
    "Siemens",
    "Siemens Multimobil 2.5",
    "2025/01/x-ray-machine-multimobil-2-5-refurbished-1000x1000-1.jpg",
    {
        "Current": "100 mA",
        "Output Power": "2.5 kW"
    }
);

addProduct(
    "digital-xray",
    "On enquiry",
    "Fixed Digital X-Ray System",
    "2025/01/Fixed-Stationary-High-Frequency-100ma-Digital-X-Ray-Machine.jpg",
    {
        "Machine Type": "Fixed",
        "Peak Voltage": "125 kVp",
        "Tube Type": "Rotating Anode",
        "Power Supply": "440 V"
    }
);

addProduct(
    "digital-xray",
    "GE",
    "GE DX300",
    "2025/01/GE-DX300-X-Ray-Machine.png",
    {
        "Peak Voltage": "100 kVp",
        "Current": "300 mA",
        "Listed Condition": "Refurbished"
    }
);

addProduct(
    "digital-xray",
    "On enquiry",
    "Mobile High Frequency X-Ray",
    "2025/01/High-Frequency-Mobile-X-Ray-Machine.png",
    {
        "Tube Type": "Stationary Anode",
        "Power Supply": "220 V",
        "Listed Condition": "Refurbished"
    }
);

addProduct(
    "digital-xray",
    "Edusoft",
    "Edusoft Eray",
    "2025/01/1000mA-50kW-Integrated-Digital-X-Ray-Machine.png",
    {
        "Current": "1000 mA",
        "Output Power": "50 kW"
    }
);

addProduct(
    "digital-xray",
    "Siemens",
    "Siemens MOBILETT Elara Max",
    "2025/01/Digital-x-ray-1-1.jpg",
    {
        "Machine Type": "Mobile"
    }
);

addProduct(
    "mammography",
    "GE",
    "GE Alpha DMR+",
    null
);

addProduct(
    "mammography",
    "GE",
    "GE Alpha RT",
    null
);

addProduct(
    "mammography",
    "GE",
    "GE Senographe DS",
    null
);

addProduct(
    "mammography",
    "GE",
    "GE Senographe Essential",
    null
);

addProduct(
    "mammography",
    "GE",
    "GE Senographe Pristina",
    null
);

addProduct(
    "mammography",
    "Siemens",
    "Siemens Mammomat Fusion",
    "2025/12/10.png",
    {
        "Detector": "Digital Flat Panel",
        "Positioning": "Motorized"
    }
);

addProduct(
    "mammography",
    "Siemens",
    "Siemens Mammomat Inspiration",
    "2025/12/Siemens-Mammomat-Inspiration.png",
    {
        "Detector": "Digital Flat Panel"
    }
);

addProduct(
    "mammography",
    "Siemens",
    "Siemens Mammomat Novation DR",
    null
);

addProduct(
    "mammography",
    "On enquiry",
    "Mammography System",
    "2025/01/Mammography.jpg"
);

addProduct(
    "mammography",
    "Siemens",
    "Siemens Mammomat 3000 Nova",
    null,
    {
        "Listed Type": "Digital",
        "Voltage": "230 V"
    }
);

addProduct(
    "mammography",
    "On enquiry",
    "Analog Mammography System",
    "2025/01/Analog-Digital-Mammography-Machine-Control-console.png",
    {
        "Imaging Mode": "2D",
        "Detector": "CR Cassette",
        "Source Detector Distance": "65 cm"
    }
);

addProduct(
    "mammography",
    "Hologic",
    "Hologic Selenia Dimensions",
    "2025/01/Digital-Hologic-Selenia-Dimensions-Mammography.jpg",
    {
        "Machine Type": "Digital",
        "Imaging Mode": "3D"
    }
);

addProduct(
    "pet-ct",
    "Siemens",
    "Siemens Biograph 16",
    "2025/01/Pet-CT-Biograph-16-Slice.jpg",
    {
        "Number of Slices": "16 Slice",
        "Rotation Time": "0.3 sec"
    }
);

addProduct(
    "pet-ct",
    "Siemens",
    "Siemens PET CT 16 Slice",
    "2025/01/Siemens-16-Slice-PET-CT-Scan-Machine-60-cm.jpg",
    {
        "Number of Slices": "16 Slice",
        "Rotation Time": "0.5 sec"
    }
);

addProduct(
    "pet-ct",
    "GE",
    "GE Discovery 710",
    "2025/01/GE-Discovery-710-PET-CT-Used_Refurbished.jpg",
    {
        "Listed Condition": "Refurbished"
    }
);

addProduct(
    "pet-ct",
    "GE",
    "GE Discovery IQ",
    null,
    {
        "Listed Condition": "Refurbished"
    }
);

addProduct(
    "pet-ct",
    "Philips",
    "Philips Gemini TF64 / TF16",
    "2025/01/Philips-Gemini-TF64-16-Slice-PET-Scan-Machine.jpg",
    {
        "Slice Options": "64 / 16 Slice"
    }
);

addProduct(
    "c-arm",
    "Siemens",
    "Siemens 5E",
    "2025/01/Siemens-5E.jpg",
    {
        "Listed Voltage": "380 V",
        "Frequency": "50 Hz",
        "Listed Condition": "Refurbished"
    }
);

addProduct(
    "c-arm",
    "Siemens",
    "Siemens 5C",
    null,
    {
        "Machine Type": "Portable",
        "Tube Type": "Rotating Anode",
        "Peak Voltage": "125 kVp"
    }
);

addProduct(
    "c-arm",
    "Allengers",
    "Allengers DigiScan C-Arm",
    "2025/01/Allengers-Digi-Scan-C-arm-1024x1024.jpg",
    {
        "Peak Voltage": "100 kVp",
        "Machine Type": "Mobile",
        "Tube Type": "Rotating Anode"
    }
);

addProduct(
    "c-arm",
    "Allengers",
    "Allengers HF 49",
    "2025/01/Allengers-HF-49.png",
    {
        "Machine Type": "Portable",
        "Generator": "High Frequency",
        "Tube Type": "Stationary Anode",
        "Power Supply": "220 V"
    }
);

addProduct(
    "c-arm",
    "On enquiry",
    "Surgix C-Arm",
    "2025/01/Fixed-Stationary-Surgix-C-Arm-Machine-IITV.png",
    {
        "Peak Voltage": "100 kVp",
        "Power Supply": "220 V",
        "Mounting": "Fixed"
    }
);

addProduct(
    "gamma-camera",
    "Siemens",
    "Siemens Symbia Intevo Bold",
    "2025/07/Symbia-Intevo-Bold.jpg",
    {
        "Imaging System": "SPECT/CT"
    }
);

addProduct(
    "gamma-camera",
    "Siemens",
    "Siemens Symbia Intevo",
    "2025/07/Symbia-Intevo.jpg",
    {
        "Imaging System": "SPECT/CT",
        "Detector": "Dual Head NaI(Tl)"
    }
);

addProduct(
    "gamma-camera",
    "Siemens",
    "Siemens Symbia Intevo Excel",
    "2025/07/Symbia-Intevo-Excel.jpg",
    {
        "Imaging System": "SPECT/CT"
    }
);

addProduct(
    "gamma-camera",
    "Siemens",
    "Siemens Symbia Evo",
    null,
    {
        "Imaging System": "SPECT"
    }
);

addProduct(
    "gamma-camera",
    "Siemens",
    "Siemens Symbia Evo Excel",
    "2025/07/Symbia-Evo-Excel.jpg",
    {
        "Imaging System": "SPECT"
    }
);

addProduct(
    "ct-tubes",
    "Siemens",
    "Siemens Emotion 16 CT Tube",
    "2025/01/Siemens-Emotion-16-Slice-Ct-Scanner-Tube.jpg",
    {
        "Component": "X-Ray Tube",
        "Listed Rotation Time": "0.5 sec"
    }
);

addProduct(
    "ct-tubes",
    "Siemens",
    "Siemens 6 Slice CT Tube",
    "2025/01/Siemens-6-Slice-Ct-Machine-Tube-1.jpg",
    {
        "Component": "X-Ray Tube",
        "Listed Target Angle": "60 Degree",
        "Listed Voltage": "240 V"
    }
);

addProduct(
    "ct-tubes",
    "Siemens",
    "Siemens Dura 202",
    "2025/01/Dura-202-Siemens.jpg",
    {
        "Component": "X-Ray Tube",
        "Listed Rotation Time": "0.5 sec"
    }
);

addProduct(
    "ct-tubes",
    "Siemens",
    "Siemens CT X-Ray Tube",
    "2025/01/Ct-Scan-Xray-Tube.jpg",
    {
        "Component": "X-Ray Tube"
    }
);

addProduct(
    "ct-tubes",
    "Siemens",
    "Siemens Dura 202MV",
    "2025/01/This-is-CT-Scan-Machine-Tube-Siemens-Dura-202MV-64-Slice.jpg",
    {
        "Component": "X-Ray Tube"
    }
);