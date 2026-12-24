# Project Report: ESP32-Based Wireless LED Control & Sensor Monitoring

## 1. Introduction
This project demonstrates an IoT system using an ESP32. An LED is controlled wirelessly from a Blynk mobile dashboard, while temperature and humidity readings from a DHT22 sensor are displayed in the app. The project is demonstrated using Wokwi simulation.

## 2. Objectives
- Connect the ESP32 to Wi-Fi and Blynk Cloud.
- Control an LED using a mobile dashboard switch.
- Read temperature and humidity using a DHT22.
- Send sensor readings to Blynk for display.

## 3. Components and Tools
ESP32, DHT22 sensor, LED with current-limiting resistor, Wokwi, Blynk IoT, Arduino framework, Blynk library and DHTesp library.

## 4. Circuit Connections

| Component pin | ESP32 connection |
|---|---|
| LED anode through resistor | GPIO 23 |
| LED cathode | GND |
| DHT22 VCC | 3V3 |
| DHT22 DATA | GPIO 15 |
| DHT22 GND | GND |

## 5. Blynk Datastreams

| Virtual pin | Function |
|---|---|
| V0 | LED switch state |
| V1 | Temperature (°C) |
| V2 | Humidity (%) |

## 6. Working Principle
1. ESP32 connects to Wokwi guest Wi-Fi and Blynk Cloud.
2. The Blynk switch sends its state through V0.
3. The ESP32 receives V0 and switches the LED on GPIO 23.
4. A timer requests DHT22 readings every two seconds.
5. Temperature and humidity are sent to Blynk through V1 and V2.

## 7. Testing and Results
The user tested the simulation and confirmed that the ESP32 connects to Blynk, the app switch controls the simulated LED, and the temperature and humidity gauges display readings.

## 8. Conclusion
The project demonstrates wireless LED control and sensor monitoring using ESP32, DHT22 and Blynk. Wokwi was used to simulate and test the circuit and firmware.

## 9. Security
Blynk authentication credentials are private. The public source file uses placeholders; the actual token must be entered locally and must not be committed to a public repository.
