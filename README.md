# Web-Based Arduino Simulator  
**FOSSEE OSHW Semester Long Internship 2026 – Screening Task**

This project is a minimal web-based Arduino simulator developed as part of the
**FOSSEE Open Source Hardware (OSHW)** screening task.  
It allows users to visually construct a simple Arduino circuit, automatically
manage digital pin assignments, generate Arduino code in real time, and simulate
basic circuit behavior directly in the browser.

The project focuses on **correctness, clarity, and educational usability** rather
than full-scale hardware emulation.

---

## 🎯 Features

- Drag-and-drop interface for:
  - Arduino Uno
  - LED
  - Push Button
- Automatic default pin assignment:
  - LED → Digital Pin 10  
  - Push Button → Digital Pin 2
- Configurable pin selection (Digital Pins 2–13)
- Conflict-free pin management (no two components share a pin)
- Real-time Arduino code generation
- Logic-level simulation:
  - Button press → LED ON  
  - Button release → LED OFF
- Start/Stop simulation controls

---

## 🧠 Architecture Overview

The simulator follows a clean, modular architecture:

- **UI Layer**
  - Component palette
  - Drag-and-drop canvas
  - Code view and simulation controls

- **Logic Layer**
  - Centralized state management
  - Pin assignment and validation
  - Arduino code generation

- **Simulation Layer**
  - Event-driven logic for button and LED interaction
  - Visual state updates during simulation

This separation makes the system easy to understand, extend, and maintain.

---

## 🔧 Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- **Wokwi Elements** (Open Source Web Components for hardware visualization)

---

## ▶️ Demo Workflow

1. Place Arduino Uno on the canvas  
2. Add LED and Push Button  
3. Observe default pin assignments  
4. View auto-generated Arduino code  
5. Change pin assignments and see live code updates  
6. Start simulation  
7. Press the button to control the LED  

The complete workflow is demonstrated in the submitted demo video.

---



---

## 🚀 Future Scope

This prototype can be extended to include:
- Integration with `avr8js` for real MCU simulation
- Additional components (sensors, displays, motors)
- Visual wiring representation
- Save/load circuit functionality
- Educational tutorials and guided labs

---

## 👩‍💻 Author

**Nyasa Singh**  
Open Source Hardware (OSHW)  
FOSSEE Semester Long Internship 2026

---

## 📜 License

This project is intended for educational and open-source use.
