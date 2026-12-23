# Air to Air Heat Pump Card

An animated Home Assistant dashboard card for a split heat pump. Designed with a Mitsubishi Electric Hero 25 connected through ESPHome CN105. The interface is currently in Swedish.

The indoor unit shows room temperature, target, fan level and vane direction. The outdoor unit shows ambient temperature and compressor activity. Select a reading for Home Assistant details or **Styr pumpen** for the standard climate controls.

## Installation

In HACS, open Custom repositories, add https://github.com/dulcilubio/ha-air-to-air-heatpump-card as a Dashboard repository and download the card. This is a custom repository, not a default HACS listing. Check that the JavaScript module is registered only once.

Alternatively, copy [the module](dist/air-to-air-heatpump-card.js) to your Home Assistant www directory and add /local/air-to-air-heatpump-card.js as a JavaScript module under dashboard resources. Reload the browser.

## Configuration

Add a manual card. Replace these examples with your own entity IDs. Only entity is required. Omit mappings you do not have. Missing readings show a dash.

```yaml
type: custom:air-to-air-heatpump-card
name: Mitsubishi Hero 25
entity: climate.heatpump_climate
outdoor: sensor.heatpump_outdoor_temperature
operating: binary_sensor.heatpump_operating
frequency: sensor.heatpump_compressor_frequency
power: sensor.heatpump_power
energy: sensor.heatpump_energy
fan: sensor.heatpump_actual_fan
connected: binary_sensor.heatpump_connected
age: sensor.heatpump_seconds_since_response
defrost: binary_sensor.heatpump_defrost
status: sensor.heatpump_status
vertical: select.heatpump_vertical_vane
horizontal: select.heatpump_horizontal_vane
```

## Interpretation

- The optional operating binary sensor takes precedence over frequency. Map it to the indoor unit operating flag (CN105 status byte 4). If unavailable, positive Hz or an active climate action indicates operation. Active operation with zero or missing Hz displays “Hz saknas”. The flag does not measure shaft speed. Outdoor fan speed and refrigerant flow are illustrative, not measured. Defrost reverses the illustrated flow and pauses both fans.
- The indoor fan uses levels such as LOW and HIGH. Vane arrows indicate direction. Energy is the cumulative meter reading.
- Optional connected and defrost binary sensors use on/off. If configured, age must report seconds since the last pump response. At 60 seconds the card suppresses live readings.
- Use matching temperature units on the outdoor sensor and climate entity. Other models and HACS installation have not yet been verified.

MIT license. Contributions and reports with model and anonymized entity states are welcome.
