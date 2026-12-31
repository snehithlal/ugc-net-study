## The story

::: story The page that went free
In 1989 Tim Berners-Lee worked at CERN, a large laboratory in Switzerland. Thousands of scientists came and went, and each kept notes on a different kind of computer. Nobody could find anything. He proposed a web of pages joined by **links**. His boss wrote on the paper: *"Vague, but exciting."*

In 1991 the first website was public. In 1993 CERN did something even greater: it gave the web to the world **free of charge**. If they had asked for one cent for each click, there would perhaps be no Wikipedia, no online lessons, and not this page either.
:::

**ICT** = Information and Communication Technology: all tools that store, change and send information.

## From zero: a computer is a kitchen

| In the kitchen | In the computer |
|---|---|
| The **cook**: does the work | **CPU** (processor) |
| The **table**: small, everything for now lies on it, wiped clean at night | **RAM** (working memory) |
| The **cupboard**: large, keeps everything | **hard disk, SSD** |
| The **card on the wall** "How to light the stove": nobody changes it | **ROM** |
| The cook's **pocket** with salt: tiny, but at hand | **cache** |
| The door where vegetables come in | **input**: keyboard, mouse, microphone |
| The door where food goes out | **output**: screen, printer, speaker |

**Now many exam questions are easy.** What happens to the table when the power goes off? It is wiped: RAM is **volatile**. And the cupboard? It keeps everything. You did not save your letter and the light went out: it lay on the table, not in the cupboard.

**Hardware** is what you can touch. **Software** is what tells it what to do. Your phone is hardware, WhatsApp is software.

**Two kinds of software.** **System software** runs the machine itself (Windows, Android). **Application software** does something for **you** (a word processor, a browser).

::: try sort them
Printer driver, Excel, Linux, Chrome, antivirus.
---
**For the machine (system):** printer driver, Linux. Antivirus is a **utility**, a helper of the system.

**For you (application):** Excel, Chrome.
:::

## Sizes: from a letter to a library

One **bit** is a switch: 0 or 1. Eight bits are one **byte**, about one letter.

| Size | About as much as |
|---|---|
| 1 KB (kilobyte) | half a page of text |
| 1 MB (megabyte) | a thick book, or one small photo |
| 1 GB (gigabyte) | about 250 songs |
| 1 TB (terabyte) | about 250 long films |

Each step is about 1000 times larger (exactly 1024). **K**ind **M**others **G**ive **T**heir **P**eople **E**xtra **Z**ucchini **Y**early: K, M, G, T, P, E, Z, Y.

::: try how many photos?
One photo has 4 MB. How many fit on a memory card with 8 GB?
---
**Step 1.** Same unit first: $8\text{ GB}=8\times1000=8000$ MB.

**Step 2.** $8000\div4=\mathbf{2000}$ photos.
:::

::: try a file over the internet
A file of 60 MB comes over a line of 8 Mbps. How long does it take?
---
**Trap:** MB is mega**byte**, Mb is mega**bit**. One byte = 8 bits.

**Step 1.** $60\times8=480$ megabits.

**Step 2.** $480\div8=\mathbf{60\text{ seconds}}$.
:::

## Counting with two fingers

::: define Bit and byte
Definition: A bit is the smallest unit of information, with the value 0 or 1. A byte is a group of 8 bits.
Explanation: 1 KB = 1024 bytes, then MB, GB, TB, PB, each 1024 times larger. $n$ bits give $2^n$ different values.
Simple example: One yes-or-no answer, and a row of eight.
Scientific example: One byte: $2^8=256$ values. 1101₂ = 8 + 4 + 0 + 1 = 13.
:::

We have ten digits (0 to 9). A computer has two: 0 and 1. This is **binary**.

The places are worth 1, 2, 4, 8, 16, 32 … (from right to left, always double).

::: try binary to decimal
What is $(10110)_2$?
---
Write the values above the digits:

| 16 | 8 | 4 | 2 | 1 |
|---|---|---|---|---|
| 1 | 0 | 1 | 1 | 0 |

Add where a 1 stands: $16+4+2=\mathbf{22}$.
:::

::: try decimal to binary
Write 13 in binary.
---
**Which values fit into 13?** 8 fits, 5 is left. 4 fits, 1 is left. 2 does not fit. 1 fits.

So 8, 4, 1 yes, and 2 no: $\mathbf{1101}$.
:::

**Hexadecimal** has 16 digits: 0 to 9, then A = 10, B = 11, C = 12, D = 13, E = 14, F = 15. $(2A)_{16}=2\times16+10=\mathbf{42}$.

## Inside a computer

::: define CPU, RAM and ROM
Definition: The CPU is the part of a computer that executes instructions. RAM is the volatile working memory. ROM is the non-volatile memory with the start program.
Explanation: Order of speed: registers, **cache**, RAM, SSD, hard disk. Size grows in the opposite direction.
Simple example: The cook, the kitchen table, and the recipe fixed to the wall.
Scientific example: Power cut: the unsaved letter in RAM is lost, the file on the disk stays.
:::

- **CPU** = **ALU** (calculates) + **CU** (controls) + registers. Speed in GHz.
- **Primary memory:** **RAM** (volatile: forgets without power), **ROM** (keeps: BIOS). **Cache:** small and very fast.
- **Secondary:** hard disk, **SSD** (no moving parts), pen drive, DVD.
- **Speed order:** registers > cache > RAM > SSD > hard disk > tape.

| Unit | |
|---|---|
| 4 bits | 1 nibble |
| 8 bits | 1 **byte** |
| 1024 B | 1 KB → MB → GB → TB → **PB** → EB → ZB → YB |

**Input:** keyboard, mouse, scanner, microphone, **OMR** (exam sheets), **OCR** (text from pictures), **MICR** (cheques), barcode reader. **Output:** monitor, printer (laser, inkjet; dot matrix = impact), speaker.

**Generations:** 1 vacuum tubes, 2 transistors, 3 ICs, 4 microprocessors, 5 AI.

**Number systems:** binary 2, octal 8, decimal 10, hexadecimal 16. $(1101)_2=13$.

**Software:** **system** (Windows, Linux, Android), **application** (Word), **utility** (antivirus). **Open source:** Linux, LibreOffice, Firefox, Moodle. **Compiler** (whole program at once), **interpreter** (line by line).

## The internet is like the post

You write a letter, and somebody in another town gets it. What do you need?

| Post | Internet |
|---|---|
| The address of the house | **IP address**: a number such as 142.250.1.1 |
| The address book: name → address | **DNS**: name of the site → number |
| The language and rules of the letter | **protocol** (HTTP for pages, SMTP for mail) |
| A sealed envelope | **HTTPS**: S = secure, nobody can read it on the way |
| The post office that sorts and sends on | **router** |
| The postman who comes to your house | **ISP**: Jio, Airtel, BSNL |
| The guard at the gate | **firewall** |

**Networks from small to large:** your phone and your earphones (**PAN**), your school (**LAN**), a city (**MAN**), the world (**WAN**).

**Three words that people mix up:**

- **Internet:** the roads. **WWW:** the shops along the roads. **Browser** (Chrome): the car that takes you there. **Search engine** (Google): the man at the corner who knows where the shops are.

**Sending mail:** **S**MTP **s**ends. **POP** and IMAP bring it to you. POP takes the letter out of the box; IMAP leaves it there, so you see it on the phone **and** on the laptop.

**To, Cc, Bcc:** you write to your boss (To), your colleague may read it too (**Cc**, copy), and nobody knows that your friend also got it (**Bcc**, **blind** copy).

## Networks and the internet

::: define Internet
Definition: The internet is a worldwide network of computer networks that exchange data by the protocol family TCP/IP.
Explanation: The **World Wide Web** is only one service on it. **IP address** = address of a device, **DNS** = turns names into IP addresses, **URL** = address of a page. LAN < MAN < WAN.
Simple example: The road network; the web is one kind of traffic on it.
Scientific example: `https`: port 443, encrypted. `http`: 80. Mail: SMTP sends, POP3 and IMAP fetch.
:::

- **PAN < LAN < MAN < WAN.** **Intranet** = private internet of an organisation; **extranet** = opened to partners.
- **Internet** = network of networks (from **ARPANET**, 1969). **WWW** = the pages on it. Not the same!
- **URL** (address), **HTTP/HTTPS** (S = secure), **HTML** (language of pages), **DNS** (name → number), **IP** address (IPv4 32 bits, IPv6 128), **ISP**, **FTP** (files).
- **Email:** **SMTP** sends; **POP3, IMAP** receive. **Cc** = copy; **Bcc** = secret copy.
- Browser (Chrome) ≠ search engine (Google).
- **Router, switch, modem, firewall.** Wi-Fi, Bluetooth, 5G.

**File endings:** .docx, .xlsx, .pptx, .pdf; pictures **.jpg .png .gif**; sound .mp3 .wav; video .mp4; .exe program; .zip.

**New words:** **AI**, **machine learning**, **generative AI**, **cloud** (SaaS, PaaS, IaaS), **IoT**, **blockchain**, **big data**, **VR / AR**.

**Conferencing.** **Audio conferencing:** three or more people talk by telephone or internet; no picture, needs little speed. **Video conferencing:** people see and hear each other live (Google Meet, Zoom, Teams, Webex); it needs camera, microphone and a quick line. A **webinar** is a seminar on the web with many listeners. **Teleconferencing** is the name for all of these.

**Email words:** *inbox, outbox, draft, attachment, spam, reply all, forward, signature*. An address has two parts: name **@** domain.

## Dangers, told as thieves

- **Virus:** a thief hidden in a parcel. He comes in only when **you** open it (a file).
- **Worm:** a thief who needs no parcel. He goes from house to house **alone**.
- **Trojan horse:** a nice present with a thief inside.
- **Spyware:** somebody who looks through your window and writes down everything.
- **Ransomware:** he locks your cupboard and wants money for the key.
- **Phishing:** a letter with a false sender: "Your bank. Please send us your PIN."
- **Pharming:** he has changed the street signs. You go to your bank and land in a false one.
- **DoS:** a thousand people stand at the counter and buy nothing, so real customers cannot come in.

::: check Your cousin gets a mail: "You have won a car. Click here and enter your card number." What is it?
**Idea.** Look at what the mail wants: a **secret** (card number), by a **false** promise.

**Answer.** **Phishing.**

**Remember the difference.** Spam: unwanted advertisement. Phishing: false message that fishes for secrets. Vishing: by voice call. Smishing: by SMS. Pharming: a false website although the address was typed correctly.
:::

## Safety

::: define Malware
Definition: Malware is software written to damage, disturb or spy on a computer system.
Explanation: **Virus**: attaches itself to a file. **Worm**: spreads alone. **Trojan**: hides in a useful program. **Ransomware**: locks data for money. **Spyware**: watches. **Phishing** is not malware but a false message.
Simple example: A germ, a self-moving germ, a wooden horse.
Scientific example: "Your files are encrypted, pay in Bitcoin": ransomware.
:::

| Danger | What it is |
|---|---|
| **Virus** | attaches to a file |
| **Worm** | spreads alone through networks |
| **Trojan** | looks useful, does harm |
| **Ransomware** | locks files and asks for money |
| **Spyware, keylogger** | watches you |
| **Phishing** | false mail or page that steals passwords |
| **Spam** | unwanted mail |
| **DoS** | floods a server |

Protection: strong password, two-factor login, updates, backup, antivirus. **Cookies** = small files that a site stores in your browser. **CAPTCHA** tells people from robots. Laws: **IT Act, 2000**; **Digital Personal Data Protection Act, 2023**. **CERT-In** answers cyber incidents.

## Learning with a computer: the words

- **Synchronous:** all at the **same time**. A live lesson on Zoom. (*syn* = together)
- **Asynchronous:** each at her **own time**. A recorded video, a forum.
- **Blended:** some lessons online, some in class. Like a dish with two spices.
- **Flipped:** turned round. Before: teacher explains in class, homework at home. Now: you watch the video **at home** and do the exercises **in class**, where the teacher can help.
- **MOOC:** a course on the internet for **everybody**, thousands at once.
- **LMS:** the school building on the internet: lessons, homework, marks (Moodle).
- **OER:** books and videos that everybody may use, change and share, free.

**One picture for the Indian names:** **SWAYAM** is the college online. **SWAYAM PRABHA** is the college on **TV**. **NDLI** is the library. **Shodhganga** (*ganga* = river) is the river of **theses**. **DIKSHA** is for **school**. **Virtual Labs** is the laboratory. **DigiLocker** is the cupboard for your certificates. **ABC** is the bank for your credits.

## Digital learning in India

| Name | What |
|---|---|
| **SWAYAM** | free online courses (MOOCs); credits possible |
| **SWAYAM PRABHA** | education **TV channels** (DTH) |
| **NPTEL** | engineering and science courses (IITs, IISc) |
| **NDLI** | **National Digital Library** (IIT Kharagpur) |
| **e-PG Pathshala** | material for postgraduates |
| **e-ShodhSindhu** | e-journals for universities |
| **Shodhganga** | theses |
| **DIKSHA** | school teachers and pupils |
| **Virtual Labs** | experiments online |
| **ABC** | Academic Bank of Credits |
| **DigiLocker** | certificates |
| **SATHEE** | help for entrance exams |

**MOOC** = Massive Open Online Course. **LMS** = learning management system (Moodle). **Blended:** online + classroom. **Flipped classroom:** watch at home, practise in class. **Synchronous:** live (Zoom, Meet); **asynchronous:** any time (recording, forum). **OER** = open educational resources.

**NMEICT** = National Mission on Education through ICT (2009). It is the roof over SWAYAM, NDLI, Virtual Labs, e-Yantra, FOSSEE, Spoken Tutorial and others.

::: try which one does she need?
(a) Meera in a village has no internet but a TV. (b) A teacher of class 5 looks for worksheets. (c) A PhD student wants to read an older thesis on her topic. (d) A worker wants a certificate course in the evening. (e) A student changes the college and wants to take her credits along.
---
**(a)** SWAYAM PRABHA. **(b)** DIKSHA. **(c)** Shodhganga. **(d)** SWAYAM. **(e)** ABC, the Academic Bank of Credits.
:::

## E-governance

Kinds: **G2C** (citizens), **G2B** (business), **G2G**, **G2E** (employees). **Digital India** (2015), **UMANG** (many services in one app), **Aadhaar**, UPI, **e-Office**, CSC (common service centres), MyGov.

::: check You send a mail to ten strangers and do not want them to see each other's addresses. Which field?
**Idea.** Three fields:

- **To:** the main receivers, seen by all.
- **Cc** (carbon copy): for information, seen by all.
- **Bcc** (blind carbon copy): nobody sees them.

**Answer.** **Bcc.**

**Remember.** B = **b**lind.
:::

## What the papers keep asking

ICT brought **43 questions since 2020**, the most of all topics. They fall into six groups:

1. **Sizes and units:** KB, MB, GB; ms, µs, ns. A small calculation.
2. **Number systems:** binary, hexadecimal.
3. **Input or output? Volatile or not? System or application software?**
4. **Dangers:** worm, Trojan, phishing, pharming, bot.
5. **Indian schemes:** SWAYAM, SWAYAM PRABHA, DIKSHA, NDLI: who made it, for whom?
6. **How the web works:** parts of an address, order of the steps.

**Sorting table**

| | |
|---|---|
| **Only input** | keyboard, mouse, scanner, microphone, joystick, MICR, OMR |
| **Only output** | printer, projector, speaker, plotter |
| **Both** | touch screen, modem, network card |
| **Volatile** | RAM, cache, registers |
| **Not volatile** | ROM, SSD, hard disk, pen drive |
| **System software** | operating system, device driver, compiler |
| **Application** | word processor, browser, spreadsheet |

## More solved examples

::: try storage
A camera makes 5 MB of video every minute. How much is it in 24 hours, in GB? How many days fit on a 1 TB disk?
---
**Step 1.** Minutes in a day: $24\times60=1440$.

**Step 2.** $1440\times5=7200$ MB ≈ $\mathbf{7.2\ GB}$ (7.03 GB if 1 GB = 1024 MB).

**Step 3.** $1000/7.2\approx\mathbf{139}$ days.

**Exam tip.** Look at the options: they tell you whether 1000 or 1024 is meant. Often it does not matter.
:::

::: try number systems
(a) Write 2DH in binary and in decimal. (b) Write 1101 0110 in hexadecimal.
---
**(a)** Each hexadecimal digit = 4 bits: 2 = 0010, D = 1101. Binary **0010 1101**. Decimal: $2\times16+13=\mathbf{45}$.

**(b)** 1101 = D, 0110 = 6: **D6H**.
:::

::: try parts of a web address
`https://www.example.ac.in/library/books.html`: name the protocol, the domain, the folder and the file. What does "ac" tell?
---
**Protocol:** https (secure). **Domain name:** www.example.ac.in. **Folder (path):** library. **File:** books.html.

**ac** = academic institution, **in** = India. Others: gov or nic = government, edu = education, org = organisation.
:::

::: try opening a page, step by step
Put in order: the server sends the page; DNS finds the IP address; you type the address; the browser draws the page; TCP makes a connection; the browser asks with HTTP.
---
You type → **DNS** → **TCP** connection → **HTTP** request → the server sends → the browser draws.

**Think of a phone call:** find the number, dial, ask, get the answer.
:::

::: try which danger?
(a) An e-mail "from your bank" asks for your PIN. (b) You type the right address but land on a false page. (c) A free game secretly opens a door for others. (d) A program copies itself from computer to computer without any help. (e) Your files are locked and money is asked for.
---
**(a)** Phishing. **(b)** Pharming. **(c)** Trojan horse. **(d)** Worm. **(e)** Ransomware.
:::

::: try which programme?
(a) An online course with a certificate and credits. (b) A TV channel with lectures for a village without internet. (c) Theses of Indian universities. (d) Material for school teachers. (e) A digital library run by IIT Kharagpur.
---
**(a)** SWAYAM. **(b)** SWAYAM PRABHA. **(c)** Shodhganga. **(d)** DIKSHA. **(e)** NDLI.
:::

::: try a spreadsheet
A1 = 4, A2 = 9, A3 = 6 and B1 = 10, B2 = 20, B3 = 30. What does `=SUMIF(A1:A3,">5",B1:B3)` give?
---
**Step 1.** Where is A larger than 5? In rows 2 and 3.

**Step 2.** Add B of these rows: $20+30=\mathbf{50}$.
:::

## Also asked in the exam

**This part is for your second reading. Skip it the first time.**

**Educational radio and TV of IGNOU:** Gyan Vani (FM radio), Gyan Darshan (TV). **RJ45** is the plug of a network cable. **MAC** is an address, not a device.

**MAC (physical) address:** 48 bits = six pairs of hexadecimal digits, such as F8:FC:AE:7B:16:CE.

**Direction of communication:** simplex: one way (radio). Half duplex: both ways, one at a time (walkie-talkie). Full duplex: both at once (telephone).

**Parts of a web address:** protocol (http) + domain name (www.ncert.nic.in) + path of the file.

**Time units:** second > ms > µs > ns > ps, each 1000 times smaller.

**OCR** reads printed characters, such as a number plate. A wireless mouse uses radio waves.

**Mind map tools:** MindMeister, Mindomo, Coggle, Miro, Popplet. **Edpuzzle:** questions inside videos. **Nearpod:** interactive lessons. **Hot Potatoes:** quizzes. **Moodle:** open source LMS. **Blackboard:** an LMS that is sold. **Google Classroom:** cloud based.

**Four quadrants of a SWAYAM course:** e-tutorial (video), e-content (text), web resources and discussion, self-assessment.

**National coordinators of SWAYAM:** AICTE and NPTEL (technical), UGC (non-technical post-graduate), CEC (under-graduate), NCERT and NIOS (school), IGNOU (out-of-school), IIMB (management), NITTTR (teacher training). **DIKSHA** (for schools) is built on an open source platform.

**Opening a web page:** DNS finds the address, TCP makes the connection, HTTP asks for the page.

**Volatile memory:** RAM and cache. Static RAM: quick, expensive, for the cache. Dynamic RAM: for the main memory. **BIOS** is firmware.

**Files:** WAV is not compressed, MP3 is. Compression saves space and time.

**Dangers:** a *worm* spreads alone. A *Trojan horse* looks useful but does damage. A *bot* is a computer controlled by somebody else. *DoS* floods a server. *Pharming* sends you to a false site. *Spyware* watches you.

**Input devices only:** microphone, scanner, joystick, track-ball. **MICR** reads the magnetic numbers on cheques.

**Web 3.0:** decentralised, block-chain, the user owns the data. The WWW was invented by Tim Berners-Lee (1989). IPv4: 32 bits, IPv6: 128 bits.

**Ubiquitous computing:** computers everywhere around us, almost unseen. **MySQL** is an open source database.

**Excel:** `=SUMIF(B1:B3,">"&3,C1:C3)` tests column B and adds column C. A **linked** object is updated when its source changes.

**Fair use of video in teaching:** up to 10% or 3 minutes, whichever is less.

**Guided media** (cable, fibre): quicker, safer, less interference than **unguided** media (radio).

**Order of Intel processors:** 8085, 80486, Pentium III, Dual Core. **Founders:** Apple: Steve Jobs. Microsoft: Bill Gates. Infosys: N. R. Narayana Murthy. Airtel: Sunil Bharti Mittal.

**Malware** is the word for **all** harmful programs: virus, worm, Trojan, spyware, ransomware, bot.

**ICT in business:** customer data help a firm to send the right offer to the right person (targeted marketing) and so to keep good relations with customers (CRM).

**SWAYAM PRABHA:** each channel has a subject and a name. Asked once: channel 03, *Prabodh*, is for social and behavioural sciences.

**Denial of service (DoS)** is the full name: a site is flooded with useless traffic until it stops. **Phishing** uses a false *mail*, **pharming** a false *address*.

**Small facts:** a USB drive is also called a **flash drive** or pen drive. Banks read the numbers at the bottom of a cheque with **MICR** (magnetic ink).

::: exam
Full forms, unit order (KB to YB), RAM and ROM, which protocol sends mail, scheme and purpose, virus or worm.
:::

::: shortcut
- **KB → MB → GB → TB → PB → EB: each ×1024.**
- **Binary place values:** 16 8 4 2 1. Last digit 1 → odd number.
- **SMTP Sends. POP and IMAP Pull.**
- **SWAYAM: courses. SWAYAM Prabha: TV. NDL: library. DIKSHA: school. ShodhGanga: theses.**
:::

::: mistake
- **Internet = WWW.** The web is one service on the internet.
- **SWAYAM = SWAYAM PRABHA.** Courses online; channels on TV.
- **"SMTP receives mail."** It sends.
:::

::: summary
- CPU = ALU + CU. RAM forgets, ROM keeps.
- 1 byte = 8 bits; KB, MB, GB, TB, PB, EB, ZB, YB.
- SMTP sends, POP3 and IMAP receive. DNS: name to number.
- Worm alone, virus with a file, Trojan disguised.
- SWAYAM courses, PRABHA TV, NDLI library, Shodhganga theses.
:::
