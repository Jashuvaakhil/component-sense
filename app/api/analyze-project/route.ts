import { NextRequest, NextResponse } from 'next/server';
import { findPredefinedProject } from './predefined-projects';

export async function POST(request: NextRequest) {
    let projectName, description;

    try {
        const body = await request.json();
        projectName = body.projectName;
        description = body.description;

        if (!description) {
            return NextResponse.json(
                { error: 'Project description is required' },
                { status: 400 }
            );
        }

        // 1. Check for Predefined Projects (Static List Strict Match)
        const predefined = findPredefinedProject(projectName, description);
        if (predefined) {
            console.log(`Match found for predefined project: ${projectName}`);
            return NextResponse.json(predefined);
        }

        // Use Gemini API to analyze the project and extract components
        const apiKey = process.env.GEMINI_API_KEY;
        console.log("Analyze Project: API Key present?", !!apiKey);

        if (!apiKey) {
            console.warn('GEMINI_API_KEY not found, using fallback analysis');
            const fullContext = `${projectName} ${description}`;
            return NextResponse.json(fallbackAnalysis(fullContext));
        }

        const prompt = `You are ComponentSense AI, an assistant that analyzes electronics projects and returns a complete, customized component list.

Your main goals:
1. Never return a fixed or generic list. The components must change based on the user's project description.
2. Behave as if you have access to the latest online information about common electronics components.
3. Always think through the full system: Main controller, Sensors, Actuators, Power, Communication, Display, Supporting hardware.

Project Name: ${projectName}
Description: ${description}

Analyze the project and provide the output in the following JSON format:
{
  "summary": "A 2-3 line explanation of what the project does.",
  "components": [
    {
      "category": "Microcontroller|Sensor|Actuator|Power|Communication|Display|Prototyping|Mechanical|Other",
      "name": "Specific component name (e.g. Arduino Uno R3, HC-SR04)",
      "quantity": number,
      "specifications": "Key specifications needed",
      "purpose": "1-2 line purpose explanation"
    }
  ]
}

Instructions:
- Understand the project's goal and environment.
- Infer all functional blocks: sensing, processing, power, actuation, communication, UI.
- For each block, list the most appropriate components.
- Adapt your component choices to the specific project.
- Prefer commonly available modules and breakouts.
- Clearly show all main components needed to actually build and test the project.
- Include optional/enhancement components if they improve reliability or features.

Return ONLY the JSON, no additional text.`;

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{
                        parts: [{
                            text: prompt
                        }]
                    }],
                    generationConfig: {
                        temperature: 0.7,
                        maxOutputTokens: 2048,
                    }
                })
            }
        );

        if (!response.ok) {
            throw new Error(`Gemini API error: ${response.statusText}`);
        }

        const data = await response.json();
        const generatedText = data.candidates[0]?.content?.parts[0]?.text || '';
        console.log("Generated Text Length:", generatedText.length);

        // Extract JSON from the response (handle markdown code blocks)
        let jsonText = generatedText.trim();
        if (jsonText.startsWith('```json')) {
            jsonText = jsonText.replace(/```json\n?/g, '').replace(/```\n?/g, '');
        } else if (jsonText.startsWith('```')) {
            jsonText = jsonText.replace(/```\n?/g, '');
        }

        const analysis = JSON.parse(jsonText);
        console.log("Parsed Analysis Summary:", analysis.summary);

        // MERGE: Combine AI results with Fallback results to ensure completeness
        const fullContext = `${projectName} ${description}`;
        const fallbackResult = fallbackAnalysis(fullContext);

        // If AI didn't return a summary, use a generated one
        if (!analysis.summary) {
            analysis.summary = `A project to build ${projectName} using various electronic components.`;
        }

        analysis.components = mergeComponents(analysis.components || [], fallbackResult.components);

        return NextResponse.json(analysis);

    } catch (error) {
        console.error('Error analyzing project:', error);

        // Fallback to basic analysis
        // request.json() cannot be read twice, so we use the variables extracted above
        // If they are undefined (json parse error), we handle that gracefullly by checking them
        if (projectName && description) {
            const fullContext = `${projectName} ${description}`;
            return NextResponse.json(fallbackAnalysis(fullContext));
        } else {
            return NextResponse.json(
                { error: 'Failed to process request' },
                { status: 400 }
            );
        }
    }
}

function mergeComponents(aiComponents: any[], fallbackComponents: any[]): any[] {
    const merged = [...aiComponents];

    for (const fbComp of fallbackComponents) {
        // Check if this fallback component is already represented in the AI output
        // We use a loose string match to detect duplicates (e.g., "Arduino" vs "Arduino Uno")
        const isDuplicate = merged.some(aiComp =>
        (aiComp.name && fbComp.name && (
            aiComp.name.toLowerCase().includes(fbComp.name.toLowerCase()) ||
            fbComp.name.toLowerCase().includes(aiComp.name.toLowerCase())
        ))
        );

        if (!isDuplicate) {
            merged.push(fbComp);
        }
    }
    return merged;
}

// Fallback analysis when API is not available
function fallbackAnalysis(description: string): { summary: string, components: any[] } {
    const components: any[] = [];
    const lowerDesc = description.toLowerCase();

    // Generate a dynamic summary
    let summary = "A custom electronics project";
    if (lowerDesc.includes('robot')) {
        summary = "A robotic system designed to move and interact with its environment.";
    } else if (lowerDesc.includes('home') || lowerDesc.includes('automation')) {
        summary = "A home automation system for smart control of appliances.";
    } else if (lowerDesc.includes('fire') || lowerDesc.includes('safety')) {
        summary = "A safety system designed to detect and respond to fire or hazards.";
    } else if (lowerDesc.includes('weather') || lowerDesc.includes('plant')) {
        summary = "An environmental monitoring system for weather or agriculture.";
    } else if (lowerDesc.includes('drone') || lowerDesc.includes('fly')) {
        summary = "A flying drone system with stabilization and control.";
    } else {
        summary = `A custom project based on the description: "${description.substring(0, 50)}..."`;
    }

    // --- Universal Essentials (Included in almost ALL projects) ---
    components.push({
        category: 'microcontroller',
        name: 'Arduino Uno R3',
        quantity: 1,
        specifications: 'ATmega328P Development Board',
        purpose: 'Main microcontroller for logic and control'
    });

    // Check for specific override if it's clearly an IoT/WiFi project
    if (lowerDesc.includes('esp32') || lowerDesc.includes('wifi') || lowerDesc.includes('camera') || lowerDesc.includes('iot')) {
        // Replace Arduino with ESP32 or add as secondary
        const arduIndex = components.findIndex(c => c.name.includes('Arduino'));
        if (arduIndex !== -1) {
            components[arduIndex] = {
                category: 'microcontroller',
                name: 'ESP32 Development Board',
                quantity: 1,
                specifications: 'WiFi + Bluetooth, Dual Core',
                purpose: 'Main controller with wireless capabilities'
            };
        }
    }

    // Prototyping Basics (Always needed)
    components.push({
        category: 'other',
        name: 'Breadboard (830 Point)',
        quantity: 1,
        specifications: 'Solderless Prototyping Board',
        purpose: 'Building temporary circuits'
    });
    components.push({
        category: 'other',
        name: 'Jumper Wire Set',
        quantity: 1,
        specifications: 'Male-Male, Male-Female, Female-Female (40pcs each)',
        purpose: 'Connecting components'
    });
    components.push({
        category: 'power',
        name: 'Breadboard Power Supply Module',
        quantity: 1,
        specifications: '3.3V/5V Output',
        purpose: 'Stable power distribution'
    });

    // Standard Consumables
    components.push({
        category: 'other',
        name: 'Resistor Kit',
        quantity: 1,
        specifications: 'Various values (100Ω - 1MΩ)',
        purpose: 'Current limiting and pull-ups'
    });
    components.push({
        category: 'other',
        name: 'LED Pack',
        quantity: 1,
        specifications: 'Red, Green, Yellow, Blue (5mm)',
        purpose: 'Status indicators'
    });
    components.push({
        category: 'input',
        name: 'Push Buttons (Tactile)',
        quantity: 5,
        specifications: '6x6mm Momentary Switch',
        purpose: 'User input'
    });

    // --- Category Specifics ---

    // Robotics
    const isRobot = /\b(robot|bot|rover|drone|car|vehicle|chassis)\b/.test(lowerDesc);
    if (isRobot && !lowerDesc.includes('attendance')) {
        components.push({
            category: 'mechanical',
            name: 'Robot Chassis Kit',
            quantity: 1,
            specifications: '2WD Acrylic Smart Car Chassis',
            purpose: 'Structural base'
        });
        components.push({
            category: 'actuator',
            name: 'L298N Motor Driver',
            quantity: 1,
            specifications: 'Dual H-Bridge Driver',
            purpose: 'Motor control'
        });
        components.push({
            category: 'actuator',
            name: 'DC Gear Motors (BO)',
            quantity: 2,
            specifications: 'Dual Shaft 3-6V',
            purpose: 'Drive system'
        });
        components.push({
            category: 'mechanical',
            name: 'Robot Wheels',
            quantity: 2,
            specifications: '65mm Rubber Tyre',
            purpose: 'Mobility'
        });
        components.push({
            category: 'mechanical',
            name: 'Caster Wheel',
            quantity: 1,
            specifications: 'Universal Swivel',
            purpose: 'Balance'
        });
        components.push({
            category: 'power',
            name: '18650 Li-ion Battery Header',
            quantity: 1,
            specifications: '2-slot Series Holder',
            purpose: 'Power source mounting'
        });
        components.push({
            category: 'power',
            name: 'Li-ion Batteries (18650)',
            quantity: 2,
            specifications: '3.7V 2200mAh',
            purpose: 'High current power source'
        });
        components.push({
            category: 'mechanical',
            name: 'M3 Screw & Nut Kit',
            quantity: 1,
            specifications: 'Assorted lengths',
            purpose: 'Mounting components'
        });
        components.push({
            category: 'other',
            name: 'Switch',
            quantity: 1,
            specifications: 'Rocker Switch SPST',
            purpose: 'Main power control'
        });

        if (lowerDesc.includes('avoid') || lowerDesc.includes('obstacle') || lowerDesc.includes('autonomous')) {
            components.push({
                category: 'sensor',
                name: 'Ultrasonic Sensor HC-SR04',
                quantity: 1,
                specifications: 'Distance 2cm-400cm',
                purpose: 'Obstacle detection'
            });
            components.push({
                category: 'actuator',
                name: 'Servo Motor SG90',
                quantity: 1,
                specifications: 'Micro Servo 9g',
                purpose: 'Sensor scanning'
            });
        }

        if (lowerDesc.includes('line') || lowerDesc.includes('follower')) {
            components.push({
                category: 'sensor',
                name: 'IR Sensor Module',
                quantity: 2,
                specifications: 'Active Low Output',
                purpose: 'Line detection'
            });
        }
    }

    // IoT / Home Automation
    if (lowerDesc.includes('home') || lowerDesc.includes('automation') || lowerDesc.includes('iot')) {
        components.push({
            category: 'actuator',
            name: '4-Channel Relay Module',
            quantity: 1,
            specifications: '5V Optocoupler Isolated',
            purpose: 'Appliance control'
        });

        // Ensure ESP32/NodeMCU is present if not already swaped
        if (!components.some(c => c.name.includes('ESP') || c.name.includes('WiFi'))) {
            components.push({
                category: 'microcontroller',
                name: 'NodeMCU ESP8266',
                quantity: 1,
                specifications: 'CP2102 Amica',
                purpose: 'WiFi connectivity'
            });
        }
        components.push({
            category: 'sensor',
            name: 'DHT11 Sensor',
            quantity: 1,
            specifications: 'Temperature & Humidity',
            purpose: 'Environment sensing'
        });
        components.push({
            category: 'display',
            name: 'OLED Display 0.96"',
            quantity: 1,
            specifications: '128x64 I2C SSD1306',
            purpose: 'Status interface'
        });
    }

    // Fire / Safety
    if (lowerDesc.includes('fire') || lowerDesc.includes('smoke') || lowerDesc.includes('safety')) {
        components.push({
            category: 'sensor',
            name: 'Flame Sensor',
            quantity: 3,
            specifications: 'IR Photodiode Module',
            purpose: 'Fire detection'
        });
        components.push({
            category: 'sensor',
            name: 'MQ-2 Gas Sensor',
            quantity: 1,
            specifications: 'Smoke/LPG/CO',
            purpose: 'Smoke detection'
        });
        components.push({
            category: 'actuator',
            name: '5V Mini Water Pump',
            quantity: 1,
            specifications: 'Submersible',
            purpose: 'Extinguishing mechanism'
        });
        components.push({
            category: 'actuator',
            name: 'Relay Module',
            quantity: 1,
            specifications: '1-Channel 5V',
            purpose: 'Pump control'
        });
        components.push({
            category: 'mechanical',
            name: 'Silicone Tubing',
            quantity: 1,
            specifications: '1 Meter',
            purpose: 'Water flow'
        });
        components.push({
            category: 'actuator',
            name: 'Active Buzzer',
            quantity: 1,
            specifications: '5V Continuous Tone',
            purpose: 'Alarm'
        });
    }

    // Smart Attendance / Security
    if (lowerDesc.includes('attendance') || lowerDesc.includes('biometric') || lowerDesc.includes('rfid')) {
        components.push({
            category: 'sensor',
            name: 'RFID-RC522 Kit',
            quantity: 1,
            specifications: 'Reader + Card + Keyfob',
            purpose: 'Access control'
        });
        if (lowerDesc.includes('fingerprint')) {
            components.push({
                category: 'sensor',
                name: 'R307 Fingerprint Module',
                quantity: 1,
                specifications: 'Optical Sensor',
                purpose: 'Biometric scanning'
            });
        }
        components.push({
            category: 'display',
            name: 'LCD 16x2',
            quantity: 1,
            specifications: 'With I2C Serial Interface',
            purpose: 'User prompts'
        });
        components.push({
            category: 'other',
            name: 'RTC DS3231',
            quantity: 1,
            specifications: 'Precision Real Time Clock',
            purpose: 'Timekeeping'
        });
    }

    // --- Padding to ensure 10+ items ---
    // If the list is still short, add useful tools/extras
    const recommendedExtras = [
        {
            category: 'tool',
            name: 'Digital Multimeter',
            quantity: 1,
            specifications: 'Basic functionality (V, A, Ω)',
            purpose: 'Circuit testing and debugging'
        },
        {
            category: 'tool',
            name: 'Wire Stripper/Cutter',
            quantity: 1,
            specifications: 'Small gauge',
            purpose: 'Preparing wires'
        },
        {
            category: 'mechanical',
            name: 'Electrical Tape',
            quantity: 1,
            specifications: 'Black PVC',
            purpose: 'Insulation'
        },
        {
            category: 'power',
            name: '9V Battery',
            quantity: 1,
            specifications: 'Standard',
            purpose: 'Backup/Logic power'
        },
        {
            category: 'power',
            name: '9V Battery Clip',
            quantity: 1,
            specifications: 'With Barrel Jack',
            purpose: 'Connecting 9V battery'
        },
        {
            category: 'other',
            name: 'Capacitor Kit',
            quantity: 1,
            specifications: 'Ceramic & Electrolytic Assorted',
            purpose: 'Power filtering'
        }
    ];

    // Add extras until we have at least 12 items or run out of extras
    let extraIndex = 0;
    while (components.length < 12 && extraIndex < recommendedExtras.length) {
        // Only add if not already present (checking name roughly)
        const extra = recommendedExtras[extraIndex];
        const isPresent = components.some(c => c.name.includes(extra.name));
        if (!isPresent) {
            components.push(extra);
        }
        extraIndex++;
    }

    return {
        summary,
        components
    };
}
