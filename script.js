const practicals = [
  {
    id: "01",
    title: "01. Arduino vs. Raspberry Pi & Setup",
    category: "Fundamentals",
    description: "Architectural comparison and IDE / Raspberry Pi OS installation.",
    file: "pdfs/01-arduino-raspberry-pi-setup.pdf"
  },
  {
    id: "02",
    title: "02. LED & Buzzer Interfacing",
    category: "Digital Output",
    description: "Turn ON an LED/buzzer for 1 second after every 2 seconds.",
    file: "pdfs/02-led-buzzer-interfacing.pdf"
  },
  {
    id: "03",
    title: "03. Push Button & Digital IR Sensor",
    category: "Digital I/O",
    description: "Control an LED using a push button or digital IR sensor.",
    file: "pdfs/03-push-button-ir-sensor.pdf"
  },
  {
    id: "04",
    title: "04. Temperature Sensor with 16x2 LCD",
    category: "Sensors & Display",
    description: "Measure temperature and display live readings on a 16x2 LCD.",
    file: "pdfs/04-temperature-sensor-lcd.pdf"
  },
  {
    id: "05",
    title: "05. DC Motor Control Using Relay",
    category: "Actuators",
    description: "Switch a DC motor via a 1-channel relay module and push button.",
    file: "pdfs/05-dc-motor-relay-control.pdf"
  },
  {
    id: "06",
    title: "06. Bluetooth Sensor Data (HC-05)",
    category: "Wireless",
    description: "Transmit LM35 temperature readings to a smartphone via Bluetooth.",
    file: "pdfs/06-bluetooth-sensor-data.pdf"
  },
  {
    id: "07",
    title: "07. ThingSpeak Cloud Data Upload",
    category: "Cloud IoT",
    description: "Upload DHT11/DHT22 temperature and humidity to ThingSpeak over Wi-Fi.",
    file: "pdfs/07-thingspeak-cloud-upload.pdf"
  },
  {
    id: "08",
    title: "08. MQTT Temperature Publishing",
    category: "Cloud IoT",
    description: "Publish ESP8266 DHT11 temperature data to an MQTT broker.",
    file: "pdfs/08-mqtt-temperature-publish.pdf"
  },
  {
    id: "09",
    title: "09. Web Hosting & MySQL Database",
    category: "Backend & Storage",
    description: "Set up web hosting and create a MySQL database table.",
    file: "pdfs/09-webhost-mysql-database.pdf"
  },
  {
    id: "10",
    title: "10. Practicals 5–8 Combined Report",
    category: "Combined Report",
    description: "Bluetooth, ThingSpeak upload/retrieval, MQTT pub/sub, and MySQL.",
    file: "pdfs/10-practicals-5-to-8-combined.pdf"
  },
  {
    id: "11",
    title: "11. Tinkercad 10 Arduino Programs Manual",
    category: "Reference Manual",
    description: "Beginner manual with 10 Tinkercad Circuits Arduino programs.",
    file: "pdfs/11-tinkercad-10-arduino-programs.pdf"
  },
  {
    id: "12",
    title: "12. IoT Practical File & Circuit Diagrams",
    category: "Reference Manual",
    description: "Complete 10-experiment practical file with breadboard diagrams.",
    file: "pdfs/12-iot-practical-file-diagrams.pdf"
  },
  {
    id: "13",
    title: "13. Tinkercad Simulation Outputs",
    category: "Simulation Outputs",
    description: "Circuit wiring and code execution screenshots for 10 experiments.",
    file: "pdfs/13-tinkercad-simulation-outputs.pdf"
  }
];

const pdfList = document.getElementById("pdf-list");
const pdfSearch = document.getElementById("pdf-search");
const pdfCount = document.getElementById("pdf-count");
const emptyState = document.getElementById("empty-state");
const currentCategory = document.getElementById("current-category");
const currentTitle = document.getElementById("current-title");
const currentMeta = document.getElementById("current-meta");
const pdfFrame = document.getElementById("pdf-frame");
const openBtn = document.getElementById("open-btn");
const downloadBtn = document.getElementById("download-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");

let activeId = practicals[0].id;

function loadPractical(item, updateHash = true) {
  activeId = item.id;
  currentCategory.textContent = item.category;
  currentTitle.textContent = item.title;
  currentMeta.textContent = item.description;
  pdfFrame.src = item.file;
  openBtn.href = item.file;
  downloadBtn.href = item.file;

  if (updateHash) {
    history.replaceState(null, "", `#${item.id}`);
  }

  const currentIndex = practicals.findIndex((entry) => entry.id === item.id);
  prevBtn.disabled = currentIndex <= 0;
  nextBtn.disabled = currentIndex >= practicals.length - 1;

  document.querySelectorAll(".pdf-item-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.id === item.id);
  });
}

function renderList(filterText = "") {
  const query = filterText.trim().toLowerCase();
  const filtered = practicals.filter((item) => {
    const haystack = `${item.title} ${item.category} ${item.description}`.toLowerCase();
    return haystack.includes(query);
  });

  pdfList.innerHTML = "";
  emptyState.hidden = filtered.length > 0;
  pdfCount.textContent =
    filtered.length === practicals.length
      ? `${practicals.length} Practicals`
      : `${filtered.length} of ${practicals.length} Shown`;

  filtered.forEach((item) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pdf-item-btn";
    button.dataset.id = item.id;

    if (item.id === activeId) {
      button.classList.add("active");
    }

    const titleSpan = document.createElement("span");
    titleSpan.className = "pdf-item-title";
    titleSpan.textContent = item.title;

    const categorySpan = document.createElement("span");
    categorySpan.className = "pdf-item-category";
    categorySpan.textContent = item.category;

    button.appendChild(titleSpan);
    button.appendChild(categorySpan);
    button.addEventListener("click", () => loadPractical(item));

    li.appendChild(button);
    pdfList.appendChild(li);
  });
}

pdfSearch.addEventListener("input", (event) => {
  renderList(event.target.value);
});

prevBtn.addEventListener("click", () => {
  const index = practicals.findIndex((item) => item.id === activeId);
  if (index > 0) {
    loadPractical(practicals[index - 1]);
  }
});

nextBtn.addEventListener("click", () => {
  const index = practicals.findIndex((item) => item.id === activeId);
  if (index < practicals.length - 1) {
    loadPractical(practicals[index + 1]);
  }
});

// Initialize from URL hash (e.g. #04) or default to the first practical
const initialHash = window.location.hash.replace("#", "");
const initialItem = practicals.find((item) => item.id === initialHash) || practicals[0];
loadPractical(initialItem, false);
renderList();
