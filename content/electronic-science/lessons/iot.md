## The story

::: story The lazy coke drinkers
In the early 1980s, students at Carnegie Mellon University were tired. The drinks machine was far away, and often it was empty, or the bottles were still warm. So they put small switches in the machine and connected it to the computer network. Now they could ask from their desks: *"Is there a cold Coke?"*

That machine was perhaps the first **thing** on the internet. Today a farmer in Karnataka reads the moisture of her soil on a phone, a pacemaker tells the doctor about a strange heartbeat, and street lights report their own faults. The rule has not changed: **a thing senses, tells, and something useful happens.**
:::

## What IoT means

::: define Internet of Things
Definition: The Internet of Things (IoT) is a network of physical objects with sensors, software and connections that collect and exchange data over the internet.
Explanation: Four parts: things (sensors and actuators), connection, data processing, user interface.
Simple example: The plant that sends you a message: "I am thirsty."
Scientific example: A soil sensor, a small controller, Wi-Fi, a cloud and a pump.
:::

**Internet of Things:** physical objects with sensors, a small computer and a connection, which collect data and act, often without a person.

Sense → connect → process → act.

## Layers

{{fig:iot}}

| Layer | Job | Examples |
|---|---|---|
| **Perception (sensing)** | sensors and actuators | temperature, RFID, camera, motor |
| **Network** | carry the data | gateway, Wi-Fi, LoRa, 5G |
| **Processing (middleware)** | store, analyse | cloud, edge |
| **Application** | the useful service | smart home, health |

(Three-layer model: perception, network, application. Five-layer: adds processing and business.)

**A node** has: sensor + ADC, microcontroller (Arduino, ESP32), radio, power (battery).

## Connections

| Technology | Range | Rate | Notes |
|---|---|---|---|
| **RFID / NFC** | cm to m | low | passive tags need no battery |
| **Bluetooth LE** | 10 to 100 m | 1 to 2 Mbit/s | watches; 2.4 GHz |
| **Zigbee** (IEEE **802.15.4**) | 10 to 100 m | **250 kbit/s** | **mesh**, very low power |
| **Wi-Fi** (802.11) | 50 m | high | more power |
| **LoRaWAN** | 2 to 15 km | 0.3 to 50 kbit/s | years on a battery; free bands |
| **NB-IoT** | km | ~100 kbit/s | mobile network, 180 to 200 kHz |
| 4G, 5G | km | very high | |

**LPWAN** = low power wide area network (LoRa, Sigfox, NB-IoT). You cannot have all three: long range, high rate and low power.

**6LoWPAN:** IPv6 for small radios. **IPv6** matters, because billions of things need addresses.

## Messages

::: define MQTT
Definition: MQTT is a light publish-subscribe protocol in which devices send messages under a topic to a broker, and the broker passes them on to all who subscribed to that topic.
Explanation: It runs over **TCP** (port 1883). **CoAP** works by request and response over **UDP**.
Simple example: A notice board: one writes, all interested people read.
Scientific example: Topic `home/kitchen/temp`: the phone and the heater both get "24".
:::

| Protocol | Style | On top of |
|---|---|---|
| **MQTT** | **publish / subscribe** through a **broker**; very light; QoS 0, 1, 2 | TCP |
| **CoAP** | request / response like small HTTP | **UDP** |
| HTTP | request / response, heavy | TCP |
| AMQP, XMPP | messages, chat | TCP |

**MQTT picture:** sensors **publish** on a topic such as `home/kitchen/temp`. The broker sends it to everyone who **subscribed**. They need not know each other.

## Where to think: cloud, fog, edge

- **Cloud:** great power, but delay.
- **Edge:** in or near the device: fast, private, less traffic.
- **Fog:** in between (gateway, local network).

A car must brake by **edge** computing; it cannot wait for the cloud.

::: example battery life
**Question.** A node sleeps at 10 µA. Each hour it wakes for 3.6 s at 50 mA. How long does a 1000 mAh battery last?

**Step 1.** Awake part: $3.6/3600=0.001$. Average $=50\times0.001=0.05$ mA.

**Step 2.** Total average $=0.05+0.01=0.06$ mA.

**Step 3.** $1000/0.06=16{,}667$ h, about **1.9 years**.
:::

**Uses:** smart home, health, farming, factories (IIoT), smart grid, transport, cities.

**Problems:** **security and privacy**, power, different standards, amount of data.

**M2M** is machine to machine on a closed link; IoT is wider and uses the internet.

::: check Which would you choose for a soil sensor 5 km away that sends ten bytes each hour?
**Idea.** Compare range, amount of data and energy.

| Technology | Range | Data | Battery |
|---|---|---|---|
| Bluetooth LE, Zigbee | 10 to 100 m | small | years |
| Wi-Fi | 50 m | large | days |
| 4G / 5G | km | large | days |
| **LoRaWAN** | **up to 10 km and more** | tiny | **years** |

**Answer.** **LoRaWAN.**

**Remember.** Lo-Ra = **Lo**ng **Ra**nge. Price: only some kbit/s.
:::

## Also asked in the exam

**Range, small to large:** NFC (some cm), Bluetooth Low Energy, Wi-Fi, cellular. **Data rate:** 4G is far above MiWi, LoRa and Weightless.

**Layers:** IEEE 802.15.4 (link), 6LoWPAN and RPL (network), XMPP, MQTT, CoAP (application). **Standards:** 802.11ah: long-range Wi-Fi. IEEE 2413: architecture. IEEE 11073: health devices.

**Chain:** sensor, network, standards, augmented intelligence, action.

::: exam
Layers in order, MQTT = publish/subscribe, CoAP = UDP, Zigbee = 802.15.4, edge against cloud.
:::

::: shortcut
- **MQTT: publish and subscribe, TCP. CoAP: request, UDP.**
- **Sensor feels, actuator acts.**
- **Layers from below:** things, network, processing, application.
:::

::: mistake
- **"MQTT is request-response."** It is publish-subscribe.
- **"Zigbee is 802.11."** That is Wi-Fi.
- **"LoRa has a high data rate."** It has a long range and a low rate.
:::

::: summary
- Sensing → network → processing → application.
- Zigbee 802.15.4, 250 kbit/s, mesh. LoRa: long range.
- MQTT: broker, topics, TCP. CoAP: UDP.
- Edge is quick, cloud is powerful.
- Security and battery are the main problems.
:::
