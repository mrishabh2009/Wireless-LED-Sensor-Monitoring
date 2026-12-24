# ESP32-Based Wireless LED Control & Sensor Monitoring

An IoT project using an ESP32, DHT22 sensor and Blynk mobile dashboard to control an LED wirelessly and monitor temperature and humidity. The circuit and firmware are demonstrated in Wokwi.

## Project Demonstration

**[Watch the 44-second project demonstration](media/video/ESP32_Blynk_Demo_Redacted_v2.mp4)**

## Screenshots

### Wokwi circuit
![ESP32, LED and DHT22 circuit](media/screenshots/wokwi-circuit.png)

### Running simulation
![Wokwi simulation showing the LED and sensor readings](media/screenshots/wokwi-simulation-redacted.png)

### Blynk dashboard
![Blynk dashboard with LED control, temperature and humidity](media/screenshots/blynk-dashboard-redacted.png)

## Features
- Wireless LED ON/OFF control from the Blynk app.
- Temperature and humidity monitoring using DHT22.
- Live readings displayed on Blynk gauges.
- ESP32 connectivity to Blynk Cloud over Wi-Fi.

## Components and Tools
- ESP32 development board
- DHT22 temperature and humidity sensor
- LED with current-limiting resistor
- Wokwi simulator
- Blynk IoT dashboard
- Arduino framework, Blynk library and DHTesp library

## Pin Connections

| Component | ESP32 connection |
|---|---|
| LED anode (through resistor) | GPIO 23 |
| LED cathode | GND |
| DHT22 VCC | 3V3 |
| DHT22 DATA | GPIO 15 |
| DHT22 GND | GND |

## Blynk Datastreams

| Virtual pin | Purpose |
|---|---|
| V0 | LED switch (0 = OFF, 1 = ON) |
| V1 | Temperature (°C) |
| V2 | Humidity (%) |

## How It Works
1. ESP32 connects to Wokwi guest Wi-Fi and Blynk Cloud.
2. The Blynk app sends the switch value through V0.
3. ESP32 controls the LED on GPIO 23 based on V0.
4. Every two seconds, ESP32 reads the DHT22 sensor.
5. Temperature and humidity are sent to V1 and V2 for display in the app.

## Run the Project
1. Open the project in Wokwi.
2. Install the Blynk and DHTesp libraries.
3. Add your own Blynk Template ID, Template Name and Auth Token to the source code.
4. For Wokwi guest Wi-Fi, use SSID `Wokwi-GUEST` and an empty password.
5. Start the simulation and open the configured Blynk dashboard.

## Security
Never commit your Blynk Auth Token or other private credentials to a public repository. The source file uses placeholders; enter your credentials locally. Regenerate any token that has been exposed.

## Project Structure
```text
.
├── README.md
├── src/
│   └── main.ino
├── docs/
│   └── PROJECT_REPORT.md
└── media/
    ├── screenshots/
    │   ├── wokwi-circuit.png
    │   ├── wokwi-simulation-redacted.png
    │   └── blynk-dashboard-redacted.png
    └── video/
        └── ESP32_Blynk_Demo_Redacted_v2.mp4
```

## Note
This project is demonstrated using Wokwi simulation, not physical hardware.

## Author
Rishabh Mahajan
