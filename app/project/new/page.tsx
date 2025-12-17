"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Loader2, Sparkles, Lightbulb } from "lucide-react";

// Enhanced comprehensive keyword extraction logic
const extractKeywords = (name: string, description: string) => {
    const text = `${name} ${description}`.toLowerCase();
    const detectedKeywords: string[] = [];

    // Comprehensive component detection patterns
    const patterns: Record<string, string[]> = {
        // Controllers
        "microcontroller": ["arduino", "microcontroller", "mcu", "atmega", "controller", "board", "robot", "automation"],
        "esp32": ["esp32", "esp-32", "wifi module", "iot", "internet"],
        "esp8266": ["esp8266", "esp-8266", "nodemcu"],
        "raspberry pi": ["raspberry", "pi", "rpi", "computer vision", "image processing"],

        // Motors & Actuators
        "motor": ["motor", "dc motor", "drive", "wheel", "movement", "rotate", "car", "vehicle"],
        "servo": ["servo", "angle", "position", "rotation control", "arm", "robotic arm"],
        "stepper motor": ["stepper", "step motor", "precise rotation", "cnc", "printer"],

        // Sensors - Distance & Proximity
        "ultrasonic": ["ultrasonic", "hc-sr04", "distance sensor", "ranging", "obstacle avoid"],
        "ir sensor": ["ir sensor", "infrared", "proximity", "line follower", "line follow"],
        "obstacle": ["obstacle", "avoid", "collision"],

        // Sensors - Environmental
        "temperature": ["temperature", "temp", "dht11", "dht22", "lm35", "ds18b20", "thermometer", "weather"],
        "humidity": ["humidity", "moisture", "dht"],
        "gas sensor": ["gas", "mq-2", "mq-3", "mq-4", "mq-5", "mq-6", "mq-7", "mq-135", "smoke", "air quality"],
        "pressure": ["pressure", "bmp180", "bmp280", "barometer"],
        "light sensor": ["light sensor", "ldr", "photoresistor", "brightness", "ambient light", "street light"],
        "rain sensor": ["rain", "water detect", "precipitation"],
        "soil moisture": ["soil", "moisture", "plant", "garden", "irrigation"],

        // Sensors - Motion & Position
        "pir": ["pir", "motion", "movement detect", "human detect", "security", "burglar"],
        "accelerometer": ["accelerometer", "accel", "mpu6050", "adxl", "tilt", "orientation", "gesture"],
        "gyroscope": ["gyro", "gyroscope", "mpu6050", "rotation", "balance"],
        "gps": ["gps", "location", "coordinates", "navigation", "tracking", "tracker"],

        // Communication
        "wifi": ["wifi", "wireless", "internet", "web", "server"],
        "bluetooth": ["bluetooth", "bt", "ble", "wireless communication", "phone control"],
        "gsm": ["gsm", "sim800", "sim900", "cellular", "sms", "call", "mobile network"],
        "rf module": ["rf", "433mhz", "315mhz", "nrf24", "radio", "remote control"],

        // Display
        "lcd": ["lcd", "16x2", "20x4", "character display", "screen"],
        "oled": ["oled", "0.96", "1.3", "ssd1306", "display"],

        // Power
        "battery": ["battery", "cell", "rechargeable", "portable"],
        "solar panel": ["solar", "photovoltaic", "pv panel", "sun"],

        // Output Devices
        "led": ["led", "light", "indicator", "blink", "rgb led", "traffic"],
        "buzzer": ["buzzer", "beep", "sound", "alarm", "piezo"],
        "relay": ["relay", "switch", "control", "appliance", "home automation"],

        // Input Devices
        "button": ["button", "push button", "switch", "press"],
        "keypad": ["keypad", "4x4", "3x4", "matrix keypad", "password", "lock"],

        // Camera
        "camera": ["camera", "vision", "image", "picture", "ov7670", "esp32-cam", "surveillance"],
    };

    // Check each pattern
    for (const [component, keywords] of Object.entries(patterns)) {
        if (keywords.some(keyword => text.includes(keyword))) {
            if (!detectedKeywords.includes(component)) {
                detectedKeywords.push(component);
            }
        }
    }

    // Default components if nothing detected
    if (detectedKeywords.length === 0) {
        // If name implies a robot, add basic robot parts
        if (text.includes("robot") || text.includes("bot") || text.includes("car")) {
            return ["microcontroller", "motor", "motor driver", "chassis", "battery", "wheel"];
        }
        return ["microcontroller", "breadboard", "jumper wires", "power supply", "led", "resistor"];
    }

    // Smart additions based on context

    // Always need a brain
    if (!detectedKeywords.some(k => ["microcontroller", "esp32", "esp8266", "raspberry pi"].includes(k))) {
        detectedKeywords.unshift("microcontroller");
    }

    // Power is essential
    if (!detectedKeywords.some(k => ["battery", "power supply", "solar panel"].includes(k))) {
        detectedKeywords.push("battery");
    }

    // Prototyping essentials
    if (!detectedKeywords.includes("breadboard")) detectedKeywords.push("breadboard");
    if (!detectedKeywords.includes("jumper wires")) detectedKeywords.push("jumper wires");

    // Motor driver for motors
    if ((detectedKeywords.includes("motor") || detectedKeywords.includes("stepper motor")) &&
        !detectedKeywords.includes("motor driver")) {
        detectedKeywords.push("motor driver");
    }

    // Resistors for LEDs
    if (detectedKeywords.includes("led") && !detectedKeywords.includes("resistor")) {
        detectedKeywords.push("resistor");
    }

    return detectedKeywords;
};

const getComponentDetails = (keyword: string) => {
    const details: Record<string, any> = {
        "microcontroller": { category: "Microcontroller", name: "Arduino Uno R3", quantity: 1, purpose: "Main control unit", specifications: "ATmega328P, 5V" },
        "esp32": { category: "Microcontroller", name: "ESP32 Dev Module", quantity: 1, purpose: "Wi-Fi & Bluetooth control", specifications: "Dual-core, Wi-Fi, BLE" },
        "esp8266": { category: "Microcontroller", name: "NodeMCU ESP8266", quantity: 1, purpose: "Wi-Fi control", specifications: "Wi-Fi enabled" },
        "raspberry pi": { category: "Microcontroller", name: "Raspberry Pi 4", quantity: 1, purpose: "Advanced processing", specifications: "Quad-core, 2GB RAM" },

        "motor": { category: "Actuator", name: "DC Gear Motor", quantity: 2, purpose: "Drive mechanism", specifications: "12V, 300RPM" },
        "servo": { category: "Actuator", name: "SG90 Micro Servo", quantity: 1, purpose: "Precise movement", specifications: "180 degree rotation" },
        "stepper motor": { category: "Actuator", name: "NEMA 17 Stepper", quantity: 1, purpose: "Precise rotation", specifications: "1.8 deg/step" },
        "motor driver": { category: "Power", name: "L298N Motor Driver", quantity: 1, purpose: "Motor control", specifications: "Dual H-Bridge" },

        "ultrasonic": { category: "Sensor", name: "HC-SR04", quantity: 1, purpose: "Distance measurement", specifications: "2cm - 400cm range" },
        "ir sensor": { category: "Sensor", name: "IR Proximity Sensor", quantity: 1, purpose: "Object detection", specifications: "Digital output" },
        "pir": { category: "Sensor", name: "HC-SR501 PIR", quantity: 1, purpose: "Motion detection", specifications: "Infrared motion sensor" },
        "temperature": { category: "Sensor", name: "DHT11", quantity: 1, purpose: "Temp & Humidity sensing", specifications: "Digital output" },
        "humidity": { category: "Sensor", name: "DHT11", quantity: 1, purpose: "Temp & Humidity sensing", specifications: "Digital output" },
        "gas sensor": { category: "Sensor", name: "MQ-2 Gas Sensor", quantity: 1, purpose: "Gas/Smoke detection", specifications: "Analog/Digital output" },
        "soil moisture": { category: "Sensor", name: "Soil Moisture Sensor", quantity: 1, purpose: "Soil humidity sensing", specifications: "Capacitive/Resistive" },

        "lcd": { category: "Display", name: "16x2 LCD I2C", quantity: 1, purpose: "Data display", specifications: "Blue backlight, I2C" },
        "oled": { category: "Display", name: "0.96 OLED", quantity: 1, purpose: "Graphical display", specifications: "128x64, I2C" },

        "battery": { category: "Power", name: "9V Battery + Clip", quantity: 1, purpose: "Power source", specifications: "Standard 9V" },
        "power supply": { category: "Power", name: "5V Power Supply Module", quantity: 1, purpose: "Breadboard power", specifications: "3.3V/5V output" },
        "solar panel": { category: "Power", name: "6V Solar Panel", quantity: 1, purpose: "Solar charging", specifications: "Mini solar cell" },

        "led": { category: "Output", name: "LED Pack (Red/Green/Yellow)", quantity: 5, purpose: "Status indicators", specifications: "5mm Diffused" },
        "buzzer": { category: "Output", name: "Active Buzzer", quantity: 1, purpose: "Audio alert", specifications: "5V Active" },
        "relay": { category: "Output", name: "5V Relay Module", quantity: 1, purpose: "High voltage switching", specifications: "10A 250VAC" },

        "breadboard": { category: "Prototyping", name: "MB-102 Breadboard", quantity: 1, purpose: "Circuit building", specifications: "830 tie-points" },
        "jumper wires": { category: "Prototyping", name: "Jumper Wires Set", quantity: 1, purpose: "Connections", specifications: "M-M, M-F, F-F" },
        "resistor": { category: "Component", name: "Resistor Kit", quantity: 1, purpose: "Current limiting", specifications: "Various values" },
        "chassis": { category: "Mechanical", name: "Robot Chassis Kit", quantity: 1, purpose: "Robot body", specifications: "Acrylic 2WD" },
        "wheel": { category: "Mechanical", name: "Robot Wheel", quantity: 2, purpose: "Movement", specifications: "65mm rubber tyre" },
    };

    return details[keyword] || {
        category: "Component",
        name: keyword.charAt(0).toUpperCase() + keyword.slice(1),
        quantity: 1,
        purpose: "Project component",
        specifications: "Standard"
    };
};

export default function NewProjectPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Step 1: Analyze project using the API (connects to AI or robust fallback)
            // This gets us the "10-12 components" list
            const analyzeResponse = await fetch('/api/analyze-project', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    projectName: formData.name,
                    description: formData.description
                })
            });

            if (!analyzeResponse.ok) {
                throw new Error('Analysis failed');
            }

            const analysisData = await analyzeResponse.json();
            const componentObjects = analysisData.components;

            // Step 2: Get pricing for these components
            const response = await fetch('/api/search-components', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ components: componentObjects })
            });

            if (!response.ok) {
                throw new Error('Failed to fetch component data');
            }

            const data = await response.json();

            // Store data in local storage
            localStorage.setItem("currentProject", JSON.stringify(formData));
            // Store the smart summary (AI or dynamic fallback) instead of just description
            localStorage.setItem("projectSummary", analysisData.summary);
            localStorage.setItem("componentResults", JSON.stringify(data.results));

            // Go to recommendations
            router.push("/project/recommendations");
        } catch (error) {
            console.error("Error processing project:", error);
            alert("Something went wrong. Please try again.");
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen py-12 px-4 relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-20 right-1/4 w-72 h-72 bg-violet-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
                <div className="absolute bottom-20 left-1/4 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
            </div>

            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                >
                    {/* Header */}
                    <div className="text-center space-y-4">
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: 0.2, type: "spring" }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-violet-100 to-purple-100 border border-violet-200"
                        >
                            <Sparkles className="w-4 h-4 text-violet-600" />
                            <span className="text-sm font-semibold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                                Step 1 of 3
                            </span>
                        </motion.div>

                        <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-gray-900 via-violet-900 to-purple-900 bg-clip-text text-transparent">
                            Describe Your Project
                        </h1>
                        <p className="text-gray-600 text-lg max-w-xl mx-auto">
                            Tell us what you want to build. Our AI will analyze your description to find the perfect components.
                        </p>
                    </div>

                    {/* Form Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="relative group"
                    >
                        {/* Glow effect */}
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-violet-500 to-purple-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-500"></div>

                        {/* Form container */}
                        <div className="relative bg-white/80 backdrop-blur-sm border-2 border-gray-200 rounded-3xl p-8 md:p-10 shadow-xl">
                            <form onSubmit={handleSubmit} className="space-y-8">
                                {/* Project Name */}
                                <div className="space-y-3">
                                    <label htmlFor="name" className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-500"></div>
                                        Project Name
                                    </label>
                                    <input
                                        id="name"
                                        required
                                        className="flex h-14 w-full rounded-xl border-2 border-gray-300 bg-white px-5 py-3 text-base font-medium text-gray-900 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 placeholder:text-gray-400"
                                        placeholder="e.g., Line Follower Robot"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>

                                {/* Project Description */}
                                <div className="space-y-3">
                                    <label htmlFor="description" className="flex items-center gap-2 text-sm font-bold text-gray-900 uppercase tracking-wide">
                                        <div className="w-2 h-2 rounded-full bg-gradient-to-r from-violet-500 to-purple-500"></div>
                                        Project Description
                                    </label>
                                    <textarea
                                        id="description"
                                        required
                                        rows={6}
                                        className="flex w-full rounded-xl border-2 border-gray-300 bg-white px-5 py-4 text-base font-medium text-gray-900 focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 transition-all duration-200 placeholder:text-gray-400 resize-none"
                                        placeholder="Describe what your project does, what sensors it needs, etc. For example: 'I want to build a robot that follows a black line on the floor. It needs to detect obstacles and stop automatically.'"
                                        value={formData.description}
                                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    />

                                    {/* Helpful tip */}
                                    <div className="flex items-start gap-3 p-4 rounded-xl bg-gradient-to-br from-blue-50 to-violet-50 border border-blue-200">
                                        <Lightbulb className="w-5 h-5 text-violet-600 flex-shrink-0 mt-0.5" />
                                        <p className="text-sm text-gray-700 leading-relaxed">
                                            <span className="font-semibold text-violet-900">Pro tip:</span> Include details about sensors, actuators, connectivity needs, and any specific features you want. The more details, the better recommendations!
                                        </p>
                                    </div>
                                </div>

                                {/* Submit Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="group relative w-full overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-violet-600 text-white h-14 px-8 rounded-xl font-bold text-lg flex items-center justify-center gap-3 shadow-2xl shadow-violet-500/50 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-violet-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="relative z-10 w-5 h-5 animate-spin" />
                                            <span className="relative z-10">Detecting Components...</span>
                                        </>
                                    ) : (
                                        <>
                                            <Sparkles className="relative z-10 w-5 h-5" />
                                            <span className="relative z-10">Get Component Recommendations</span>
                                        </>
                                    )}
                                </button>
                            </form>
                        </div>
                    </motion.div>

                    {/* Example projects */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        className="text-center"
                    >
                        <p className="text-sm text-gray-500 mb-3">Popular project ideas:</p>
                        <div className="flex flex-wrap justify-center gap-2">
                            {["Line Follower Robot", "Home Automation", "Weather Station", "Smart Door Lock"].map((example) => (
                                <button
                                    key={example}
                                    type="button"
                                    onClick={() => setFormData({ ...formData, name: example })}
                                    className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gradient-to-r hover:from-violet-100 hover:to-purple-100 text-sm font-medium text-gray-700 hover:text-violet-700 transition-all duration-200 border border-transparent hover:border-violet-200"
                                >
                                    {example}
                                </button>
                            ))}
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
}
