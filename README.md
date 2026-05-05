# 🏮 Lighthouse ELK Stack

Lighthouse is a robust logging infrastructure designed to shed light on application behavior through centralized log aggregation, structured parsing, and visual analytics.

## 🚀 Overview
The Lighthouse architecture consists of five core components working in a coordinated pipeline[cite: 3]:
*   **Elasticsearch:** The distributed search and analytics engine used for data storage[cite: 3].
*   **Logstash:** The processing "brain" that filters, transforms, and enriches logs before indexing[cite: 3].
*   **Kibana:** The visualization layer for building dashboards and managing the stack[cite: 3].
*   **Filebeat:** A lightweight shipper that monitors log files and forwards them to Logstash[cite: 3].
*   **Mock App:** A Node.js utility that generates synthetic traffic to test the pipeline's integrity[cite: 3].

---

## 🛠️ Features
*   **Automated Setup:** Includes a `kibana_settings` container that handles internal security handshakes and password configuration automatically on startup[cite: 1, 2].
*   **Health-Aware Orchestration:** Services utilize Docker healthchecks to ensure dependencies (like Elasticsearch) are fully "Green" before downstream consumers attempt to connect[cite: 1, 3].
*   **Structured Parsing:** Pre-configured Logstash pipelines for both JSON-based API logs and standard text-based access logs[cite: 3].
*   **ECS Alignment:** Fields are mapped to the Elastic Common Schema (e.g., `http.response.status_code`, `client.ip`) for professional-grade analytics[cite: 3].

---

## 📋 Prerequisites
*   **Docker Desktop** (with at least 4GB of RAM allocated).
*   **Docker Compose V2**.

---

## ⚡ Quick Start

### 1. Configure Environment
Create a `.env` file in the root directory to manage your stack credentials[cite: 1, 2]:
```env
ES_LOCAL_VERSION=8.17.3
ES_LOCAL_PASSWORD=your_strong_password
KIBANA_LOCAL_PASSWORD=your_kibana_password
KIBANA_ENCRYPTION_KEY=a_random_32_character_string
```

### 2. Launch the Stack
Run the following command to build and start all services in the background[cite: 3]:
```bash
docker-compose up -d
```

### 3. Verify Connectivity
*   **Elasticsearch:** `http://localhost:9200`[cite: 3]
*   **Kibana:** `http://localhost:5601`[cite: 3]
*   **Logstash API:** `http://localhost:9600`[cite: 3]

---

## 📊 Dashboard Schema
Lighthouse extracts the following critical fields for use in Kibana Lens and Detection Rules[cite: 3]:

| Field | Description | Type |
| :--- | :--- | :--- |
| `client.ip` | The origin IP of the request | IP |
| `http.response.status_code` | HTTP success/error codes (e.g., 200, 500) | Integer |
| `event.duration` | Latency/Response time in milliseconds | Float |
| `log.level` | Severity level (info, warn, error) | Keyword |
| `service.name` | The originating microservice | Keyword |

---

## 📂 Project Structure
*   `docker-compose.yml`: Main service orchestration[cite: 3].
*   `/pipeline/logstash.conf`: Log processing logic and schema mapping[cite: 3].
*   `filebeat.yml`: Log harvesting and shipping configurations[cite: 3].
*   `/mock-app`: Node.js traffic generator[cite: 3].

---

## ⚖️ License
This project is developed for educational purposes in systems programming and network observability.