// GLOBAL STATE

const state = {
  arduino: false,
  led: false,
  button: false,
  running: false,
  buttonPressed: false
};

const pinAssignments = {
  led: 10,
  button: 2
};

const availablePins = [2,3,4,5,6,7,8,9,10,11,12,13];

// DRAG & DROP

function allowDrop(ev) {
  ev.preventDefault();
}

function drag(ev) {
  ev.dataTransfer.setData("componentType", ev.target.dataset.type);
}

function drop(ev) {
  ev.preventDefault();
  const type = ev.dataTransfer.getData("componentType");

  if (state[type]) {
    alert(type.toUpperCase() + " already added!");
    return;
  }

  addComponent(type);
}

// COMPONENT CREATION

function addComponent(type) {
  const canvas = document.getElementById("canvas");

  const placeholder = canvas.querySelector("p");
  if (placeholder) placeholder.remove();

  const wrapper = document.createElement("div");
  wrapper.className = "dropped";

  if (type === "arduino") {
    const arduino = document.createElement("wokwi-arduino-uno");
    wrapper.appendChild(arduino);

    wrapper.appendChild(createLabel("Arduino Uno"));
    state.arduino = true;
  }

  if (type === "led") {
    const led = document.createElement("wokwi-led");
    led.id = "ledElement";
    led.setAttribute("color", "red");
    led.setAttribute("value", "0");
    wrapper.appendChild(led);

    wrapper.appendChild(createPinSelector("led"));
    state.led = true;
  }

  if (type === "button") {
    const button = document.createElement("wokwi-pushbutton");
    button.id = "buttonElement";
    button.setAttribute("color", "red");

    button.addEventListener("mousedown", handleButtonPress);
    button.addEventListener("mouseup", handleButtonRelease);
    button.addEventListener("mouseleave", handleButtonRelease);

    button.addEventListener("touchstart", handleButtonPress);
    button.addEventListener("touchend", handleButtonRelease);

    wrapper.appendChild(button);
    wrapper.appendChild(createPinSelector("button"));
    state.button = true;
  }

  canvas.appendChild(wrapper);
  updateCode();
}

function createLabel(text) {
  const label = document.createElement("div");
  label.className = "dropped-label";
  label.textContent = text;
  return label;
}

// PIN MANAGEMENT (TASK 2)

function createPinSelector(component) {
  const container = document.createElement("div");

  const label = createLabel(component === "led" ? "LED" : "Push Button");
  container.appendChild(label);

  const select = document.createElement("select");
  select.id = component + "PinSelect";
  select.onchange = () => changePin(component, select.value);

  updatePinOptions(select, component);
  container.appendChild(select);

  return container;
}

function changePin(component, newPin) {
  pinAssignments[component] = Number(newPin);
  refreshPinSelectors();
  updateCode();
}

function refreshPinSelectors() {
  ["led", "button"].forEach(comp => {
    const sel = document.getElementById(comp + "PinSelect");
    if (sel) updatePinOptions(sel, comp);
  });
}

function updatePinOptions(select, component) {
  select.innerHTML = "";
  const other = component === "led" ? "button" : "led";

  availablePins.forEach(pin => {
    if (pin !== pinAssignments[other] || pin === pinAssignments[component]) {
      const opt = document.createElement("option");
      opt.value = pin;
      opt.textContent = `Pin ${pin}`;
      if (pin === pinAssignments[component]) opt.selected = true;
      select.appendChild(opt);
    }
  });
}

// SIMULATION LOGIC (TASK 3)

function handleButtonPress(e) {
  e.preventDefault();
  if (!state.running) return;
  state.buttonPressed = true;
  updateLED();
}

function handleButtonRelease(e) {
  e.preventDefault();
  if (!state.running) return;
  state.buttonPressed = false;
  updateLED();
}

function updateLED() {
  const led = document.getElementById("ledElement");
  if (!led) return;

  if (state.running && state.buttonPressed) {
    led.setAttribute("value", "1");
    led.style.filter = "drop-shadow(0 0 12px red)";
    led.style.opacity = "1";
  } else {
    led.setAttribute("value", "0");
    led.style.filter = "none";
    led.style.opacity = "0.4";
  }
}
// CODE GENERATION

function updateCode() {
  const box = document.getElementById("codeBox");

  if (!state.arduino || !state.led || !state.button) {
    box.textContent = "// Add all components to generate code";
    return;
  }

  box.textContent = `// Auto-generated Arduino Code

int ledPin = ${pinAssignments.led};
int buttonPin = ${pinAssignments.button};

void setup() {
  pinMode(ledPin, OUTPUT);
  pinMode(buttonPin, INPUT);
}

void loop() {
  if (digitalRead(buttonPin) == HIGH) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}`;
}
// VIEW CONTROLS

function showCircuit() {
  document.getElementById("codeView").style.display = "none";
}

function showCode() {
  if (!state.arduino || !state.led || !state.button) {
    alert("Please add Arduino, LED, and Push Button first!");
    return;
  }
  updateCode();
  document.getElementById("codeView").style.display = "block";
}

// START / STOP (STATUS BAR)

function startSim() {
  if (!state.arduino || !state.led || !state.button) {
    alert("Please add all components first!");
    return;
  }

  state.running = true;
  state.buttonPressed = false;
  updateLED();

  const status = document.getElementById("statusBar");
  status.textContent = "🟢 Simulation Running — Press the push button to turn LED ON";
  status.classList.add("running");
}

function stopSim() {
  state.running = false;
  state.buttonPressed = false;
  updateLED();

  const status = document.getElementById("statusBar");
  status.textContent = "🔴 Simulation Stopped";
  status.classList.remove("running");
}
