export interface Component {
    category: string;
    name: string;
    quantity: number;
    specifications: string;
    purpose: string;
}

interface ProjectData {
    summary: string;
    components: Component[];
    keywords: string[];
}

const PREDEFINED_PROJECTS: ProjectData[] = [
    {
        keywords: ["smart home", "home automation", "automation system"],
        summary: "A complete Smart Home Automation System allowing control of appliances via Bluetooth or WiFi.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno / ESP32", quantity: 1, specifications: "Standard Dev Board", purpose: "Main Controller" },
            { category: "Actuator", name: "4-Channel Relay Module", quantity: 1, specifications: "5V Active Low", purpose: "Appliance Switching" },
            { category: "Communication", name: "Bluetooth HC-05 / ESP32 WiFi", quantity: 1, specifications: "Wireless Module", purpose: "Remote Control" },
            { category: "Actuator", name: "Light bulbs / Fans / Appliances", quantity: 2, specifications: "AC Load", purpose: "Demonstration Load" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Male-Female, Male-Male Set", purpose: "Connections" },
            { category: "Prototyping", name: "Screw terminals", quantity: 4, specifications: "PCB Mount / Strip", purpose: "Wire Termination" },
            { category: "Power", name: "Power adapter", quantity: 1, specifications: "5V (ESP32) or 12V", purpose: "System Power" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "Optional", purpose: "Circuit Building" },
            { category: "Input", name: "Switches", quantity: 4, specifications: "Manual Override", purpose: "Physical Control" },
            { category: "Prototyping", name: "Insulated wires", quantity: 1, specifications: "Gauge 22", purpose: "High Voltage Wiring" },
            { category: "Prototyping", name: "AC wire connectors", quantity: 4, specifications: "Twist / Wago", purpose: "AC Safety" },
            { category: "Power", name: "Fuse", quantity: 1, specifications: "Glass Fuse & Holder", purpose: "Safety Protection" }
        ]
    },
    {
        keywords: ["fire fighting", "fire detection", "fire robot"],
        summary: "A Fire Detection & Firefighting Robot that autonomously senses fire and extinguishes it using a water pump.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno / ESP32", quantity: 1, specifications: "Standard Dev Board", purpose: "Main Controller" },
            { category: "Sensor", name: "Flame sensor", quantity: 3, specifications: "IR Photodiode", purpose: "Fire Detection" },
            { category: "Sensor", name: "MQ-2 Smoke/Gas Sensor", quantity: 1, specifications: "Analog Output", purpose: "Smoke Detection" },
            { category: "Actuator", name: "L298N Motor Driver", quantity: 1, specifications: "Dual H-Bridge", purpose: "Drive Motors" },
            { category: "Actuator", name: "DC motors", quantity: 2, specifications: "Gear Micro/Standard", purpose: "Movement" },
            { category: "Mechanical", name: "Wheels", quantity: 2, specifications: "Rubber Tyre", purpose: "Motion" },
            { category: "Mechanical", name: "Chassis", quantity: 1, specifications: "Metal / Acrylic", purpose: "Body Structure" },
            { category: "Mechanical", name: "Ball caster wheel", quantity: 1, specifications: "Universal", purpose: "Balance" },
            { category: "Actuator", name: "Water pump", quantity: 1, specifications: "5-12V Submersible", purpose: "Extinguishing" },
            { category: "Mechanical", name: "Water container", quantity: 1, specifications: "Plastic Tank", purpose: "Water Storage" },
            { category: "Mechanical", name: "Pipe", quantity: 1, specifications: "Flexible Tube", purpose: "Water Spray" },
            { category: "Actuator", name: "Relay", quantity: 1, specifications: "1-Channel 5V", purpose: "Pump Control" },
            { category: "Power", name: "18650 battery / Li-ion pack", quantity: 2, specifications: "High Current Source", purpose: "Mobile Power" },
            { category: "Power", name: "Battery holder", quantity: 1, specifications: "For 18650/Pack", purpose: "Battery Mount" },
            { category: "Input", name: "Switch", quantity: 1, specifications: "SPST Toggle", purpose: "Power Control" },
            { category: "Actuator", name: "Buzzer", quantity: 1, specifications: "Active 5V", purpose: "Alarm" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Assorted", purpose: "Wiring" },
            { category: "Mechanical", name: "Screws, spacers", quantity: 1, specifications: "M3 Assorted", purpose: "Assembly" }
        ]
    },
    {
        keywords: ["gesture robot", "glove robot", "hand controlled robot"],
        summary: "A Gesture Controlled Robot operated wirelessly using a glove with an accelerometer.",
        components: [
            { category: "Microcontroller", name: "Arduino Nano / Uno", quantity: 2, specifications: "1x Glove (Nano), 1x Robot (Uno)", purpose: "Control Logic" },
            { category: "Sensor", name: "ADXL345 Accelerometer", quantity: 1, specifications: "I2C/SPI", purpose: "Gesture Sensing" },
            { category: "Communication", name: "ESP32 / RF 433MHz Transmitter", quantity: 1, specifications: "Wireless Module", purpose: "Sending Commands" },
            { category: "Communication", name: "ESP32 / RF Receiver", quantity: 1, specifications: "Wireless Module", purpose: "Receiving Commands" },
            { category: "Power", name: "Battery (Glove)", quantity: 1, specifications: "Li-ion / 9V", purpose: "Transmitter Power" },
            { category: "Mechanical", name: "Glove", quantity: 1, specifications: "Fabric", purpose: "Wearable Mount" },
            { category: "Prototyping", name: "Small breadboard", quantity: 1, specifications: "Mini 170 Point", purpose: "Glove Circuit" },
            { category: "Actuator", name: "L298N Motor Driver", quantity: 1, specifications: "Dual H-Bridge", purpose: "Motor Control" },
            { category: "Actuator", name: "BO Motors", quantity: 2, specifications: "Gear Motors", purpose: "Drive" },
            { category: "Mechanical", name: "Wheels", quantity: 2, specifications: "Compatible with Motors", purpose: "Movement" },
            { category: "Mechanical", name: "Chassis", quantity: 1, specifications: "Robot Base", purpose: "Structure" },
            { category: "Power", name: "Battery pack (Robot)", quantity: 1, specifications: "Li-ion 7.4V or 12V", purpose: "Robot Power" },
            { category: "Input", name: "On/Off switch", quantity: 2, specifications: "Toggle", purpose: "Power Control" },
            { category: "Prototyping", name: "Wires / Elastic straps", quantity: 1, specifications: "Assorted", purpose: "Assembly & Wiring" }
        ]
    },
    {
        keywords: ["irrigation", "plant watering", "smart garden"],
        summary: "A Smart Irrigation System that automatically waters plants based on soil moisture levels.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno / ESP32", quantity: 1, specifications: "Dev Board", purpose: "Main Controller" },
            { category: "Sensor", name: "Soil Moisture Sensor", quantity: 1, specifications: "Capacitive Preferred", purpose: "Moisture Detection" },
            { category: "Actuator", name: "Relay module", quantity: 1, specifications: "1-channel 5V", purpose: "Pump Switching" },
            { category: "Actuator", name: "Water pump", quantity: 1, specifications: "Submersible", purpose: "Watering" },
            { category: "Mechanical", name: "Pipe", quantity: 1, specifications: "Vinyl Tubing", purpose: "Water Transport" },
            { category: "Mechanical", name: "Water tank", quantity: 1, specifications: "Container", purpose: "Reservoir" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "M-F, M-M", purpose: "Connections" },
            { category: "Power", name: "Power supply", quantity: 1, specifications: "5V / 12V", purpose: "System Power" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "400 Point", purpose: "Circuit Building" },
            { category: "Display", name: "LED indicators", quantity: 3, specifications: "Red/Green/Yellow", purpose: "Status" },
            { category: "Prototyping", name: "Resistors", quantity: 5, specifications: "220Ω / 10kΩ", purpose: "Current Limiting" }
        ]
    },
    {
        keywords: ["line follower", "line following"],
        summary: "A classic Line Follower Robot that traces a black line on a white surface using IR sensors.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno", quantity: 1, specifications: "R3 Clone/Original", purpose: "Main Controller" },
            { category: "Sensor", name: "IR Sensor Module", quantity: 2, specifications: "Array or Single Modules", purpose: "Line Detection" },
            { category: "Actuator", name: "Motor Driver", quantity: 1, specifications: "L298N / L293D", purpose: "Motor Control" },
            { category: "Actuator", name: "BO Motors", quantity: 2, specifications: "Dual Shaft", purpose: "Propulsion" },
            { category: "Mechanical", name: "Wheels", quantity: 2, specifications: "Plastic/Rubber", purpose: "Movement" },
            { category: "Mechanical", name: "Chassis", quantity: 1, specifications: "Acrylic Plate", purpose: "Base" },
            { category: "Power", name: "Battery pack", quantity: 1, specifications: "7.4V or 9V", purpose: "Power Source" },
            { category: "Mechanical", name: "Ball caster", quantity: 1, specifications: "Small", purpose: "Balance point" },
            { category: "Input", name: "Switch", quantity: 1, specifications: "Slide/Toggle", purpose: "Power" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Assorted", purpose: "Connections" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "Optional mini", purpose: "Distribution" },
            { category: "Prototyping", name: "Resistors", quantity: 1, specifications: "Assorted", purpose: "If using custom sensors" }
        ]
    },
    {
        keywords: ["blind stick", "visually impaired", "smart stick"],
        summary: "A Smart Blind Stick that detects obstacles and alerts the user via vibration and sound.",
        components: [
            { category: "Microcontroller", name: "Arduino Nano", quantity: 1, specifications: "Small Form Factor", purpose: "Logic" },
            { category: "Sensor", name: "Ultrasonic Sensor HC-SR04", quantity: 1, specifications: "Distance Module", purpose: "Obstacle Detection" },
            { category: "Actuator", name: "Buzzer", quantity: 1, specifications: "Piezo Active", purpose: "Audio Alert" },
            { category: "Actuator", name: "Vibrating motor", quantity: 1, specifications: "Coin/Disc type", purpose: "Haptic Feedback" },
            { category: "Power", name: "Battery", quantity: 1, specifications: "Li-ion / 9V", purpose: "Power" },
            { category: "Power", name: "Battery holder", quantity: 1, specifications: "Clip / Case", purpose: "Mounting" },
            { category: "Mechanical", name: "Long stick", quantity: 1, specifications: "PVC / Wood", purpose: "Cane Structure" },
            { category: "Input", name: "Switch", quantity: 1, specifications: "Small Slide Switch", purpose: "On/Off" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Flexible", purpose: "Internal Wiring" },
            { category: "Mechanical", name: "Enclosure box", quantity: 1, specifications: "Plastic Box", purpose: "Electronics Housing" },
            { category: "Prototyping", name: "Resistors", quantity: 1, specifications: "Assorted", purpose: "Circuit Protection" }
        ]
    },
    {
        keywords: ["street light", "auto light", "lighting control"],
        summary: "Automatic Street Light Control System that turns lights on at night and off during the day using an LDR.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno / 555 Timer", quantity: 1, specifications: "Controller or Analog Circuit", purpose: "Control Logic" },
            { category: "Sensor", name: "LDR", quantity: 1, specifications: "Light Dependent Resistor", purpose: "Light Sensing" },
            { category: "Prototyping", name: "Resistors", quantity: 2, specifications: "10kΩ & others", purpose: "Voltage Divider / Biasing" },
            { category: "Actuator", name: "Relay module", quantity: 1, specifications: "1-Channel", purpose: "High Power Switching" },
            { category: "Actuator", name: "Street light bulb / LED", quantity: 1, specifications: "Demo Load", purpose: "Illumination" },
            { category: "Power", name: "Power supply", quantity: 1, specifications: "5V DC + AC for Bulb", purpose: "System Power" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "400 Point", purpose: "Circuitry" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Male-Male", purpose: "Connections" },
            { category: "Prototyping", name: "Transistor", quantity: 1, specifications: "BC547 / 2N2222", purpose: "Relay Driver (if no module)" },
            { category: "Prototyping", name: "Diode", quantity: 1, specifications: "1N4007", purpose: "Flyback Protection" }
        ]
    },
    {
        keywords: ["rfid door", "smart lock", "door lock"],
        summary: "An RFID Smart Door Lock system that unlocks a mechanism when an authorized card is scanned.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno", quantity: 1, specifications: "R3 Board", purpose: "Main Controller" },
            { category: "Sensor", name: "RFID RC522 module", quantity: 1, specifications: "13.56MHz SPI", purpose: "Card Reading" },
            { category: "Actuator", name: "Servo motor", quantity: 1, specifications: "SG90 or MG995", purpose: "Lock Mechanism" },
            { category: "Actuator", name: "Buzzer", quantity: 1, specifications: "5V Active", purpose: "Access Beep" },
            { category: "Display", name: "16x2 LCD / OLED", quantity: 1, specifications: "Optional", purpose: "Status Display" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "M-F, M-M", purpose: "Wiring" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "Medium", purpose: "Prototyping" },
            { category: "Power", name: "Power supply", quantity: 1, specifications: "5V USB / Actuator Power", purpose: "Power" },
            { category: "Mechanical", name: "Door lock mount", quantity: 1, specifications: "Custom / 3D Print", purpose: "Mechanical assembly" },
            { category: "Prototyping", name: "Resistors", quantity: 1, specifications: "Assorted", purpose: "Pull-ups" }
        ]
    },
    {
        keywords: ["health", "pulse", "heart beat", "patient monitor"],
        summary: "A Health Monitoring System measuring pulse and temperature, displaying results on a screen.",
        components: [
            { category: "Microcontroller", name: "Arduino Uno / ESP32", quantity: 1, specifications: "Dev Board", purpose: "Processing" },
            { category: "Sensor", name: "Pulse Sensor / MAX30100", quantity: 1, specifications: "Optical Heart Rate", purpose: "Pulse Reading" },
            { category: "Sensor", name: "Temperature Sensor", quantity: 1, specifications: "LM35 / DHT11", purpose: "Body/Env Temp" },
            { category: "Display", name: "OLED Display / LCD", quantity: 1, specifications: "0.96\" I2C / 16x2", purpose: "Data Visualization" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Assorted", purpose: "Connections" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "Small", purpose: "Circuit Building" },
            { category: "Communication", name: "USB cable", quantity: 1, specifications: "Type A-B / Micro", purpose: "Programming/Power" },
            { category: "Power", name: "Power supply", quantity: 1, specifications: "5V Source", purpose: "Power" },
            { category: "Mechanical", name: "Enclosure", quantity: 1, specifications: "Optional Case", purpose: "Housing" }
        ]
    },
    {
        keywords: ["weather", "meteorological", "climate"],
        summary: "A Weather Monitoring Station measuring humidity, temperature, pressure, and rain usage.",
        components: [
            { category: "Microcontroller", name: "ESP32 / Arduino Uno", quantity: 1, specifications: "WiFi capable preferred", purpose: "Main Controller" },
            { category: "Sensor", name: "DHT11 / DHT22", quantity: 1, specifications: "Temp & Humidity", purpose: "Air Sensing" },
            { category: "Sensor", name: "BMP180 / BME280", quantity: 1, specifications: "Barometric Pressure", purpose: "Pressure/Altitude" },
            { category: "Sensor", name: "Rain Sensor", quantity: 1, specifications: "Plate + Module", purpose: "Precipitation" },
            { category: "Sensor", name: "LDR", quantity: 1, specifications: "Light Sensor", purpose: "Sunlight Intensity" },
            { category: "Display", name: "OLED Display", quantity: 1, specifications: "128x64 I2C", purpose: "Data Readout" },
            { category: "Prototyping", name: "Jumper wires", quantity: 1, specifications: "Assorted", purpose: "Wiring" },
            { category: "Prototyping", name: "Breadboard", quantity: 1, specifications: "Medium", purpose: "Connections" },
            { category: "Power", name: "Power supply", quantity: 1, specifications: "5V Stable", purpose: "System Power" },
            { category: "Mechanical", name: "Enclosure box", quantity: 1, specifications: "Weatherproof", purpose: "Outdoor Protection" },
            { category: "Communication", name: "Antenna", quantity: 1, specifications: "Ext IPEX (if needed)", purpose: "Long Range WiFi" }
        ]
    }
];

export function findPredefinedProject(name?: string, description?: string): ProjectData | null {
    const searchTerms = [
        (name || "").toLowerCase(),
        (description || "").toLowerCase()
    ];

    for (const project of PREDEFINED_PROJECTS) {
        // match if any keyword is found in name or description
        const isMatch = project.keywords.some(keyword =>
            searchTerms.some(term => term.includes(keyword))
        );

        if (isMatch) {
            return project;
        }
    }

    return null;
}
