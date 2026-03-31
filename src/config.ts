export const CONFIG = {
  EXCHANGE: "HELIUM_IOT_SUBDAO" as const,
  SOURCE: "helium-iot-subdao" as const,
  TYPE: "DEX" as const,
  CHAIN: "solana" as const,
  PORT: parseInt(process.env.PORT || "10005", 10),
  SERVICE_NAME: "GENESIS-INGESTOR-HELIUM-IOT-SUBDAO",
  API_URL: "https://api.helium.io/v1/iot/markets",
  TICKER_URL: "",
  INGESTION_GATE_URL: process.env.INGESTION_GATE_URL || "http://genesis-ingestion-gate:8700/ingest",
  FETCH_TIMEOUT_MS: parseInt(process.env.FETCH_TIMEOUT_MS || "10000", 10),
  VERSION: "2.0.0-sf",
};
