# scanningproject

## Start here / Introduction

Hello, this is scanningproject. It's a demo/PoC of being able to go from card scans, to finished payroll calculations. As a demo, some steps have been simplified.

## How to run

**Note: this app is Windows-only (EXE)**

1. Download the release from this repo
2. Extract the ZIP
3. Run **scanningproject.exe**

## How to use

1. If you have a [Hack Club AI](https://ai.hackclub.com) API key, you will paste it into the textbox. If you don't have one, no worries, just tick the "skip AI" box and it will use sample data.
2. Press "Scan" (this will not actually attempt to use your ADF scanner, for demo purposes it will use sample PNGs.)
3. If you pasted your AI key, it will take some time to process. if not, it should instantly go to the next step.
4. A screen will show with the first card and its times. You can drag around times, type in the textbox (and press add) to add times, and double click times to remove them.
5. Correct the first card and press save and next.
6. Repeat these steps for all 4 cards.
7. Once done, it should show all 4 time totals and pay calculations assuming a $15/hr pay rate. If all 4 did **not** show, there was a calculation error in the first missing calculation.
8. You can then press Done to exit the program. (Alt + F4 if it is not showing)

## Screenshots

Starting page:

<img width="1514" height="823" alt="ss1" src="https://github.com/user-attachments/assets/a547f782-d54f-44f0-9d0b-5809c9a173c5" />

Review page:

<img width="3781" height="1291" alt="ss2" src="https://github.com/user-attachments/assets/86e1430f-a321-485d-be2f-918bb76f1bd8" />

Calculations/result page:

<img width="1195" height="708" alt="ss3" src="https://github.com/user-attachments/assets/5411ae53-573a-4931-bba5-d96727a26462" />
